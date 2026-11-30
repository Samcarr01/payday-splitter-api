# Learnings

## Hosting (Railway)
- 2026-08-28: A Railway domain generated before the first successful deploy kept `targetPort: null`
  and the edge answered "Application not found" (a page titled 404 Not Found from Railway, not the app).
  Editing the port in config did not stick. Fix: delete the domain and generate a new one once the
  app is live. Live domain is now `api-production-e997.up.railway.app`.
- 2026-11-30: Railway's Railpack builder (`mise-2026.11.12`) hung twice right after resolving
  `ghcr.io/railwayapp/railpack-builder`, with no log lines afterwards and the status page green. The old
  version kept serving the whole time. Fix: service builder switched to NIXPACKS (`update-service builder`).
  If a build hangs again, read the last build log line before blaming the code.
- Every push to `main` on `Samcarr01/payday-splitter-api` deploys. Test UI changes on a branch first.
- Branch preview without deploying: open `/health` on the live domain in a browser, then
  `fetch('https://raw.githubusercontent.com/Samcarr01/payday-splitter-api/<sha>/index.html')` and
  `document.write` it. It runs on the real origin with real sync (use a test sync code). githack now
  shows an interstitial page, so it is not usable for this.
- The old Vercel project `payday-splitter` is paused, not deleted.

## Data contract (do not change from a UI task)
- State shape: `{pay, expenses:[{name, dest:'FD'|'Monzo', amount, reimb}], savings:[{name, amount}]}`.
- localStorage keys: `pds-state-v2`, `pds-theme-v2`, `pds-code`. Sync code lives in the URL hash `#s=`.
- API: `GET /state?code=` returns `{data, updated}` or `null`; `POST /state?code=` stores the body. Data on the `/data` volume.

## Design
- 2026-11-30: First design score 0/5. The answer (the plan) was 6 phone screens down, under setup.
  Rule now: job order on phones is Pay, Plan, Setup. See docs/DESIGN.md. After the design pass: 5/5.
- An `<input>` keeps an intrinsic width of about 20 characters, which pushed a grid column past 390px.
  Give flex inputs `width:0` and grid columns `minmax(0,1fr)`.
