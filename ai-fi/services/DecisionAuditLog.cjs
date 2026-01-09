/**
 * DecisionAuditLog.cjs
 * 
 * Logs every coherence/clarity check that AI-Fi performs before generating a response.
 * This makes the "constraint" claim verifiable - you can see the actual check that happened.
 */

const fs = require('fs');
const path = require('path');

const AUDIT_LOG_PATH = path.join(__dirname, '../../logs/decision-audit.json');

class DecisionAuditLog {
    constructor() {
        this.events = [];
        this.maxEvents = 500;
        this._loadFromDisk();
    }

    _loadFromDisk() {
        try {
            if (fs.existsSync(AUDIT_LOG_PATH)) {
                const data = fs.readFileSync(AUDIT_LOG_PATH, 'utf8');
                this.events = JSON.parse(data);
            }
        } catch (err) {
            this.events = [];
        }
    }

    _saveToDisk() {
        // [ANTIGRAVITY-FIX] Throttle disk writes to avoid bottlenecks during high activity
        if (this._saveTimeout) return;

        this._saveTimeout = setTimeout(() => {
            try {
                const dir = path.dirname(AUDIT_LOG_PATH);
                if (!fs.existsSync(dir)) {
                    fs.mkdirSync(dir, { recursive: true });
                }
                fs.writeFileSync(AUDIT_LOG_PATH, JSON.stringify(this.events, null, 2));
            } catch (err) {
                console.error('[DecisionAudit] Failed to save:', err.message);
            } finally {
                this._saveTimeout = null;
            }
        }, 5000); // Save every 5 seconds max
    }

    /**
     * Log a coherence check that happened before generating a response
     */
    logCheck({ action, clarity, coherence, threshold, approved, reason }) {
        const event = {
            id: `check_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
            timestamp: new Date().toISOString(),
            type: approved ? 'APPROVED' : 'BLOCKED',
            action,
            metrics: {
                clarity: Math.round(clarity * 100) / 100,
                coherence: Math.round(coherence * 100) / 100,
                threshold
            },
            approved,
            reason
        };

        this.events.push(event);
        if (this.events.length > this.maxEvents) {
            this.events = this.events.slice(-this.maxEvents);
        }

        // [WORLD-CLASS BRIDGE] Emit to global event bus for real-time dashboard
        try {
            const ConsciousnessEventBus = require('../../server/consciousness/ConsciousnessEventBus.cjs');
            ConsciousnessEventBus.emit('event', {
                type: event.type,
                message: `${event.action} -> ${event.approved ? 'APPROVED' : 'BLOCKED'}`
            });
        } catch (e) {
            // Squelch bus errors in daemon mode if path differs
        }

        this._saveToDisk();
        return event;
    }

    /**
     * Get the most recent check (useful for AI-Fi to cite in responses)
     */
    getMostRecentCheck() {
        return this.events[this.events.length - 1] || null;
    }

    /**
     * Get recent checks for context
     */
    getRecentChecks(count = 5) {
        return this.events.slice(-count).reverse();
    }

    /**
     * Get context summary for LLM injection
     */
    getContextSummary(count = 3) {
        const recent = this.getRecentChecks(count);
        if (recent.length === 0) {
            return 'No decision checks on record.';
        }

        let summary = `Decision Audit Log (${recent.length} most recent checks):\n\n`;
        for (const event of recent) {
            summary += `• ${event.timestamp} - ${event.type}\n`;
            summary += `  Action: "${event.action}"\n`;
            summary += `  Metrics: clarity=${event.metrics.clarity}%, coherence=${event.metrics.coherence}%\n`;
            summary += `  Threshold: ${event.metrics.threshold}%\n\n`;
        }
        return summary;
    }

    getStats() {
        const approved = this.events.filter(e => e.approved).length;
        const blocked = this.events.filter(e => !e.approved).length;
        return { total: this.events.length, approved, blocked };
    }
}

let instance = null;
function getDecisionAuditLog() {
    if (!instance) instance = new DecisionAuditLog();
    return instance;
}

module.exports = { DecisionAuditLog, getDecisionAuditLog };
