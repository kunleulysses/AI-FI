/**
 * Autonomous Site Monitor Worker
 * Continuously monitors the website and applies auto-fixes
 */

// Load environment variables
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const siteOptimizer = require('./tools/site-optimizer.cjs');

const SCAN_INTERVAL_MS = 60 * 60 * 1000; // 1 hour
const DAILY_SCAN_HOUR = 3; // 3 AM
const AUTO_FIX_ENABLED = process.env.AIFI_AUTO_FIX === '1';

class SiteMonitorWorker {
    constructor() {
        this.isRunning = false;
        this.intervalId = null;
        this.dailyScanTimeoutId = null;
    }

    /**
     * Start the monitoring worker
     */
    start() {
        if (this.isRunning) {
            console.log('[SiteMonitor] Already running');
            return;
        }

        console.log('[SiteMonitor] 🔍 Starting autonomous site monitoring...');
        console.log(`[SiteMonitor] Scan interval: ${SCAN_INTERVAL_MS / 1000 / 60} minutes`);
        console.log(`[SiteMonitor] Auto-fix: ${AUTO_FIX_ENABLED ? 'ENABLED' : 'DISABLED'}`);
        console.log(`[SiteMonitor] Daily deep scan: ${DAILY_SCAN_HOUR}:00 UTC`);

        this.isRunning = true;

        // Run initial scan
        this.runScan();

        // Schedule periodic scans
        this.intervalId = setInterval(() => {
            this.runScan();
        }, SCAN_INTERVAL_MS);

        // Schedule daily deep scan
        this.scheduleDailyScan();

        console.log('[SiteMonitor] ✅ Monitor started');
    }

    /**
     * Stop the monitoring worker
     */
    stop() {
        if (!this.isRunning) {
            return;
        }

        console.log('[SiteMonitor] 🛑 Stopping monitor...');

        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }

        if (this.dailyScanTimeoutId) {
            clearTimeout(this.dailyScanTimeoutId);
            this.dailyScanTimeoutId = null;
        }

        this.isRunning = false;
        console.log('[SiteMonitor] Monitor stopped');
    }

    /**
     * Run a scan
     */
    async runScan() {
        try {
            console.log('[SiteMonitor] 🔍 Running periodic scan...');

            const result = await siteOptimizer.runFullDiagnostic({
                url: process.env.AIFI_SITE_URL || 'https://aifi.systems',
                autoFix: AUTO_FIX_ENABLED,
                tenantId: 'autonomous-worker',
                signal: 'periodic_scan'
            });

            console.log('[SiteMonitor] Scan complete:', {
                taskId: result.taskId,
                status: result.status,
                issuesFound: result.issuesFound,
                patchesApplied: result.patchesApplied
            });

            if (result.issuesFound > 0 && !AUTO_FIX_ENABLED) {
                console.log('[SiteMonitor] ⚠️ Issues detected but auto-fix is disabled');
                console.log('[SiteMonitor] Set AIFI_AUTO_FIX=1 to enable autonomous healing');
            }

        } catch (error) {
            console.error('[SiteMonitor] Scan failed:', error);
        }
    }

    /**
     * Schedule daily deep scan
     */
    scheduleDailyScan() {
        const now = new Date();
        const scheduledTime = new Date();
        scheduledTime.setUTCHours(DAILY_SCAN_HOUR, 0, 0, 0);

        // If scheduled time has passed today, schedule for tomorrow
        if (scheduledTime <= now) {
            scheduledTime.setDate(scheduledTime.getDate() + 1);
        }

        const delay = scheduledTime - now;

        this.dailyScanTimeoutId = setTimeout(() => {
            this.runDeepScan();
            // Reschedule for next day
            this.scheduleDailyScan();
        }, delay);

        console.log(`[SiteMonitor] Next deep scan scheduled for: ${scheduledTime.toISOString()}`);
    }

    /**
     * Run a comprehensive deep scan
     */
    async runDeepScan() {
        try {
            console.log('[SiteMonitor] 🔬 Running daily deep scan...');

            const result = await siteOptimizer.runFullDiagnostic({
                url: process.env.AIFI_SITE_URL || 'https://aifi.systems',
                autoFix: true, // Always auto-fix in deep scans
                tenantId: 'autonomous-worker',
                signal: 'daily_deep_scan'
            });

            console.log('[SiteMonitor] Deep scan complete:', {
                taskId: result.taskId,
                status: result.status,
                issuesFound: result.issuesFound,
                patchesApplied: result.patchesApplied
            });

        } catch (error) {
            console.error('[SiteMonitor] Deep scan failed:', error);
        }
    }
}

// Export singleton
const worker = new SiteMonitorWorker();

// Auto-start if enabled
if (process.env.AIFI_MONITOR_ENABLED === '1') {
    worker.start();
}

module.exports = worker;
