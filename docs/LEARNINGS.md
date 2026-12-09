# Learnings

## Hosting (Railway)
- 2026-08-28: A Railway domain generated before the first successful deploy kept `targetPort: null`
  and the edge answered "Application not found" (a page titled 404 Not Found from Railway, not the app).
  Editing the port in config did not stick. Fix: delete the domain and generate a new one once the
  app is live.
- 2026-11-30: Builds hung for 40 minutes at the base-image step (Railpack and Nixpacks, with and without
  cache) while other projects built fine. The cause was the region: the service was in Singapore
  (`asia-southeast1`), and Fabricaite's Amsterdam builds worked the same afternoon. Fix: service moved to
  `europe-west4` (Amsterdam). The volume moved with it and the data survived. Builds now take about 20s.
  Builder is back on the default (Railpack), and NO_CACHE was removed.
  - A region move with a volume fails at "Migrate volumes" while any other deployment is still building.
    Cancel stuck builds in the dashboard first; the MCP and Railway's agent cannot cancel builds.
  - If builds hang and other projects build fine, compare regions before changing builders or caches.
- Every push to `main` on `Samcarr01/payday-splitter-api` deploys. Test UI changes on a branch first.
- Branch preview without deploying: open `/health` on the live domain in a browser, then
  `fetch('https://raw.githubusercontent.com/Samcarr01/payday-splitter-api/<sha>/index.html')` and
  `document.write` it. It runs on the real origin with real sync (use a test sync code). githack now
  shows an interstitial page, so it is not usable for this.
  - Reload `/health` before writing a second build into the same tab. Writing twice into one window
    fails with "Identifier 'PALETTE' has already been declared" (top-level `const`s already exist).
  - When the browser pane is hidden, animation frames and CSS transitions pause, so screenshots can
    catch the ring digits mid-roll. Check values with `getComputedStyle` before calling it a bug.
- Live domain: `api-production-e997.up.railway.app`. A second domain, `api-production-2aa9e`, was
  added by Railway's agent during domain fixes and also works.
- The old Vercel project `payday-splitter` is paused, not deleted.
- The Cowork sandbox cannot reach cdnjs and cannot install Playwright's browsers, so visual checks
  run in the in-app browser with the `/health` method above.

## Data contract
- 2026-12-09: State shape is now v3 (accounts are editable):
  `{v:3, pay, accounts:[{id, name, col}], payIn, spendTo, expenses:[{name, dest, amount, reimb}],
  savings:[{name, dest, amount}], ticks:{[accountId]:true}}`. `dest` is an account id.
  `col` is one of blue, coral, violet, teal, amber, pink, sky, slate.
- `migrate()` turns older data into v3 on load: v1 (savings as % of a total) and v2
  (`dest:'FD'|'Monzo'`, savings with no account) become accounts fd / monzo / plum, pay in First Direct,
  spending to Monzo, all pots to Plum. Unknown account ids fall back to the pay-in account.
  Tested 2026-12-09 against real v2 data on the test code: totals identical before and after.
- An old cached copy of the page on another device reads v3 wrongly (shows every expense as Monzo).
  It only writes back if edited, so refresh each device once after a data-shape release.
- localStorage keys unchanged: `pds-state-v2`, `pds-theme-v2`, `pds-code`. Sync code lives in the URL hash `#s=`.
  sessionStorage `pds-swept` (new) means the ring intro already played this session; it replaces `pds-counted`.
- API unchanged: `GET /state?code=` returns `{data, updated}` or `null`; `POST /state?code=` stores the body.
  The server stores any JSON, so data-shape changes need no server change. Data on the `/data` volume.
- Test sync code: `p527ce7q55m`. Never use Sam's own code for testing.

## Design
- 2026-11-30: First design score 0/5. The answer (the plan) was 6 phone screens down, under setup.
  Rule now: job order on phones is Pay, Plan, Setup. See docs/DESIGN.md. After the design pass: 5/5.
- An `<input>` keeps an intrinsic width of about 20 characters, which pushed a grid column past 390px.
  Give flex inputs `width:0` and grid columns `minmax(0,1fr)`.
- 2026-12-09: Showcase pass. Sam picked the split ring from three direction artboards, then approved
  a playable storyboard with six effects. Showing a working demo with toggles got a clear answer in
  one round, where adjectives would not have.
- Transfer labels cut off on phones ("Keep in First Dire...") with a 22px amount beside them.
  Fix: labels wrap under 768px and the amount drops to 20px.
- Phone inputs and selects are 16px so iOS Safari does not zoom in on tap.
