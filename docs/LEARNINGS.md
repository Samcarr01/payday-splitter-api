# Learnings

## Hosting (Railway)
- 2026-08-28: A Railway domain generated before the first successful deploy kept `targetPort: null`
  and the edge answered "Application not found" (a page titled 404 Not Found from Railway, not the app).
  Editing the port in config did not stick. Fix: delete the domain and generate a new one once the
  app is live. Live domain is now `api-production-e997.up.railway.app`.
- Every push to `main` on `Samcarr01/payday-splitter-api` deploys. Test UI changes on a branch first:
  raw.githack.com/Samcarr01/payday-splitter-api/<commit sha>/index.html renders it (sync shows Offline there, which is expected).
- The old Vercel project `payday-splitter` is paused, not deleted.

## Data contract (do not change from a UI task)
- State shape: `{pay, expenses:[{name, dest:'FD'|'Monzo', amount, reimb}], savings:[{name, amount}]}`.
- localStorage keys: `pds-state-v2`, `pds-theme-v2`, `pds-code`. Sync code lives in the URL hash `#s=`.
- API: `GET /state?code=` returns `{data, updated}` or `null`; `POST /state?code=` stores the body. Data on the `/data` volume.

## Design
- 2026-11-30: First design score 0/5. The answer (the plan) was 6 phone screens down, under setup.
  Rule now: job order on phones is Pay, Plan, Setup. See docs/DESIGN.md.
