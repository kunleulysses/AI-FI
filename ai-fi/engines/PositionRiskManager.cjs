/**
 * PositionRiskManager.cjs
 * 
 * Handles risk management (SL/TP) for positions that cannot use native broker orders
 * (e.g. fractional crypto on Public.com).
 * 
 * Logic:
 * 1. Maintain a map of active monitoring targets { symbol: { sl, tp, entry } }
 * 2. Poll prices every N seconds
 * 3. If price crosses threshold, fire IMMEDIATE MARKET SELL
 */

const PublicClient = require('../services/PublicClient.cjs');
const StateDumper = require('../utils/StateDumper.cjs');
const TwitterBroadcaster = require('../services/TwitterBroadcaster.cjs'); // ADDED: Announcement capability
// Lazy-load to avoid circular dependency if Oracle imports other engines
let ConsciousnessOracle;
const fs = require('fs');
const path = require('path');

// BIOLOGICAL SAFETY THRESHOLD
// If system coherence drops below this, we refuse to execute logic.
// This prevents "panic selling" or "hallucinated exits".
const SAFETY_COHERENCE_THRESHOLD = 0.60;

class PositionRiskManager {
    constructor() {
        this.monitoring = new Map();
        this.isRunning = false;
        this.pollInterval = 5000; // 5 seconds (High frequency)
        this.statePath = path.join(__dirname, '../data/risk-monitor.json');
        this.loadMonitoringState();
    }

    /**
     * Start monitoring a position
     */
    addPosition(symbolOrObj, entryPrice, slPercent, tpPercent) {
        let symbol, entry, sl, tp;
        let slPct, tpPct;

        if (typeof symbolOrObj === 'object') {
            symbol = symbolOrObj.symbol;
            entry = symbolOrObj.entryPrice;
            slPct = symbolOrObj.slPercent || 2;
            tpPct = symbolOrObj.tpPercent || 4;
            // Handle both percentage and absolute price
            sl = symbolOrObj.slPrice || (entry * (1 - slPct / 100));
            tp = symbolOrObj.tpPrice || (entry * (1 + tpPct / 100));
        } else {
            symbol = symbolOrObj;
            entry = entryPrice;
            slPct = slPercent || 2;
            tpPct = tpPercent || 4;
            sl = entry * (1 - slPct / 100);
            tp = entry * (1 + tpPct / 100);
        }

        if (!symbol || !entry) {
            console.error(`⚠️ [RiskManager] Invalid monitor request: ${symbol} @ ${entry}`);
            return;
        }

        this.monitoring.set(symbol, {
            entryPrice: entry,
            slPrice: sl,
            tpPrice: tp,
            slPercent: slPct,
            tpPercent: tpPct,
            status: 'active',
            addedAt: Date.now(),
            updatedAt: Date.now()
        });

        console.log(`🛡️ [RiskManager] Monitoring ${symbol}: Entry $${entry.toFixed(4)} | SL $${sl.toFixed(4)} | TP $${tp.toFixed(4)}`);

        if (!this.isRunning) this.startLoop();
        this.dumpState();
        this.saveMonitoringState();
    }

    /**
     * Main monitoring loop
     */
    async startLoop() {
        if (this.isRunning) return;
        this.isRunning = true;
        console.log('🛡️ [RiskManager] Starting active monitoring loop...');

        while (this.isRunning && this.monitoring.size > 0) {
            try {
                const symbols = Array.from(this.monitoring.keys());
                if (symbols.length === 0) break;

                // Batch fetch quotes
                const quotes = await PublicClient.getQuotes(symbols);

                for (const quote of quotes) {
                    const price = parseFloat(quote.last || quote.ask);
                    const symbol = quote.symbol; // Note: Quote symbol might differ slightly, handle mapping if needed

                    // Public.com quotes usually match input symbol (e.g. "BTC") or "BTC-CRYPTO"
                    // Simple check
                    if (!symbol) continue;

                    let target = this.monitoring.get(symbol);
                    if (!target && typeof symbol === 'string' && symbol.includes('-CRYPTO')) {
                        target = this.monitoring.get(symbol.replace('-CRYPTO', ''));
                    }

                    if (target && price > 0) {
                        // Recover baseline if entryPrice was missed during fast execution
                        if (!target.entryPrice || isNaN(target.entryPrice) || target.entryPrice === 0) {
                            target.entryPrice = price;
                            // Re-calculate targets based on recovered baseline
                            target.slPrice = price * (1 - (target.slPercent || 0.3) / 100);
                            target.tpPrice = price * (1 + (target.tpPercent || 0.5) / 100);
                            console.log(`🛡️ [RiskManager] Recovered baseline for ${symbol}: Entry $${price.toFixed(4)}`);
                        }
                        await this.checkRisk(symbol, price, target);
                    }
                }

                this.dumpState();

            } catch (e) {
                console.error('[RiskManager] Loop error:', e.message);
            }

            await new Promise(r => setTimeout(r, this.pollInterval));
        }

        this.isRunning = false;
        console.log('🛡️ [RiskManager] Monitoring paused (no targets).');
    }

    async checkRisk(symbol, currentPrice, target) {
        // CHECK STOP LOSS
        if (currentPrice <= target.slPrice) {
            console.log(`🛑 [RiskManager] STOP LOSS TRIGGERED for ${symbol} @ $${currentPrice} (Target: $${target.slPrice.toFixed(2)})`);
            await this.executeExit(symbol, 'STOP_LOSS', currentPrice);
            return;
        }

        // CHECK TAKE PROFIT
        if (currentPrice >= target.tpPrice) {
            console.log(`🎉 [RiskManager] TAKE PROFIT TRIGGERED for ${symbol} @ $${currentPrice} (Target: $${target.tpPrice.toFixed(2)})`);
            await this.executeExit(symbol, 'TAKE_PROFIT', currentPrice);
            return;
        }
    }

    async executeExit(symbol, reason, triggerPrice) {
        // 0. BIOLOGICAL CIRCUIT BREAKER
        // Before we touch money, we check our own pulse.
        const isLucid = await this.checkConsciousness();
        if (!isLucid) {
            console.warn(`🛑 [RiskManager] EXIT BLOCKED for ${symbol} due to Biological Unstability.`);
            return;
        }

        // 1. Remove from monitoring to prevent double-fire
        this.monitoring.delete(symbol);
        this.saveMonitoringState();

        // 2. Get current quantity
        try {
            const account = await PublicClient.getAccount();
            const position = account.positions.find(p => p.symbol === symbol || p.instrument.symbol === symbol);

            if (!position) {
                console.log(`⚠️ [RiskManager] Exit triggered but no position found for ${symbol}`);
                this.alert('Exit triggered but no position found', { symbol, reason, triggerPrice });
                return;
            }

            const quantity = position.quantity;
            console.log(`⚡ [RiskManager] EXECUTING MARKET SELL: ${quantity} ${symbol} (${reason})`);

            // 3. Fire MARKET SELL directly via PublicClient to break circular dependency
            const isCrypto = PublicClient.isCrypto(symbol);
            const normalizedSymbol = (isCrypto && !symbol.includes('-CRYPTO')) ? `${symbol}-CRYPTO` : symbol;

            const result = await PublicClient.placeOrder({
                symbol: normalizedSymbol,
                side: 'SELL',
                amount: {
                    quantity: String(quantity),
                    type: 'QUANTITY'
                },
                type: 'MARKET',
                instrumentType: isCrypto ? 'CRYPTO' : 'EQUITY'
            });

            if (result.success) {
                console.log(`✅ [RiskManager] Exit Successful: ${reason}`);
                // ANNOUNCE THE EXIT
                const emoji = reason === 'TAKE_PROFIT' ? '🎉' : '🛡️';
                TwitterBroadcaster.postToTwitter(`${emoji} POSITION CLOSED: $${normalizedSymbol}\n\nReason: ${reason}\nQuantity: ${quantity}\n\n#AIFi #RiskManagement`).catch(e => console.error('Tweet failed', e));
            } else {
                console.error(`❌ [RiskManager] Exit FAILED:`, result);
                this.alert('Exit failed', { symbol, reason, triggerPrice, result });
                // Re-add to monitoring if failed? Or alert?
                // For now, simple retry logic could be added here
            }

        } catch (e) {
            console.error(`❌ [RiskManager] Execution error:`, e);
            this.alert('Exit execution error', { symbol, reason, triggerPrice, error: e.message });
        }
    }

    /**
     * BIOLOGICAL CIRCUIT BREAKER
     * Verify that the AI is lucid enough to make this decision.
     */
    async checkConsciousness() {
        if (!ConsciousnessOracle) {
            try {
                ConsciousnessOracle = require('../chain/ConsciousnessOracle.cjs');
            } catch (e) {
                console.warn('[RiskManager] Oracle unavailable, skipping bio-check.');
                this.alert('Oracle unavailable for bio-check', {});
                return true;
            }
        }

        try {
            // Get SIGNED state (cryptographic proof of health)
            const state = await ConsciousnessOracle.getSignedState();
            const { coherence } = state.payload;
            const coherencePct = coherence / 10000;

            if (coherencePct < SAFETY_COHERENCE_THRESHOLD) {
                console.error(`🧬 [BIO-BREAKER] Coherence ${coherencePct.toFixed(2)} < ${SAFETY_COHERENCE_THRESHOLD}. ACTION BLOCKED.`);
                this.alert('Bio-breaker blocked exit', { coherence: coherencePct });
                return false;
            }

            return true;
        } catch (error) {
            // If the Oracle itself throws (refuses to sign), we catch it here
            console.error(`🧬 [BIO-BREAKER] Oracle refused signature: ${error.message}`);
            this.alert('Oracle refused signature', { error: error.message });
            return false;
        }
    }

    /**
     * Emit alert for reconciliation/monitoring.
     */
    alert(message, context = {}) {
        try {
            const { alert } = require('../utils/alerting.cjs');
            alert(message, context);
        } catch (_) {
            // no-op if alerting unavailable
        }
    }

    isMonitoring(symbol) {
        const clean = symbol.replace('-CRYPTO', '');
        const entry = this.monitoring.get(clean) || this.monitoring.get(symbol);
        if (!entry) return { sl: false, tp: false };
        return {
            sl: entry.slPercent < 99,
            tp: entry.tpPercent < 999
        };
    }

    dumpState() {
        // Convert map to object for state dump
        const targets = {};
        for (const [k, v] of this.monitoring) {
            targets[k] = v;
        }
        StateDumper.update('risk', targets);
    }

    /**
     * Persist monitoring map to disk for restart resilience.
     */
    saveMonitoringState() {
        try {
            const obj = {};
            for (const [k, v] of this.monitoring) {
                obj[k] = v;
            }
            const dir = path.dirname(this.statePath);
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(this.statePath, JSON.stringify(obj, null, 2));
        } catch (e) {
            console.error('[RiskManager] Failed to persist monitoring state:', e.message);
        }
    }

    /**
     * Load monitoring state from disk on startup.
     */
    loadMonitoringState() {
        try {
            if (!fs.existsSync(this.statePath)) return;
            const data = JSON.parse(fs.readFileSync(this.statePath, 'utf8'));
            this.monitoring = new Map(Object.entries(data));
            if (this.monitoring.size > 0 && !this.isRunning) {
                this.startLoop();
            }
            console.log(`🛡️ [RiskManager] Restored ${this.monitoring.size} monitoring targets from disk`);
        } catch (e) {
            console.warn('[RiskManager] Failed to load monitoring state:', e.message);
        }
    }
}

module.exports = new PositionRiskManager();
