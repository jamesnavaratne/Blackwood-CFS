## v2.9.4.43 — Operational Navigation RC17 (1 December 2026)
- Depth-aware Back navigation, independent Directions workspace restoration and canonical ribbon links. See OPERATIONAL_NAVIGATION_RC17_CHANGELOG.md for changes and device testing limits.

## v2.9.4.42 — Back Navigation RC16 (25 November 2026)
- Adds shared Back handling for operational overlays; preserves RC14/15 photo loading and offline content. See BACK_NAVIGATION_RC16_CHANGELOG.md for scope and validation limits.

## v2.9.4.40 — Inventory Startup RC13 (24 November 2026)
- Coalesced repeated global Inventory locker-caption cleanup work after bursts of clicks; retains the 80 ms trailing delay and the unchanged startup sweeps.
- Coalesced redundant 34P heading corrections after rapid appliance switching; retains the 120 ms delay and unchanged selector/heading rules.
- Added focused Node regression tests for both timer-coalescing paths, including final-state changes after bursts, and preserved RC12 photo-fade tests.
- Existing navigation, photographs, map data, live feed, offline strategy and content-version identifier are unchanged.
- Updated release metadata and application-shell cache name. No new operational resources.
- Static/simulated tests do not replace phone/tablet regression testing.

## v2.9.4.39 — Inventory Performance RC12 (23 November 2026)
- Consolidated closely spaced Inventory modal photo-fade scans into one pending 40 ms task.
- Preserved existing modal image selectors, fade styling, onload handlers and operational navigation.
- Added automated regression test for rapid-click scheduling and photo-ready binding.
- Updated app release identifier and service-worker shell cache; offline content version unchanged.
- No changes to offline cache preference, photos, maps, directions, or CFSScan feed.

# v2.9.4.30 — Menu & Directions RC3 — 15 November 2026

See MENU_DIRECTIONS_RC3_CHANGELOG.md.

# v2.9.4.29 — Menu & Maps RC2 — 15 November 2026

See `MENU_MAPS_RC2_CHANGELOG.md` for changes and checks.

# v2.9.4.5 Stable — 2026-09-29

- Consolidated every verified v2.9.4.4 tablet, UBD and mobile safe-area change into one unambiguous stable release.
- Preserved the simplified Hydrants title, mobile Directions alphabet-rail clearance and taskbar-cleared Inventory drawer.
- Advanced all user-facing version labels, release metadata and the service-worker cache identity to v2.9.4.5.
- No inventory, Directions, UBD, Hydrants or workspace-persistence behaviour was removed.

# v2.9.4.4 Stable — 2026-09-28

- Promoted the verified Tablet Landscape Trial RC3 feature set to stable.
- Simplified the Hydrants title by removing release-candidate build jargon.
- Kept the Directions alphabet rail below the full sticky header on phones.
- Kept the Inventory drawer and its version label above the persistent taskbar.

# v2.9.4.4 Tablet Landscape Trial RC3 — 2026-09-28

- Kept the landscape street Directions card at its normal 640px width when UBD opens.
- Moved the unchanged-size street card left instead of shrinking it.
- Allowed the UBD list/viewer pane to fill all remaining landscape width.
- Removed the RC1 narrow-pane header reflow rules because they are no longer needed.
- Preserved RC2 immediate 100% UBD pan, saved workspace state and reverse modal close order.
- Updated trial labels, documentation and service-worker cache identity.

# v2.9.4.4 Tablet Landscape Trial RC2 — 2026-09-28

- Enabled one-finger UBD drag/pan immediately at the opening 100% view.
- Added mouse drag/pan at 100% and at zoomed levels.
- Preserved pinch, double-tap, double-tap-and-slide and button zoom controls.
- Preserved saved UBD position, taskbar workspace state and reverse modal close order.
- Updated trial labels, documentation and service-worker cache identity.

# v2.9.4.4 Tablet Landscape Trial RC1 — 2026-09-27

- Enabled landscape rotation for the installed PWA by changing the manifest orientation from `portrait` to `any`.
- Added a tablet-landscape three-column Inventory layout.
- Kept Inventory item, quiz, learner-guide, issue and photo modals above the persistent taskbar.
- Added a side-by-side Directions and UBD workspace in tablet landscape without changing modal state or reverse close order.
- Condensed the Hydrants header in tablet landscape to increase live map space.
- Changed all three landscape taskbars to a compact horizontal icon-and-label layout.
- Added left and right safe-area handling for supported landscape tablets.
- Preserved `v2.9.4.3 Stable` as the stable baseline; this package is a trial only.

# v2.9.4.3 Stable — 2026-09-27

### Inventory collapse indicator consistency
- Replaced the collapsed locker/group heading chevron with `+`.
- Replaced the expanded locker/group heading down arrow with `−`.
- Matched the Inventory Home Expand All / Collapse All indicator glyphs to the same convention.
- Preserved all collapse state, keyboard access, inventory filtering and workspace restoration behaviour.
- Updated stable version labels, release metadata, offline fingerprint and service-worker cache identity.

# v2.9.4.2 Stable — 2026-09-27

### Reverse-order modal closing
- Added one stack-aware backdrop close function for the Directions/UBD workspace.
- Outside clicks now close the enlarged UBD viewer first, the UBD list second and the street Directions modal last.
- Kept each modal's explicit X button scoped to that modal's intended action.
- Preserved normal interaction with the street modal and Hydrants pill while UBD split panels are open.
- Updated stable version labels, release metadata, offline fingerprint and service-worker cache identity.

# v2.9.4.1 Stable — 2026-09-27

### UBD split-panel layering fix
- Scoped enlarged UBD outside-close handling to the viewer's own backdrop instead of a document-wide capture listener.
- Restored normal interaction with the open street Directions modal, including the Hydrants pill, while the split-panel UBD viewer is open.
- Kept outside-click closing for the full-screen UBD viewer where its backdrop is visible.
- Preserved the street modal, UBD list/viewer state, taskbar navigation and all three saved workspaces.
- Updated stable version labels, release metadata, offline fingerprint and service-worker cache identity.

# v2.9.4 Stable — 2026-09-27

### Stable operational baseline
- Promoted the field-checked Operational Workspace RC6 behaviour to the stable v2.9.4 baseline.
- Revalidated all 403 inventory items, 678 Directions entries, 678 Hydrants catalogue entries, 12 UBD images and 67 offline assets.
- Kept the persistent three-tab workspace, closed Directions modal behaviour, UBD outside-tap close and Inventory item/photo continuity unchanged.
- Hardened delegated click handling so unexpected non-element event targets cannot interrupt photo, UBD, Hydrants picker or workspace persistence behaviour.
- Removed obsolete generated Rescue photo references and made future inventory rebuilds reject explicitly configured photo files that are missing.
- Updated visible version labels, release metadata and the service-worker app-shell cache for the stable release.

# v2.9.4 Operational Workspace Test RC6 — 2026-09-27

### Directions closed-state and UBD backdrop consistency
- Corrected Directions restoration so a deliberately closed street modal stays closed after switching tabs and returning.
- Preserved the main Directions list search and page position when its street modal is closed.
- Kept the existing selected-street, street-modal and UBD restoration when those layers were actually left open.
- Added outside-tap closing for the enlarged UBD viewer, consuming only the top modal layer so the underlying street/map-list modal remains open.
- Preserved RC5 Inventory item/photo continuity and RC4 Hydrants map continuity.

# v2.9.4 Operational Workspace Test RC5 — 2026-09-27

### Inventory item continuity
- Preserved the open Inventory item-details modal when switching to Directions Book or Hydrants and back.
- Restored the same item and item-modal scroll position alongside the appliance, locker/filter, search and page position.
- Preserved an open item photo viewer, including its image, zoom and relative pan position.
- Retained RC4's independent Directions, Hydrants and Inventory workspace behaviour and persistent System Home taskbar.

# v2.9.4 Operational Workspace Test RC4 — 2026-09-27

### Stateful three-tab operational workspace
- Kept the full-width Inventory / Directions Book / Hydrants taskbar visible on System Home.
- Added session restoration for the selected Inventory appliance, locker/filter, search text, page position and System Home state.
- Added session restoration for the Hydrants selected street, exact map centre and zoom.
- Made the Inventory taskbar return to the existing Directions street and UBD workspace instead of reopening Directions at its default screen.
- Separated taskbar switching from the Directions Hydrants pill: the pill still targets the selected street, while taskbar tabs resume their existing workspace.
- Preserved the RC3 Directions/UBD modal state, selected map, zoom and pan behaviour.
- Kept all three active taskbar tabs as no-op controls so tapping the current workspace cannot accidentally reload it.

# v2.9.4 Operational Taskbar Test RC3 — 2026-09-27

### Instant Directions / UBD / Hydrants switching
- Raised the full-width taskbar above the Directions, UBD, inventory and photo modal layers so it remains visible and tappable throughout the app.
- Made the Directions taskbar Hydrants tab follow the currently selected street coordinate, matching the street modal's Hydrants pill.
- Added session workspace preservation for the selected Directions entry, street modal scroll position, UBD list/viewer state, selected UBD map, zoom and pan position.
- Returning from Hydrants through the Directions Book taskbar restores the same street modal and UBD viewer exactly where they were left.
- Reserved modal space above the taskbar so UBD content and controls are not hidden beneath it.
- Preserved RC2's circular live-location marker, safe direct-open default, all hydrant coordinates and all existing inventory/photo/training behaviour.

# v2.9.4 In-App Live Hydrants Test RC2 — 2026-09-27

### Android location marker and full-width taskbar
- Corrected the live-location marker so its blue centre renders as a circular dot instead of a narrow white vertical shape.
- Changed the Inventory / Directions Book / Hydrants navigation into a fixed, square-edged, full-screen-width taskbar on all three pages.
- Reserved taskbar space within the Hydrants layout so the map, attribution and lower-right controls remain visible above it.
- Corrected missing Hydrants URL coordinates so a direct visit centres on Blackwood CFS instead of treating absent values as `0,0`.
- Preserved all RC1 hydrant coordinates, map behaviour, inventory, storage-first photos, UBD maps and Training module.

# v2.9.4 In-App Live Hydrants Test RC1 — 2026-09-26

### Integrated live hydrant map and primary navigation
- Added a dedicated in-app Hydrants screen using the official Location SA hydrant layer (UID 334) and basemap.
- Added persistent Inventory / Directions Book / Hydrants navigation across all three primary screens.
- Changed each Directions Hydrants pill to open the in-app map centred on that entry's existing stored coordinate; the one unresolved entry retains the Blackwood CFS fallback.
- Added Selected street, Recently searched and Favourites sections, plus a direct Location SA link for the selected location.
- Added permission-based live user location and aligned 44 px locate/zoom controls at the lower right.
- Added generated `hydrants/locations.js` data to the normal rebuild, app shell, offline manifest and version fingerprint. Live hydrant markers and map tiles remain online-only.
- Preserved all RC9 inventory, storage-first photos, UBD maps, Training module, 678 Directions entries and 677 active hydrant coordinates.

# v2.9.3 Training Module Test RC9 — 2026-09-20

### Cross-platform HTTPS Hydrants link
- Restored the Hydrants pill to a genuine Location SA HTTPS link on every platform and browser.
- Restored Android's standard long-press link menu, including **Open in new tab** where offered by the installed browser.
- Removed the RC7/RC8 Android intent and browser-package handoff experiments, which could be retained inside an installed PWA and hid the normal web-link context menu.
- Kept `target="_blank"` plus external/no-opener protection as the standards-based new-tab request; final tab/window handling remains controlled by the user's browser and operating system.
- Preserved all hydrant coordinates, fallback behaviour, Roads basemap, zoom 18, layer UID 334, Directions state, photo stability, inventory, UBD and Training unchanged.

# v2.9.3 Training Module Test RC8 — 2026-09-20

### Broad external-browser Hydrants handoff
- Added browser-aware Android handoff for standard Chrome, Samsung Internet, Edge, Brave, Firefox, Firefox Focus, Opera, Opera Mini, DuckDuckGo, Vivaldi and Kiwi.
- Each recognised Android browser is addressed by its own package so the installed CFS WebAPK cannot recapture the Hydrants link.
- Apple, Windows and unrecognised browsers retain a normal external HTTPS link rather than being forced into any named browser.
- Preserved all hydrant coordinates, fallback behaviour, Roads basemap, zoom 18, layer UID 334, Directions state, photo stability, inventory, UBD and Training unchanged.

# v2.9.3 Training Module Test RC7 — 2026-09-20

### Android native-browser Hydrants handoff
- Added an Android-only, user-tap-initiated BROWSABLE intent for the live Location SA Hydrants link so installed Chrome PWAs hand the page to Android's browser/default URL handler instead of retaining it inside the app window.
- Kept the RC6 direct external link for desktop and non-Android devices.
- Included the unchanged HTTPS Location SA URL as the Android browser fallback.
- Preserved all hydrant coordinates, fallback behaviour, Roads basemap, zoom 18, layer UID 334, Directions state, RC5 photo stability, inventory, UBD and Training unchanged.

# v2.9.3 Training Module Test RC6 — 2026-09-20

### Native-browser Hydrants handoff
- Changed the Directions Hydrants pill from a script-created popup to a direct cross-origin browser link.
- The live Location SA hydrant page now opens outside the installed app/browser page where supported, leaving the selected Directions entry ready when the user returns.
- Preserved every hydrant coordinate, reviewed vicinity anchor, zoom 18, Roads basemap, layer UID 334 and the Government Road Springfield grey fallback unchanged.
- Preserved RC5 photo stability, storage-first media, inventory, UBD, Training and all other Directions behaviour unchanged.

# v2.9.3 Training Module Test RC5 — 2026-09-20

### Enlarged item-photo layout correction
- Corrected the RC4 positioning regression that left the enlarged item-photo viewer anchored from the middle of the viewport and extending below the browser window.
- The enlarged viewer now occupies a stable, safe-area-aware viewport frame with the header, image and caption contained on screen.
- Kept the no-animation/no-transformed-compositing anti-flash treatment and the storage-first loading of prepared item photos.
- Preserved UBD/locker-photo speed, inventory data, Training, Directions and Hydrants unchanged.

# v2.9.3 Training Module Test RC4 — 2026-09-20

### Stable inventory item-image viewer
- Extended prepared-media storage-first loading to item-specific inventory photos, including Blackwood Rescue's Block Tray Layout image.
- Removed stacked legacy opacity, fade and transformed-modal compositing from item-photo previews and the enlarged photo viewer.
- Decode the enlarged image before display and guard against stale preload/close timers changing the displayed source after reopening.
- Preserved the RC3 storage-first UBD/locker-photo behaviour, inventory data, Training module, Directions Book and hydrant links unchanged.

# v2.9.3 Training Module Test RC3 — 2026-09-20

### Faster prepared media
- After a complete, current Prepare for Offline Use download, locker photos and UBD/reference-map images now load directly from device storage for a faster response.
- Before offline preparation, or whenever the stored package is incomplete or stale, those images remain live-first so updated media is not hidden by an older saved copy.
- Preserved the durable offline content/status caches across app-shell updates and bumped the app-shell cache for GitHub/PWA update detection.

# v2.9.3 Training Module Test RC2 — 2026-09-18

### Refined
- Generate Quiz control made more prominent while remaining theme-aware.
- Learner Guide description simplified.
- All Learner Guide link sub-descriptions standardised to “Open learner guide”.
- TRAINING hamburger pills spaced consistently with appliance pills.

## v2.9.3 PERSONAL UBD + Training module test RC1
- Built directly from the user-supplied running/stable v2.9.3 package; inventory workbook, generated inventory data, Directions Book, hydrants, UBD/reference maps and photos were not rebuilt or replaced.
- Item Location Quiz now shows the appliance hint continuously on every question.
- Added selectable quiz lengths: 5, 10, 15, 20, 25, 50 or all available questions.
- Added the matching existing locker/cabin photo to the revealed answer side of each quiz card when a mapped photo is available.
- Added a Training > Learner Guide Links pill with Basic Firefighting, Breathing Apparatus and Defensive Fire Suppression links to the SA CFS Volunteer site.
- Preserved existing inventory themes and reused the established modal/pill styling.

## v2.9.3 PERSONAL UBD - Hydrants reviewed second-pass test RC1
- Built from the user-validated v2.9.2 Personal UBD full Live Hydrants test baseline.
- Re-reviewed all 217 previously unresolved Directions entries while preserving the official stored-coordinate and no-runtime-geocoding model.
- Added 154 reviewed exact official resolutions and 62 deliberately labelled reviewed vicinity/approach anchors.
- Reduced grey Blackwood CFS fallback links from 217 to 1; GOVERNMENT ROAD SPRINGFIELD remains unresolved because the evidence was still too uncertain.
- Preserved the original 461 official accepted links and the five user-validated coordinates exactly.
- Kept future manual coordinate overrides at highest priority, followed by reviewed resolutions and original collector results.
- Added permanent exact-resolution, vicinity-anchor and remaining-unresolved reports for later review.
- Doubled the Directions UBD viewer maximum zoom from 4× to 8×.
- Added immediate pressed/loading feedback to the Update available popup's Refresh now button before the service-worker refresh/reload proceeds.
- Preserved Read Aloud, Super UBD, Blackwood CFS Response Zone, all UBD/reference maps, Directions data, inventory, favourites, search, photos, offline assets and Windows/GitHub rebuild workflow.
- Hydrant data, maps and tiles remain excluded from Prepare for Offline Use.

## v2.9.2 PERSONAL UBD - Full Live Hydrants rollout test RC1
- Built from the confirmed v2.9.1 Personal UBD + Read Aloud + five-street Live Hydrants working baseline.
- Processed all 678 Directions entries with the official Government of South Australia Location SA SAGAF_PLUS collector using outSR=4326.
- Added 461 active stored-coordinate Hydrants links and 217 grey unresolved fallback links: 77 failed and 140 ambiguous.
- Preserved the five user-validated coordinates exactly.
- Grey Hydrants pills open the live Location SA Roads map at Blackwood CFS, 16A Gorse Avenue, Hawthorndene, with hydrant layer UID 334 enabled.
- Retained UPPER STURT ROAD HAWTHORNDENE as unresolved after the explicit 192 Upper Sturt Road official lookup returned no exact candidate.
- Added permanent full, accepted, failed, ambiguous, manual-override and unresolved review reports.
- Normal Windows and GitHub rebuilds now reapply stored coordinates without network geocoding; future manual coordinate overrides take priority.
- Preserved Read Aloud, Super UBD, Blackwood CFS Response Zone, UBD behaviour, all inventory data, favourites, search, photos, offline assets and rebuild workflow.
- Hydrant data, maps and tiles remain excluded from offline preparation.

## v2.9.1 PERSONAL UBD - Live Hydrants merge test RC1
- Built from the reviewed `v2.9.0 PERSONAL UBD` baseline, not from the reduced hydrants test package.
- Added the validated five-street Live Hydrants implementation from v2.9.1 Hydrants Test RC2.
- Preserved Directions Read Aloud, all 678 Directions entries, Super UBD, Blackwood CFS Response Zone, Belair National Park map, all nine UBD pages, inventory data, photos, offline preparation and Excel rebuild workflow.
- Hydrants links use live Location SA Roads at zoom 18 with hydrant layer UID 334 and no pin.
- Added official-coordinate cache/review files and rebuild tooling; no hydrant tiles or hydrant dataset are stored offline.

## v2.9.0 - Directions read-aloud RC1
- Added a compact speaker pill beside Report issue in each Directions modal.
- Uses the device's built-in speech synthesis; no audio files or server service are included.
- Reads only the street name followed by the Directions text exactly as stored.
- The pill toggles between Read and Stop, and speech stops when the modal closes or another street is opened.
- Directions data, wording and formatting are unchanged.

## v2.8.4 - Light mode font-weight update test RC5
- Slightly increased the weight of dark inventory text in Light mode for improved readability.
- Kept colours, spacing, component layout and Directions Book styling unchanged.
- Incremented the service-worker version specifically to test the v2.8.3 in-app Update available prompt on existing installations.

## v2.8.3 - In-app update prompt RC4
- Added a user-controlled Update available banner shown when a newer service worker or newer published content version is detected.
- Added Refresh now and Later actions; updates never force-reload the app during use.
- Checks for updates on launch, reconnection, return from background, and periodically while online.
- Preserved prepared photos and UBD maps across app-shell upgrades by moving offline content and readiness status into durable dedicated caches.
- Migrates v2.8.2 prepared content automatically during this upgrade.
- Kept offline-content refresh separate: OPTIONS still indicates when Prepare for Offline Use should be run again.

## v2.8.1 RC2 - Light mode readability and offline workflow correction
- Corrected inventory Light mode headings, counters, locker titles and header icons that were still inheriting white-on-dark styling.
- Kept Directions Book styling unchanged.
- Clarified that installation is recommended for offline use but is not a strict requirement in supported browsers.
- Restored the GitHub Actions rebuild workflow that was accidentally excluded from the v2.8.0 package.
- Expanded the workflow so inventory, photo and map changes regenerate content metadata and the offline asset version.

## v2.8.0 RC1 - Volunteer options, offline preparation and inventory light mode
- Added a themed notification clarifying that Out of Service changes are stored only on the current device and should be reported by email through Report Issue.
- Added a collapsed OPTIONS section after Training in the hamburger menu.
- Moved the inventory theme palette into OPTIONS and added one inventory-only Light mode; Directions Book theme behaviour is unchanged.
- Added Prepare for Offline Use with progress and device status, caching inventory photos, Directions Book content and all supplied UBD/reference maps.
- Added automatic Inventory Excel and Directions Book update dates in OPTIONS.
- Extended the Excel rebuild tool to read Excel's embedded last-saved timestamp and regenerate deterministic content/offline metadata.
- Extended the GitHub workflow to refresh content metadata when inventory, photos, maps or Directions operational content changes.

## v2.7.2 - Directions pill line colours and title colour restore
- Kept the System Home Directions Book emphasis but aligned both double-line accents with the same cyan family as the other home pills.
- Preserved the clickable Directions Book title-home behaviour while restoring its original blue-and-white appearance.

## v2.7.1 - Directions launch clarity and title-home link
- Gave the System Home Directions Book pill a slightly stronger filled / double-outline treatment so it stands out a little more on a job while keeping the same theme language.
- Made the Directions Book title in the top-left header return to System Home when tapped/clicked.
- Left the existing separate home button in place.

## v2.7.0 RC1 - Directions handoff, locker swipe cue, and ribbon edge fix
- Built from the accepted inventory-update baseline containing 146 Blackwood Rescue items.
- Added a dark first-paint handoff for the Directions Book to remove the white navigation flash.
- Increased controlled horizontal locker-swipe movement and added a progressive edge arrow showing the destination locker.
- Replaced viewport-level tab centring with contained ribbon scrolling to prevent the right-side white stripe on the final locker and Out of Service tabs.
- Preserved inventory modal status behaviour, themes, photos, Directions data, and Excel rebuild workflow.

## v2.6.2 STABLE - Inventory source update
- Accepted the user-edited Excel/inventory build as the new stable data baseline.
- Blackwood Rescue inventory increased from 145 to 146 items with BLOCK TRAY LAYOUT - CHOCKS in Locker 2.
- Preserved the descriptive block_tray_layout_chocks.jpg photo filename and all other application content.

## v2.6.1 - Compact status icon size alignment
- Reduced the green tick on locker-page item cards to better match the favourites star.
- Normalised the green tick and red cross so they render at the same compact size.
- Left full service-status wording and modal behaviour unchanged.

## v2.6.0 - Compact locker-card status indicators
- Replaced the full green In service badge on locker-page item cards with a compact green tick.
- Replaced the full red Out of service badge on locker-page item cards with a compact red cross.
- Preserved the full status wording, status controls, and editing behaviour inside the item modal.
- Removed temporary test-blue/green/yellow/red HTML pages from the packaged app.

## v2.5.9 - Cohesive surface fine pass
- Performed a final cohesion pass across item pills, locker headings, All Items pills, locker photo pills, and unselected ribbon pills.
- Softened gradients further and reduced glow/border variance for a more unified dark neon look.
- Slightly tuned item pill brightness so they sit in the same visual family without looking flat.
- Kept palette-aware behaviour across Blue, Green, Yellow, and Red themes.

## v2.5.8 - Theme review and subtler item pills
- Reviewed the latest inventory styling across theme changes.
- Removed the stale cool-blue cast from inventory item pills so palette switching stays consistent.
- Reduced the item-pill gradient for a subtler finish.
- Preserved the accepted hamburger menu and recent locker-surface work.


## v2.5.7 - Item pill finish and softer locker headings
- Softened the expandable locker heading gradients again.
- Updated individual inventory item pills to use the same theme-aware locker-photo capsule surface.
- Removed the thin accent line/highlight above the All Items and locker-photo pill titles.
- Preserved the accepted hamburger menu styling from v2.5.5 onward.

# Blackwood CFS Changelog

## v2.5.6 — Locker surface refinement

### Improved
- Preserved the accepted v2.5.5 hamburger menu treatment unchanged.
- Softened the light-to-dark gradient in expandable locker headings.
- Matched unselected Home/Cabin/locker ribbon pills to the preserved theme-aware locker-photo capsule background.
- Matched the large All Items capsule on each appliance Home tab to the same locker-photo capsule background.
- Kept active ribbon pills visually distinct.

# Changelog

## v2.5.5 Dark neon surface consistency — 2026-07-28
- Restored deeper, theme-aware gradients to the hamburger drawer.
- Reworked drawer buttons and active states with restrained neon borders and glow.
- Restored dark neon richness to collapsed and expanded locker headings.
- Kept the brighter v2.5.3 inventory cards and the v2.5.4 Directions-style search bar unchanged.
- Updated the service-worker cache key for deployment.

## v2.5.4 Inventory search visual alignment — 2026-07-28
- Restyled the inventory-page search field to match the Directions Book design language.
- Replaced the separate **Clear** button with an inset circular **×** clear control.
- Preserved the existing inventory search and clear behaviour.
- Updated the service-worker cache key so the visual change is picked up after deployment.

## Blackwood CFS v2.0 Stable Baseline before Directions fidelity checks — 2026-07-11

Housekeeping-only stable release package.

- Added Directions Book Word source documents to `directions/source/`.
- Added `directions/source/README.txt` with the suggested Directions update workflow.
- Updated root `README.md` and `README.txt` to describe the combined Inventory + Directions app.
- Updated `RELEASE_MANIFEST.json` for the stable baseline.
- Added `STABLE_RELEASE_CHECKLIST.md`.
- No app logic, inventory data, Directions Book data, UBD map behaviour, photo folders, or UI behaviour changed in this housekeeping release.

# Blackwood CFS Changelog

## v2.0 RC1

### Added
- Multi-appliance support.
- Blackwood Rescue, Blackwood 34P, and CAFS 24 in one app.
- System home page with appliance selection.
- Hamburger Global Search.
- Global Search routing into the selected appliance's normal search results.
- `Appliance_Config` sheet support for Excel-driven locker/location ordering.
- Standardised appliance photo folders.
- Main appliance heading navigation back to the system home.

### Improved
- Rescue Blue header System Home button recoloured to neon blue/cyan instead of purple.
- Added visible theme-matched System Home button to the far right of appliance header.
- Main locker/cabin photo card now hides file paths and tap instructions; file paths are reserved for zoom modal.
- Locker/cabin photo file paths hidden on main page and shown inside zoom modal.
- Locker photo presentation trial: side capsule with text on the left and non-cropped tappable photo on the right.
- Patched 34P/CAFS locker photo mappings, added cabin front/rear support, and generated photo README files from current app data.
- Safe compact locker-photo preview added; title and clean file path retained.
- Mobile short-locker white-gap fix so theme background fills the viewport.
- Legacy light/dark button removed; dark themes retained.
- Legacy light/dark button fixed to remain in supported dark mode.
- Light theme removed; app returned to dark-only themes.
- Theme-coloured content background behind tiles.
- Refined Rescue Blue neon system home with lighter white text.
- Default dark Rescue Blue theme.
- 34P inventory title standardised to Blackwood 34P Inventory.
- Default theme set to dark Rescue Blue with matching neon system home.
- Rescue Blue dark styled system home.
- Blackwood Rescue preserved while adding 34P and CAFS 24.
- Photo filename/path display standardised.
- Safer locker/photo fade behaviour to reduce browser crashes.
- Home tab restored to appliance home behaviour.
- Hamburger menu organisation with SEARCH heading.
- Quiz support across selected appliances.
- Cleaner release package structure.

### Preserved
- Existing appliance item tiles.
- Starred items.
- Out of Service view.
- Existing appliance Home behaviour.
- Photo support.
- Offline/static GitHub Pages-friendly approach.

### Notes
- The active master workbook is `Blackwood_CFS_Master_Inventory.xlsx`.
- Legacy Rescue-only workbook is retained in `Archive/` for historical reference only.
