# AI-Fi Autonomous Site Optimization

Complete autonomous website maintenance and improvement system.

## Components

### 1. Site Optimizer (`/ai-fi/tools/site-optimizer.cjs`)
Main orchestrator that:
- Runs technical scans (ExternalSiteAnalyzer)
- Checks UX heuristics (CTAs, mobile viewport, accessibility)
- Monitors performance (load time, page size)
- Generates healing tasks via autonomous dev bridge
- Coordinates patch application

### 2. Patch Executor (`/ai-fi/tools/patch-executor.cjs`)
Safe patch application with:
- Path validation (only allows `client/ai-fi`, `app-public`, `public`)
- Automatic backups before changes
- Draft mode when auto-apply is disabled
- Rollback capabilities
- Applied patch tracking

### 3. Site Monitor Worker (`/ai-fi/site-monitor-worker.cjs`)
Continuous monitoring with:
- Periodic scans (every 1 hour by default)
- Daily deep scans (3 AM UTC by default)
- Auto-start via environment variable

## API Endpoints

### Run Diagnostic
```
POST /api/ai-fi/experience/diagnostic/run
{
  "url": "https://aifi.systems",  // optional
  "autoFix": true                 // optional
}
```

### Get Task Status
```
GET /api/ai-fi/experience/diagnostic/:taskId/status
```

### Get All Tasks
```
GET /api/ai-fi/experience/optimization/tasks
```

### Trigger UI Optimization
```
POST /api/ai-fi/experience/ui-optimization
{
  "url": "https://aifi.systems",    // optional
  "signal": "ui_optimization",       // optional
  "autoFix": true                    // optional
}
```

### Rollback Patch
```
POST /api/ai-fi/experience/patch/rollback
{
  "targetPath": "client/ai-fi/src/App.jsx"
}
```

### Get Applied Patches
```
GET /api/ai-fi/experience/patches/applied
```

### Get Draft Patches
```
GET /api/ai-fi/experience/patches/drafts
```

## Environment Variables

### Required for Auto-Apply
```bash
AIFI_AUTO_APPLY=1        # Enable automatic patch application
```

### Required for Continuous Monitoring
```bash
AIFI_MONITOR_ENABLED=1   # Start monitoring worker on boot
AIFI_AUTO_FIX=1          # Enable auto-fix in periodic scans
```

### Optional
```bash
AIFI_SITE_URL=https://aifi.systems  # Default site to monitor
```

## Usage

### One-Time Scan (Manual)
```bash
# Dry run (drafts only)
node -e "const opt=require('./ai-fi/tools/site-optimizer.cjs');opt.runFullDiagnostic({autoFix:false}).then(console.log);"

# With auto-fix (requires AIFI_AUTO_APPLY=1)
export AIFI_AUTO_APPLY=1
node -e "const opt=require('./ai-fi/tools/site-optimizer.cjs');opt.runFullDiagnostic({autoFix:true}).then(console.log);"
```

### Via API
```bash
# Run diagnostic with auto-fix
curl -X POST http://localhost:3000/api/ai-fi/experience/diagnostic/run \
  -H "Content-Type: application/json" \
  -d '{"url":"https://aifi.systems","autoFix":true}'

# Check status
curl http://localhost:3000/api/ai-fi/experience/diagnostic/<taskId>/status
```

### Via Chat Interface
```
run diagnostics on the website
```

### Enable Continuous Monitoring
```bash
# In your .env or environment
export AIFI_MONITOR_ENABLED=1
export AIFI_AUTO_FIX=1
export AIFI_AUTO_APPLY=1

# Start the daemon
node ai-fi/ai-fi-daemon.cjs
```

## Safety Features

### Path Validation
Patches can only be applied to:
- `client/ai-fi/*`
- `app-public/*`
- `public/*`

Attempts to modify other paths will be rejected.

### Automatic Backups
Every applied patch creates a timestamped backup in:
```
client/ai-fi/autonomous-patches/backups/
```

### Draft Mode
When `AIFI_AUTO_APPLY` is not set, patches are saved as drafts in:
```
client/ai-fi/autonomous-patches/
```

### Rollback
Use the rollback endpoint to restore from backup:
```bash
curl -X POST http://localhost:3000/api/ai-fi/experience/patch/rollback \
  -H "Content-Type: application/json" \
  -d '{"targetPath":"client/ai-fi/src/App.jsx"}'
```

## Monitoring

### Task History
The optimizer maintains a history of the last 100 tasks:
```bash
curl http://localhost:3000/api/ai-fi/experience/optimization/tasks
```

### Worker Logs
Monitor the continuous scanning worker:
```bash
tail -f logs/ai-fi-monitor.log
```

## Issue Detection

### Technical Issues
- HTTP errors (4xx, 5xx)
- Server errors in content
- Database connection failures
- JavaScript errors

### UX Issues
- Missing/weak CTAs
- No mobile viewport
- Missing alt text
- No loading indicators

### Performance Issues
- Slow load times (>3s)
- Large page size (>500KB)
- No caching headers

## Auto-Healing Flow

1. **Scan**: Worker or API triggers diagnostic
2. **Detect**: Issues identified via analyzers and heuristics
3. **Generate**: Autonomous dev bridge creates patches
4. **Validate**: Paths checked, backups created
5. **Apply**: Patches written (if auto-apply enabled)
6. **Record**: Task history and applied patches tracked
7. **Monitor**: Next scan validates fixes

## Troubleshooting

### Patches not applying
- Check `AIFI_AUTO_APPLY=1` is set
- Verify target path is in allowed roots
- Check logs for validation errors

### Worker not running
- Ensure `AIFI_MONITOR_ENABLED=1`
- Check daemon is started
- Verify no blocking errors in logs

### DNS/Network Issues
- Ensure server can reach `aifi.systems`
- Check firewall rules
- Verify DNS resolution

## Next Steps

1. ✅ Enable auto-apply: `export AIFI_AUTO_APPLY=1`
2. ✅ Start monitoring: `export AIFI_MONITOR_ENABLED=1`
3. ✅ Run first scan: via API or chat
4. ✅ Monitor task history and applied patches
5. ✅ Test rollback if needed

The system is now fully autonomous and will continuously maintain and improve the website without human intervention!
