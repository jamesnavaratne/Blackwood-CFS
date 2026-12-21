# RC20 — Operational Quick Reference Cards (v0.40)
Release: v2.9.4.46, 21 December 2026. Apply on top of RC19.
- Adds the supplied 30-card reference module and a Training > Operational Quick Reference Cards button in the existing inventory hamburger.
- The previous handoff archive only supplied the module and instructions; this archive includes the host integration.
- Opens the reference module within the app, retaining the real header/ribbon. Closing the reference returns to the existing inventory view. The existing history controller handles card → reference list → prior view; no independent embedded history entries.
- Preserves existing card content/images and favourites key, the six Learner Guides, RC17 navigation, RC18 admin changes, operational data and media.
- Adds direct and embedded reference URLs to app shell and offline preparation (94 paths). Offline content version advanced to prompt re-preparation. The inventory rebuild script retains these paths in future publishes.
- The v0.40 card set remains a trial draft pending brigade approval; no operational guidance edited.
- Automated tests: simulated host/child Back and open/close, existing history/workspace and photo tests, syntax, offline references and ZIP overlay integrity. Real-browser launch unavailable in this environment; Android layout, native Back and offline cold launch still need device confirmation.

Installation: extract into the same root containing the existing index.html, replacing matching files. Commit and push the changed files, refresh the installed app to RC20, and Prepare for Offline Use again while online.
