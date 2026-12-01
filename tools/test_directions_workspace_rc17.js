// Exercise the production save/restore, map open/close and startup code in a
// deterministic DOM/storage harness. No Leaflet or live network is required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname,'..');
const html = fs.readFileSync(path.join(root,'directions/index.html'),'utf8');
const inventory = fs.readFileSync(path.join(root,'index.html'),'utf8');
const hydrants = fs.readFileSync(path.join(root,'hydrants/index.html'),'utf8');
const maps = fs.readFileSync(path.join(root,'maps/index.html'),'utf8');
function slice(start,end) {
  const a=html.indexOf(start), b=html.indexOf(end,a);
  assert(a>=0 && b>a, `missing production source: ${start}`);
  return html.slice(a,b);
}
const workspace = slice('let activeMapPage = 0;', 'function renderMapList()');
const mapActions = slice('function openMapList(context=', 'mapEls.open.onclick');
const closeStreet = slice('function closeModal(){', 'els.close.onclick=closeModal;');
const bootstrap = slice('const requestedEntryId =', '</script>');
const key='blackwoodDirectionsWorkspace.v1';
const storage=new Map();
const sessionStorage={getItem(k){return storage.get(k) ?? null;},setItem(k,v){storage.set(k,v);}};
const read=()=>JSON.parse(storage.get(key));
const initial={entryId:'BLACKWOOD MAIN-1',streetOpen:true,streetScrollTop:43,mapListOpen:true,mapListScrollTop:75,mapViewerOpen:true,mapLaunchContext:'street',mapIndex:1,mapPage:1,mapZoom:4,mapScrollLeft:240,mapScrollTop:180,mapScrollXRatio:.3,mapScrollYRatio:.2,search:'example',directoryScrollY:415};
const DIRECTIONS=[{id:'BLACKWOOD MAIN-1',name:'Example Street'},{id:'BLACKWOOD MAIN-2',name:'Second Street'}];
function classes() { const set=new Set(); return {add(...v){v.forEach(x=>set.add(x));},remove(...v){v.forEach(x=>set.delete(x));},contains(x){return set.has(x);},toggle(x,on){if(on)set.add(x);else set.delete(x);}}; }
function node() { const card={scrollTop:0}; return {classList:classes(),querySelector(){return card;},setAttribute(){},style:{removeProperty(){},setProperty(){}},scrollTop:0,removeAttribute(k){delete this[k];}}; }
function page(search='') {
  const frames=[], load=[], timers=new Map();let timer=0;
  const els={modal:node(),search:{value:''}};
  const mapEls={listModal:node(),viewerModal:node(),viewerTitle:{},image:{complete:false,naturalWidth:0,style:{},scrollWidth:1000,scrollHeight:1100,getBoundingClientRect(){return{width:1000,height:1100};},addEventListener(k,f){if(k==='load')load.push(f);},removeAttribute(k){delete this[k];}},stage:{scrollWidth:1000,clientWidth:200,scrollHeight:1100,clientHeight:200,scrollLeft:0,scrollTop:0,getBoundingClientRect(){return{left:0,top:0};}},pageControls:{},pagePosition:{},pagePrev:{},pageNext:{},zoomReset:{}};
  const window={location:{search},scrollY:0,scrollTo({top}){this.scrollY=top;},setTimeout(f){timers.set(++timer,f);return timer;},clearTimeout(id){timers.delete(id);}};
  const document={baseURI:'https://example.test/directions/index.html',body:node()};
  const c={DIRECTIONS,UBD_MAPS:[{title:'Map A',pages:['a.jpg']},{title:'Map B',pages:['b.jpg','c.jpg']}],els,mapEls,window,document,sessionStorage,URL,URLSearchParams,requestAnimationFrame(f){frames.push(f);},selected:null,mapLaunchContext:'global',render(){},stopDirectionSpeech(){},renderMapList(){},setStreetMapMode(){},updateStreetMapLayout(){},openEntry(id){c.selected=DIRECTIONS.find(e=>e.id===id)||null;if(c.selected){els.modal.classList.add('open');els.modal.querySelector('.card').scrollTop=0;document.body.classList.add('modal-open');}}};
  vm.createContext(c);
  vm.runInContext(workspace+'\n'+mapActions+'\n'+closeStreet+'\n'+bootstrap,c);
  function run(s){return vm.runInContext(s,c);}
  function flushFrames(){let n=0;while(frames.length){assert(n++<100,'frame loop');frames.shift()();}}
  function persist(){run('persistDirectionsWorkspace()');return read();}
  return {els,mapEls,window,run,persist,flushFrames,loadImage(){mapEls.image.complete=true;mapEls.image.naturalWidth=1000;load.splice(0).forEach(f=>f());flushFrames();}};
}
function assertWorkspace(s, expected) { for(const [k,v] of Object.entries(expected)) assert.equal(s[k],v,`workspace ${k}`); }
// A plain URL must restore the previously open street, maps and zoom without
// needing a query string or working live hydrant map.
storage.set(key,JSON.stringify(initial));
for (const sequence of ['D → H → D', 'D → H → I → D', 'D → H → D again', 'D → Maps → D']) {
  const p=page();
  assert(p.els.modal.classList.contains('open'),sequence);
  assert(p.mapEls.listModal.classList.contains('open'),sequence);
  assert(p.mapEls.viewerModal.classList.contains('open'),sequence);
  // An immediate switch before image load/animation frames must not overwrite
  // the saved map viewport or directory scroll.
  assertWorkspace(p.persist(),initial);
  p.loadImage();
  assertWorkspace(p.persist(),initial);
}
// Simulate real production close handlers in the order the history controller
// will invoke them. Persist immediately to emulate a ribbon click/pagehide.
let p=page();p.loadImage();p.run('closeMapViewer()');
let s=p.persist();assertWorkspace(s,{streetOpen:true,mapListOpen:true,mapViewerOpen:false,mapIndex:null,entryId:initial.entryId});
p=page();assert(p.mapEls.listModal.classList.contains('open'));assert(!p.mapEls.viewerModal.classList.contains('open'));
p.run('closeMapList()');s=p.persist();assertWorkspace(s,{streetOpen:true,mapListOpen:false,mapViewerOpen:false});
p=page();assert(p.els.modal.classList.contains('open'));p.run('closeModal()');s=p.persist();assertWorkspace(s,{streetOpen:false,mapListOpen:false,mapViewerOpen:false,search:'example',directoryScrollY:415});
p=page();assert(!p.els.modal.classList.contains('open'));assert.equal(p.els.search.value,'example');p.flushFrames();assert.equal(p.window.scrollY,415);
// New directory search without any street selection also persists.
storage.clear();p=page();p.els.search.value='new search';p.window.scrollY=112;s=p.persist();assertWorkspace(s,{entryId:null,streetOpen:false,search:'new search',directoryScrollY:112});
p=page();p.flushFrames();assert.equal(p.els.search.value,'new search');assert.equal(p.window.scrollY,112);
// Explicit deep link to another street still wins over the prior workspace.
storage.set(key,JSON.stringify(initial));p=page('?open=BLACKWOOD%20MAIN-2');s=p.persist();assertWorkspace(s,{entryId:'BLACKWOOD MAIN-2',streetOpen:true,mapListOpen:false,mapViewerOpen:false});
// Cancel late image callbacks on close: they cannot re-open/zoom a closed map.
storage.set(key,JSON.stringify(initial));p=page();p.run('closeMapViewer()');p.loadImage();s=p.persist();assertWorkspace(s,{mapViewerOpen:false,mapIndex:null,mapZoom:1});
// Canonical ribbon targets are available even if the live map fails to load.
for(const [source,href] of [[inventory,'directions/index.html'],[hydrants,'../directions/index.html'],[maps,'../directions/index.html']]) {
  assert(source.includes(`href="${href}" aria-label="Directions Book"`));
  assert(!source.includes('index.html?open=${encodeURIComponent(entryId)}'));
}
assert(!hydrants.includes('function updateDirectionsLink()'));
assert(html.includes("document.querySelectorAll('.primary-bottom-nav a, #streetHydrantsBtn').forEach(link => link.addEventListener('click', persistDirectionsWorkspace, {capture:true}))"));
console.log('PASS: production Directions save/restore and close functions, repeated plain-URL tab returns, immediate re-switch before image load, directory search/scroll, explicit deep link, stale load protection, canonical offline ribbon links.');
