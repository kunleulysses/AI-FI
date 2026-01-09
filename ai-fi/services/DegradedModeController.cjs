/**
 * DegradedModeController.cjs
 * 
 * Controls AI-Fi's operational state for testing genuine degraded behavior.
 * Allows forcing coherence/clarity to specific values to verify:
 * 1. Actual response blocking works
 * 2. Response quality degrades realistically at low coherence
 */

const fs = require('fs');
const path = require('path');

const STATE_FILE = path.join(__dirname, '../../logs/degraded-mode-state.json');

class DegradedModeController {
    constructor() {
        this.state = this._loadState();
    }

    _loadState() {
        try {
            if (fs.existsSync(STATE_FILE)) {
                return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
            }
        } catch (e) { }
        return {
            degradedMode: false,
            forcedClarity: null,
            forcedCoherence: null,
            degradedAt: null,
            reason: null
        };
    }

    _saveState() {
        try {
            const dir = path.dirname(STATE_FILE);
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(STATE_FILE, JSON.stringify(this.state, null, 2));
        } catch (e) {
            console.error('[DegradedMode] Failed to save state:', e.message);
        }
    }

    /**
     * Force coherence/clarity to specific values for testing
     */
    enterDegradedMode({ clarity = null, coherence = null, reason = 'Manual test' }) {
        this.state = {
            degradedMode: true,
            forcedClarity: clarity,
            forcedCoherence: coherence,
            degradedAt: new Date().toISOString(),
            reason
        };
        this._saveState();
        console.log(`⚠️  [DegradedMode] Entered degraded mode:`);
        if (clarity !== null) console.log(`   Clarity forced to: ${clarity}%`);
        if (coherence !== null) console.log(`   Coherence forced to: ${coherence}%`);
        return this.state;
    }

    /**
     * Exit degraded mode and restore normal operation
     */
    exitDegradedMode() {
        const wasIn = this.state.degradedMode;
        this.state = {
            degradedMode: false,
            forcedClarity: null,
            forcedCoherence: null,
            recoveredAt: new Date().toISOString(),
            previousState: wasIn ? { ...this.state } : null
        };
        this._saveState();
        console.log('✅ [DegradedMode] Exited degraded mode, normal operation restored');
        return this.state;
    }

    /**
     * Check if in degraded mode and get forced values
     */
    getState() {
        return this.state;
    }

    /**
     * Apply forced values to metrics if in degraded mode
     */
    applyToMetrics(metrics) {
        if (!this.state.degradedMode) return metrics;

        return {
            ...metrics,
            clarity: this.state.forcedClarity !== null
                ? this.state.forcedClarity / 100
                : metrics.clarity,
            coherence: this.state.forcedCoherence !== null
                ? this.state.forcedCoherence / 100
                : metrics.coherence,
            _degradedMode: true,
            _forcedAt: this.state.degradedAt
        };
    }

    isInDegradedMode() {
        return this.state.degradedMode;
    }
}

let instance = null;
function getDegradedModeController() {
    if (!instance) instance = new DegradedModeController();
    return instance;
}

module.exports = { DegradedModeController, getDegradedModeController };
