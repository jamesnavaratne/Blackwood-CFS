# RC17 — Operational Navigation (1 December 2026)
Version: v2.9.4.43. Baseline: Blackwood_CFS_RC16.zip (v2.9.4.42).

## Changes
- Replace RC16's single reusable history guard with one history entry per open operational layer. Normal Back traversals close one visible layer without pushing a replacement history entry. Existing close handlers remain responsible for modal cleanup. Manual closes leave reusable stops, which are consumed or skipped at the root.
- Inventory: expanded photo → item details → the existing inventory list (no rerender or appliance change). A subsequent Back can return to System Home.
- Directions: enlarged map → map list and street card → street card → street directory. The existing close handlers and scroll state remain intact.
- The Directions ribbon links on Inventory, Hydrants and Maps use the canonical, cached Directions URL. Directions now restores its own session workspace even without a query string, without depending on Leaflet or the hydrant map initialising. The explicit street-to-Hydrants pill still targets that street. A first visit with no saved Directions workspace opens the directory rather than implicitly choosing the Hydrants selection; deliberate Directions deep links to another street still work.
- Capture workspace state synchronously before every Directions ribbon departure and the street Hydrants pill. Restore visible layers synchronously, retain directory search/scroll even without a selected street, and retain the saved zoom/pan while the map image is loading. Ignore late map viewport restoration callbacks after the map is closed or changed.
- Updated release label, embedded metadata and service-worker shell cache name. The content-version identifier, offline asset manifest, actual maps/photos, Directions catalogue, inventory data and hydrant data are unchanged. RC14/15 image-loading logic unchanged.

## Validation and limits
- Automated Node history simulation: inventory and Directions nested Back, manual close/reopen, restored depth, Hydrants picker, root navigation, and no new history pushes during normal nested Back.
- Production Directions save/restore and map close functions tested in a mocked DOM/sessionStorage harness, including repeated tab returns, immediate switches before image loading, search/scroll, deliberate deep links and delayed callback cancellation.
- RC12–15, media readiness and inventory script structure regressions passed; inline JS syntax and static release audit passed.
- Local real-browser navigation was blocked by the test environment's browser policy. No live Android or installed-PWA test was completed. Chromium's history-intervention rules (especially Back immediately after automatically restoring a page without an interaction) remain a device-testing risk. Do not designate this release stable until Android testing confirms the expected results. The app's visible close controls remain available.

## Field test
1. In a populated inventory list, open an item and its photo. Back twice must land at the same list position; repeat on each appliance and after opening/closing the photo manually.
2. In Directions, open a street, Maps, then an enlarged map. Back three times must close only those layers, in order, and leave the same street directory search/scroll.
3. Leave a street and map list open, switch Directions → Hydrants → Directions repeatedly, then Directions → Hydrants → Inventory → Directions. Repeat with an enlarged zoomed/panned map and with the live hydrant map unavailable. Check immediate Back after returning and rapid switches while a map is loading.
4. Check the street-specific Hydrants pill still targets the intended street. Verify the permanent ribbon, photo loading and offline-ready content after the update.
