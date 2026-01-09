# AI-Fi Autonomy Handoff (Current State)

Date: 2025-12-04
Status: Partially active — frontend rebuilt; backend autonomy blocked by TLS/hostname + Gemini key; spiral storage init needs cleanup.

## What’s Implemented
- Site optimizer: diagnostics (tech/UX/perf), auto-fix via autonomous dev bridge, patch executor with backups and allowed roots, spiral memory logging (diagnostics/patches), monitoring worker (hourly + 3am deep scan).
- API endpoints: `/api/ai-fi/experience/diagnostic/run`, `/experience/diagnostic/:taskId/status`, `/experience/optimization/tasks`, `/experience/ui-optimization`, `/experience/patch/rollback`, `/experience/patches/applied`, `/experience/patches/drafts`.
- Chat intent: “run diagnostics on the website” triggers optimizer.
- Patch safety: executor only allows `client/ai-fi`, `app-public`, `public`; backups/drafts under `client/ai-fi/autonomous-patches/`.
- Frontend: dynamic theming wired (ThemeProvider + GlobalStyles + useAIFiOptimization), new `src/App.css` added; `npm run build` succeeds.

## Current Blockers
1) TLS/hostname mismatch: `https://34.173.35.8` returns cert mismatch; fetch fails. DNS `aifi.systems` doesn’t resolve on this host.
2) Missing Gemini API key: autonomous dev bridge returns `API key not valid` → no patches generated.
3) Spiral memory: LevelDB reports “Database is not open”; likely stale lock or path/config.

## Required Environment
```bash
export AIFI_SITE_URL=https://aifi.systems          # preferred
# or temporary: AIFI_SITE_URL=http://34.173.35.8   # bypass TLS hostname
export AIFI_AUTO_FIX=1
export AIFI_AUTO_APPLY=1
export AIFI_MONITOR_ENABLED=1
export GOOGLE_API_KEY=<valid_gemini_key>           # or GEMINI_API_KEY
export SPIRAL_DB_PATH=/opt/featherweight/FlappyJournal/ai-fi/data/spiraldb
# optional: SPIRAL_MEMORY_MASTER_KEY=<key> for encryption
```

## Fixes to Apply Now
1) Hostname/TLS: add `/etc/hosts` entry `34.173.35.8 aifi.systems` (requires sudo) and use `AIFI_SITE_URL=https://aifi.systems`, or switch to HTTP for testing.
2) Gemini key: set a valid `GOOGLE_API_KEY`/`GEMINI_API_KEY`.
3) Spiral DB: clear stale locks if needed (`rm ai-fi/data/spiraldb/LOCK LOG LOG.old MANIFEST-*` if safe), ensure path exists/writable.

## Validate After Fixes
- Run diagnostic + auto-fix:
```bash
cd /opt/featherweight/FlappyJournal/ai-fi
AIFI_SITE_URL=https://aifi.systems AIFI_AUTO_FIX=1 AIFI_AUTO_APPLY=1 \
GOOGLE_API_KEY=<key> SPIRAL_DB_PATH=./data/spiraldb \
node -e "const opt=require('./tools/site-optimizer.cjs'); opt.runFullDiagnostic({autoFix:true,tenantId:'self',signal:'manual_test'}).then(r=>console.log(JSON.stringify(r,null,2))).catch(e=>{console.error(e);process.exit(1);});"
```
- Check tasks: `GET /api/ai-fi/experience/diagnostic/<taskId>/status`.
- Check patches/backups: `client/ai-fi/autonomous-patches/`.
- Frontend: `npm run build` (already passing) and redeploy `client/ai-fi/dist`.

## Monitoring
- Start daemon/monitor: `node ai-fi/ai-fi-daemon.cjs` with envs above; monitor runs hourly + 3am deep scan.
- Logs: watch for fetch errors, spiral “Database is not open,” and Gemini auth errors.

## Notes
- Optimizer/analyzer now force IPv4-first resolution.
- Patch executor is restricted to web roots; auto-apply gated by `AIFI_AUTO_APPLY`.
- Frontend previously showed a black screen due to missing App.css; fixed and rebuilt.

