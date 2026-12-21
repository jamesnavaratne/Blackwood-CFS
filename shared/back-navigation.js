/* RC17: one same-document history entry per operational layer.
 * Existing close handlers remain responsible for cleanup and persistence.
 */
(function () {
  'use strict';
  function install(win, doc, getLayers) {
    const marker = '__blackwoodBackRC17';
    const page = win.location.pathname;
    const history = win.history;
    const level = () => {
      const state = history.state?.[marker];
      return state?.page === page && Number.isSafeInteger(state.depth) && state.depth > 0 ? state.depth : 0;
    };
    let armed = level();
    let handling = false;
    function sync() {
      if (handling) return;
      armed = level();
      const depth = getLayers().length;
      // Allocate a distinct stop for each layer as it opens, not on Back.
      while (armed < depth) {
        try {
          history.pushState({ ...(history.state || {}), [marker]: {page, depth: armed + 1} }, '');
          armed++;
        } catch (error) { break; }
      }
      // Manual closes leave reusable stops. Back always closes exactly one
      // visible layer; unused stops are skipped only at the root.
    }
    function onPop() {
      const previous = armed;
      armed = level();
      if (handling || armed >= previous) return;
      const layers = getLayers();
      if (!layers.length) {
        // No visible layer: skip leftover manual-close stops and the base.
        history.go(-(armed + 1));
        return;
      }
      handling = true;
      try { layers[0](); } finally { handling = false; }
      // Normal sequential Back already has the next stop in history.
      // Only reconcile exceptional jumps or asynchronous changes.
      sync();
    }
    win.addEventListener('popstate', onPop);
    win.addEventListener('pageshow', sync);
    const watched = new WeakSet();
    const observer = new win.MutationObserver(sync);
    function watch() {
      doc.querySelectorAll('[data-cfs-back-layer]').forEach(node => {
        if (watched.has(node)) return;
        watched.add(node);
        observer.observe(node, { attributes: true, attributeFilter: ['class', 'hidden', 'aria-expanded'] });
      });
      sync();
    }
    const children = new win.MutationObserver(watch);
    children.observe(doc.body, { childList: true });
    doc.addEventListener('click', watch);
    doc.addEventListener('input', sync);
    doc.addEventListener('change', sync);
    watch();
    return { sync };
  }
  function selectLayers(doc, entries) {
    const layers = [];
    for (const [selector, close] of entries) {
      const node = doc.querySelector(selector);
      if (!node || node.classList.contains('v2-app-hidden-for-home')) continue;
      const control = node.querySelector(close) || doc.querySelector(close);
      if (control && !control.disabled) layers.push(() => control.click());
    }
    return layers;
  }
  function selectLayer(doc, entries) { return selectLayers(doc, entries)[0] || null; }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { install, selectLayer, selectLayers }; return; }
  const doc = document;
  const page = doc.body.dataset.cfsBackPage;
  const entries = {
    inventory: [
      ['.v2-global-search-modal.open', '.v2-global-search-close'],
      ['#photoModal.open', '#photoModalClose'],
      ['#issueModal.open', '#issueModalClose'],
      ['#quizModal.open', '#quizCloseBtn'],
      ['#learnerGuideModal.open', '#learnerGuideCloseBtn'],
      ['#itemModal.open', '#modalClose'],
      ['#drawer.open #optionsPanel:not([hidden])', '#optionsToggleBtn'],
      ['#drawer.open', '#closeDrawerBtn'],
      ['#referenceView.open #referenceCardLayer.open', '#referenceCardCloseBtn'],
      ['#referenceView.open', '#referenceCloseBtn']
    ],
    directions: [
      ['#directionIssueModal.open', '#directionIssueClose'],
      ['#mapViewerModal.open', '#mapViewerClose'],
      ['#mapListModal.open', '#mapListClose'],
      ['#modal.open', '#closeBtn']
    ],
    hydrants: [['#streetPicker.open', '#streetPickerButton']]
  }[page];
  if (!entries) return;
  const getLayers = () => {
    // Dynamic global search/home nodes are marked when discovered.
    if (page === 'inventory') doc.querySelectorAll('.v2-global-search-modal,.v2-appliance-home').forEach(n => { n.dataset.cfsBackLayer = ''; });
    const layers = selectLayers(doc, entries);
    if (page === 'inventory' && !doc.querySelector('.v2-appliance-home.open')) {
      const home = doc.getElementById('systemHomeHeaderBtn');
      if (home) layers.push(() => home.click());
    }
    return layers;
  };
  install(window, doc, getLayers);
})();
