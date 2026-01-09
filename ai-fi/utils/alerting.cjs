/**
 * Lightweight alerting utility.
 * Writes alerts to disk for reconciliation/monitoring and logs to console.
 */
const fs = require('fs');
const path = require('path');

const alertLogPath = path.join(__dirname, '..', 'logs', 'alerts.log');

function ensureDir() {
    const dir = path.dirname(alertLogPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function alert(message, context = {}) {
    try {
        ensureDir();
        const entry = {
            timestamp: new Date().toISOString(),
            message,
            context
        };
        fs.appendFileSync(alertLogPath, JSON.stringify(entry) + '\n', 'utf8');
    } catch (e) {
        // Fall back to console only
    }
    console.warn(`🚨 [ALERT] ${message}`, context);
}

module.exports = { alert, alertLogPath };
