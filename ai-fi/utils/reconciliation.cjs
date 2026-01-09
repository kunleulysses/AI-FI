/**
 * Reconciliation logger: records intent vs outcome for audit.
 */
const fs = require('fs');
const path = require('path');

const reconPath = path.join(__dirname, '..', 'logs', 'reconciliation.log');

function ensureDir() {
    const dir = path.dirname(reconPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function record(intent = {}, outcome = {}) {
    try {
        ensureDir();
        const entry = {
            timestamp: new Date().toISOString(),
            intent,
            outcome
        };
        fs.appendFileSync(reconPath, JSON.stringify(entry) + '\n', 'utf8');
    } catch (e) {
        // swallow
    }
}

module.exports = { record, reconPath };
