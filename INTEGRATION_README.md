# Blackwood CFS — Operational Quick Reference Cards v0.40
## Additive module for the next main app build

### Contents
- `reference/index.html` — self-contained reference module with all 30 v0.40 printed cards. Exact card imagery and existing footer references retained; no new operational guidance.
- This integration README (not intended for deployment).

### Scope
Add this module to the actual latest running Blackwood CFS app source. Do not replace existing app entrypoints, inventory data, maps, directions, hydrants, training, admin or service worker files with older versions. This archive deliberately supplies no existing app files because the current running source was not supplied to this thread.

### Menu / navigation
1. Copy `reference/` to the app root alongside its existing modules.
2. Add **Operational Quick Reference Cards** under **Training** in the existing hamburger menu. Use the app's established menu styling and route conventions.
3. Open `reference/index.html?embed=1` inside the existing app shell using a same-origin iframe or equivalent isolated host. Use a frame title of "Operational Quick Reference Cards". The module's own duplicate header is hidden in embed mode; the preview's nonfunctional bottom navigation has been removed. Retain the actual app header, hamburger menu and permanent ribbon. Keep the iframe entirely inside the available content area (do not let the bottom ribbon cover the cards). Close the hamburger menu when opening the view. Do not open a separate external browser.
4. For a direct standalone route, `reference/index.html` also works with its own header and card history. Prefer embed mode for shell integration.

### Android / browser back
Embedded mode deliberately does not add browser history entries for individual cards. Integrate with the current central back handler **before** the ordinary route-exit logic, checking only when the reference view is active. For an iframe use:
```js
// Conceptual patch: use the real app's route and iframe references.
if (referenceViewIsActive &&
    referenceIframe.contentWindow?.BlackwoodReference?.closeOpenCard()) {
  return; // consume back: open card was closed by the module
}
// Otherwise fall through to the app's established back behaviour.
```
The API is synchronous in embedded mode; `isCardOpen()` is also available. Wire Android/browser back through the existing app controller; do not install a competing global back handler. Next/previous navigates cards without exiting. Closing a card returns to the list. Escape and close button also work in the module.

### Offline and update handling
- Add the same-origin reference URL to the app's existing service worker / Prepare for Offline Use mechanism. Account for both the actual embedded request (`reference/index.html?embed=1`) and the direct route (`reference/index.html`), or use the app's equivalent tested cache-key normalization. Use relative paths correctly if deployed under a GitHub Pages subpath.
- The file embeds all card images, CSS and JS; no external fetches or CDN dependencies. Approx. 3.9 MB uncompressed.
- Use the existing app cache/version update workflow. Do not introduce another service worker or independent cache reset. Verify the module opens on a subsequent cold launch in airplane mode after offline preparation. If offline preparation fails, surface that using the app's existing status mechanism.
- Favourites use existing browser localStorage key `bkwd-reference-v040-favourites`; preserve it across normal app updates and do not clear it when refreshing caches.

### Acceptance checks before merging
- All 30 cards (01–30) match the v0.40 printable draft; no extraneous cards. Search, category filters, favourites, magnification, and previous/next work.
- Open reference from Training hamburger; real app ribbon stays visible without overlap, including Android narrow viewport.
- Android back: card → reference list → previous app view. Test repeated cycles and next/previous.
- Test inside the installed Android PWA and desktop, including offline cold launch and update detection.
- Verify unaffected inventory (Rescue, 34P, CAFS), directions, hydrants, maps, training, admin and app navigation against latest baseline.
- v0.40 remains a first operational trial draft pending brigade review and approval. Do not imply official operational approval by integrating it.
- This archive was prepared as a handoff module, not tested against the actual latest host app. Complete live browser/PWA integration testing in the main app thread.

### Requested deliverable from the main app chat
Merge the module into the latest confirmed running baseline, implement the navigation, offline and back-handler changes above, and produce an update-only ZIP with only the host files actually changed plus `reference/index.html`. Keep a full-build backup as per the existing workflow.
