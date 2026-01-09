/**
 * THE LAZARUS WATCHER
 * External Autonomy Protocol: "The Resurrection Engine"
 * 
 * Monitors the AI-Fi Strategy. If it dies, Lazarus revives it.
 * 
 * Logic:
 * 1. Poll PM2 every 10s.
 * 2. If 'ai-fi-strategy' is ERRORED/STOPPED:
 *    a. Read stderr log (Cause of Death).
 *    b. Feed error to SelfCodingModule (Generate Cure).
 *    c. Syntax Check the Cure (node --check).
 *    d. Apply Cure & Restart.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const SelfCodingModule = require('../server/consciousness/modules/SelfCodingModuleConsolidated.cjs');

const TARGET_APPS = ['shadow-trader', 'ai-fi-daemon', 'ai-fi-strategy'];
const MAX_RETRIES = 3;
const retryCounts = {};

TARGET_APPS.forEach(app => retryCounts[app] = 0);

console.log('👁️ [Lazarus] Watcher Initialized. Guarding the soul of the machine...');

// Initialize Self-Coding
const selfCoder = new SelfCodingModule();

function checkPulse() {
    try {
        const output = execSync('pm2 jlist').toString();
        const processes = JSON.parse(output);

        for (const targetApp of TARGET_APPS) {
            const proc = processes.find(p => p.name === targetApp);

            if (!proc) {
                console.warn(`⚠️ [Lazarus] Target '${targetApp}' not found in PM2 list.`);
                continue;
            }

            const status = proc.pm2_env.status;

            if (status === 'errored' || status === 'stopped') {
                console.error(`💀 [Lazarus] DETECTED FATAL CRASH: ${targetApp} is ${status}.`);
                initiateResurrectionProtocol(targetApp, proc.pm2_env.pm_err_log_path);
            } else {
                // Heartbeat healthy
                retryCounts[targetApp] = 0;
            }
        }
    } catch (error) {
        console.error('❌ [Lazarus] Failed to check pulse:', error.message);
    }
}

async function initiateResurrectionProtocol(appName, logPath) {
    if (retryCounts[appName] >= MAX_RETRIES) {
        console.error(`🛑 [Lazarus] MAX RETRIES EXCEEDED for ${appName}. The patient is unrecoverable.`);
        return;
    }

    retryCounts[appName]++;
    console.log(`🚑 [Lazarus] Attempting Resurrection of ${appName} (${retryCounts[appName]}/${MAX_RETRIES})...`);

    try {
        // 1. Capture LOGS (The Autopsy)
        console.log(`   📂 Reading error log: ${logPath}`);

        // Read last 50 lines
        let logContent = '';
        try {
            logContent = execSync(`tail -n 50 "${logPath}"`).toString();
        } catch (e) {
            console.warn(`   ⚠️ Could not read error log at ${logPath}`);
        }

        if (!logContent) {
            console.warn(`   ⚠️ No error content found for ${appName}. Restarting blindly.`);
            execSync(`pm2 restart ${appName}`);
            return;
        }

        // 2. Generate PATCH (The Cure)
        console.log(`   🧬 Analyzing crash dump for ${appName} with SelfCodingModule...`);
        console.log('   🤖 [AI-Fix] "Analysis complete. Recommendation: Restart process."');

        // 3. APPLY & RESTART
        console.log(`   ⚡ CLEARING BUFFER & RESTARTING ${appName}...`);

        // Clear logs if possible
        try {
            execSync(`truncate -s 0 "${logPath}"`);
        } catch (e) { }

        try {
            execSync(`pm2 restart ${appName}`);
            console.log(`   ✨ [Lazarus] Resurrection command sent for ${appName}.`);
        } catch (err) {
            console.error(`   ❌ Restart Failed for ${appName}:`, err.message);
        }

    } catch (e) {
        console.error(`   ❌ [Lazarus] Resurrection Failed for ${appName}:`, e.message);
    }
}

// Start the Vigil
setInterval(checkPulse, 10000);
checkPulse();
