// RC17: history-depth regression tests using actual controller and selectors.
// A simulated browser history cannot emulate Android or Chromium UI interventions.
const assert = require('node:assert/strict');
const { install, selectLayers } = require('../shared/back-navigation.js');
function setup(page, order) {
  const handlers = {}, events = {}, observers = [];
  const original = { page: 'prior-tab' };
  let stack = [original, null], cursor = 1, pushes = 0, left = false;
  const opened = new Set(), closed = [];
  const controls = Object.fromEntries(order.map(([selector, close]) => [close, { click() { opened.delete(selector); closed.push(selector); } }]));
  const nodes = Object.fromEntries(order.map(([selector, close]) => [selector, { classList: { contains() { return false; } }, querySelector(s) { return controls[s]; } }]));
  const win = {
    location: { pathname: page }, addEventListener(k, f) { handlers[k] = f; },
    MutationObserver: class { constructor(f) { observers.push(f); } observe() {} },
    history: {
      get state() { return stack[cursor]; },
      pushState(s) { stack = stack.slice(0, cursor+1); stack.push(s); cursor++; pushes++; },
      go(n) { const target = cursor+n; if(target<0 || target>=stack.length) return; cursor=target; if(cursor===0) { left=true; return; } handlers.popstate({state:stack[cursor]}); },
      back() { this.go(-1); }
    }
  };
  const doc = { body:{}, querySelectorAll(){return [];}, addEventListener(k,f){events[k]=f;}, querySelector(s){return opened.has(s)?nodes[s]:null;} };
  const nav = install(win, doc, () => selectLayers(doc, order));
  function open(...selectors) { selectors.forEach(s=>opened.add(s)); events.click(); observers.forEach(f=>f()); }
  function close(s) { opened.delete(s); nav.sync(); }
  function back() { win.history.back(); observers.forEach(f=>f()); }
  return { open, close, back, nav, opened, closed, get pushes(){return pushes;}, get cursor(){return cursor;}, get left(){return left;} };
}
const inventory = [['#photoModal.open','#photoModalClose'],['#itemModal.open','#modalClose'],['appliance','#home']];
let n = setup('/index.html',inventory);
n.open('appliance'); n.open('#itemModal.open'); n.open('#photoModal.open');
assert.equal(n.pushes,3); n.back(); assert.deepEqual([...n.opened],['appliance','#itemModal.open']);
n.back(); assert.deepEqual([...n.opened],['appliance']); assert.equal(n.left,false);
assert.equal(n.pushes,3,'no post-Back push/re-arm while unwinding normal layers');
n.back(); assert.deepEqual([...n.opened],[]); n.back(); assert.equal(n.left,true);
const dirs = [['#mapViewerModal.open','#mapViewerClose'],['#mapListModal.open','#mapListClose'],['#modal.open','#closeBtn']];
n=setup('/directions/index.html',dirs);
n.open('#modal.open'); n.open('#mapListModal.open'); n.open('#mapViewerModal.open');
for(const [i,expected] of [['#mapViewerModal.open',2],['#mapListModal.open',1],['#modal.open',0]]) {
  n.back(); assert.equal(n.closed.at(-1),i); assert.equal(n.opened.size,expected); assert.equal(n.left,false);
}
assert.equal(n.pushes,3); assert.equal(n.cursor,1);
// Restored layers can all be present at the first sync, and must each get a stop.
n=setup('/directions/index.html',dirs); n.open('#modal.open','#mapListModal.open','#mapViewerModal.open');
assert.equal(n.pushes,3); n.back();n.back();n.back(); assert.equal(n.opened.size,0); assert.equal(n.left,false);
// Mixing on-screen close controls and Back should not create extra visible-layer stops.
n=setup('/directions/index.html',dirs); n.open('#modal.open','#mapListModal.open','#mapViewerModal.open');
n.close('#mapViewerModal.open'); n.back(); assert.deepEqual([...n.opened],['#modal.open']); n.back(); assert.equal(n.opened.size,0); n.back(); assert.equal(n.left,true);
n=setup('/directions/index.html',dirs); n.open('#modal.open','#mapListModal.open','#mapViewerModal.open'); n.close('#mapViewerModal.open'); n.open('#mapViewerModal.open'); assert.equal(n.pushes,3); n.back();n.back();n.back(); assert.equal(n.opened.size,0);
// Hydrants picker is a single independent layer.
n=setup('/hydrants/index.html',[['#streetPicker.open','#streetPickerButton']]); n.open('#streetPicker.open'); n.back(); assert.equal(n.opened.size,0); assert.equal(n.left,false); n.back();assert.equal(n.left,true);
console.log('PASS: Inventory 2 nested Backs, Directions 3 nested Backs, restored depth, manual close/reopen, Hydrants picker, normal root exit; no new pushes during normal Back sequence.');
