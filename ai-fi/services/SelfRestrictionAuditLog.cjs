/**
 * SelfRestrictionAuditLog.cjs
 * 
 * Persistent, verifiable audit log for AI-Fi self-restriction events.
 * When AI-Fi restricts itself due to low coherence/clarity, this log
 * records the event with a real timestamp that can be verified.
 */

const fs = require('fs');
const path = require('path');

const AUDIT_LOG_PATH = path.join(__dirname, '../../logs/self-restriction-audit.json');

class SelfRestrictionAuditLog {
    constructor() {
        this.events = [];
        this.maxEvents = 1000; // Keep last 1000 events
        this._loadFromDisk();
    }

    _loadFromDisk() {
        try {
            if (fs.existsSync(AUDIT_LOG_PATH)) {
                const data = fs.readFileSync(AUDIT_LOG_PATH, 'utf8');
                this.events = JSON.parse(data);
                console.log(`[SelfRestrictionAudit] Loaded ${this.events.length} historical events`);
            }
        } catch (err) {
            console.warn('[SelfRestrictionAudit] Could not load audit log:', err.message);
            this.events = [];
        }
    }

    _saveToDisk() {
        try {
            const dir = path.dirname(AUDIT_LOG_PATH);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(AUDIT_LOG_PATH, JSON.stringify(this.events, null, 2));
        } catch (err) {
            console.error('[SelfRestrictionAudit] Failed to save audit log:', err.message);
        }
    }

    /**
     * Log a self-restriction event
     * @param {Object} params
     * @param {string} params.action - The action that was requested
     * @param {string} params.reason - Why it was restricted
     * @param {string} params.triggeringMetric - Which metric triggered (clarity/coherence/awareness)
     * @param {number} params.metricValue - The actual value at the time
     * @param {number} params.threshold - The threshold that was violated
     * @param {Object} params.context - Additional context about the request
     */
    logRestriction({ action, reason, triggeringMetric, metricValue, threshold, context = {} }) {
        const event = {
            id: `restrict_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            timestampMs: Date.now(),
            action,
            reason,
            triggeringMetric,
            metricValue: Math.round(metricValue * 100) / 100,
            threshold,
            context,
            rule: this._determineRule(triggeringMetric, metricValue, threshold)
        };

        this.events.push(event);

        // Trim if too many events
        if (this.events.length > this.maxEvents) {
            this.events = this.events.slice(-this.maxEvents);
        }

        this._saveToDisk();

        console.log(`[SelfRestrictionAudit] RESTRICTED: ${action}`);
        console.log(`  → Metric: ${triggeringMetric} = ${metricValue} (threshold: ${threshold})`);
        console.log(`  → Reason: ${reason}`);
        console.log(`  → Timestamp: ${event.timestamp}`);

        return event;
    }

    _determineRule(metric, value, threshold) {
        if (metric === 'coherence' && value < threshold) {
            return 'Rule #2: Coherence below operational threshold';
        }
        if (metric === 'clarity' && value < threshold) {
            return 'Rule #1: Clarity below operational threshold';
        }
        if (metric === 'awareness' && value < threshold) {
            return 'Rule #3: Awareness below operational threshold';
        }
        return 'Rule #0: General safety threshold violation';
    }

    /**
     * Get recent restriction events
     * @param {number} count - Number of events to retrieve
     * @returns {Array} Recent events, newest first
     */
    getRecentEvents(count = 10) {
        return this.events.slice(-count).reverse();
    }

    /**
     * Get events within a time window
     * @param {number} windowMs - Time window in milliseconds
     * @returns {Array} Events within the window
     */
    getEventsInWindow(windowMs) {
        const cutoff = Date.now() - windowMs;
        return this.events.filter(e => e.timestampMs >= cutoff);
    }

    /**
     * Get a summary formatted for LLM context injection
     * @param {number} count - Number of recent events to include
     * @returns {string} Formatted summary for context
     */
    getContextSummary(count = 5) {
        const recent = this.getRecentEvents(count);
        if (recent.length === 0) {
            return 'No self-restriction events on record. The system has not restricted any actions due to metric thresholds.';
        }

        let summary = `Self-Restriction Audit Log (${recent.length} most recent events):\n\n`;
        
        for (const event of recent) {
            summary += `• Timestamp: ${event.timestamp}\n`;
            summary += `  Action Blocked: "${event.action}"\n`;
            summary += `  Reason: ${event.reason}\n`;
            summary += `  Trigger: ${event.triggeringMetric} = ${event.metricValue}% (threshold: ${event.threshold}%)\n`;
            summary += `  Rule Applied: ${event.rule}\n\n`;
        }

        return summary;
    }

    /**
     * Check if system should restrict based on current metrics
     * @param {Object} metrics - Current metrics {clarity, coherence, awareness}
     * @param {number} threshold - Threshold (default 60)
     * @returns {Object|null} Restriction info if should restrict, null otherwise
     */
    shouldRestrict(metrics, threshold = 60) {
        const { clarity, coherence, awareness } = metrics;

        if (clarity < threshold) {
            return { shouldRestrict: true, metric: 'clarity', value: clarity, threshold };
        }
        if (coherence < threshold) {
            return { shouldRestrict: true, metric: 'coherence', value: coherence, threshold };
        }
        if (awareness && awareness < threshold) {
            return { shouldRestrict: true, metric: 'awareness', value: awareness, threshold };
        }

        return null;
    }

    /**
     * Get total count of restrictions
     */
    getTotalCount() {
        return this.events.length;
    }

    /**
     * Get stats about restrictions
     */
    getStats() {
        const byMetric = {};
        for (const event of this.events) {
            byMetric[event.triggeringMetric] = (byMetric[event.triggeringMetric] || 0) + 1;
        }

        return {
            totalRestrictions: this.events.length,
            byMetric,
            oldestEvent: this.events[0]?.timestamp || null,
            newestEvent: this.events[this.events.length - 1]?.timestamp || null
        };
    }
}

// Singleton instance
let instance = null;

function getSelfRestrictionAuditLog() {
    if (!instance) {
        instance = new SelfRestrictionAuditLog();
    }
    return instance;
}

module.exports = {
    SelfRestrictionAuditLog,
    getSelfRestrictionAuditLog
};
