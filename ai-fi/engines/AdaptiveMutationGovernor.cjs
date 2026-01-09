/**
 * AdaptiveMutationGovernor.cjs
 * 
 * GENIUS UPGRADE #2: Solves the "Mutation Speed Problem"
 * 
 * Problem: 10-second mutation might be genius OR noise.
 * Solution: ADAPTIVE mutation rate based on market regime.
 * 
 * - Volatile market? Mutate faster (adapt quickly)
 * - Stable market? Mutate slower (preserve winning params)
 * - Drawdown? FREEZE mutations (don't make bad situation worse)
 */

const { EventEmitter } = require('events');

class AdaptiveMutationGovernor extends EventEmitter {
    constructor() {
        super();
        this.name = 'AdaptiveMutationGovernor';

        this.state = {
            currentRegime: 'NORMAL',    // CALM, NORMAL, VOLATILE, CRISIS
            mutationRate: 10000,         // Current mutation interval (ms)
            frozen: false,
            lastRegimeChange: null
        };

        this.config = {
            // Mutation rates by regime
            regimes: {
                CALM: {
                    mutationIntervalMs: 60000,  // 60 seconds - preserve winners
                    mutationMagnitude: 0.05     // Small changes only
                },
                NORMAL: {
                    mutationIntervalMs: 10000,  // 10 seconds - default
                    mutationMagnitude: 0.10     // Standard changes
                },
                VOLATILE: {
                    mutationIntervalMs: 5000,   // 5 seconds - adapt fast
                    mutationMagnitude: 0.15     // Bigger changes
                },
                CRISIS: {
                    mutationIntervalMs: Infinity, // FROZEN - no changes
                    mutationMagnitude: 0          // Zero changes
                }
            },

            // Thresholds for regime detection
            volatilityThresholds: {
                calm: 0.5,      // VIX-equivalent < 15
                normal: 1.0,    // VIX-equivalent 15-25
                volatile: 2.0   // VIX-equivalent > 25
            },

            drawdownFreezeThreshold: -0.10  // Freeze if down 10%
        };

        this.metrics = {
            volatility: 0.5,
            drawdown: 0,
            winStreak: 0,
            lossStreak: 0
        };
    }

    async initialize() {
        console.log('🎛️ [AdaptiveMutationGovernor] Initializing adaptive mutation...');
        this.startRegimeDetection();
        console.log('✅ [AdaptiveMutationGovernor] Regime: NORMAL | Mutation: 10s');
        return this;
    }

    /**
     * Update metrics from market data
     */
    updateMetrics(marketData) {
        // Calculate rolling volatility
        if (marketData.priceChange) {
            this.metrics.volatility = Math.abs(marketData.priceChange) / 100;
        }

        // Track drawdown
        if (marketData.portfolioValue && marketData.peakValue) {
            this.metrics.drawdown = (marketData.portfolioValue - marketData.peakValue) / marketData.peakValue;
        }

        // Detect regime change
        this.detectRegime();
    }

    /**
     * Record trade outcome
     */
    recordTradeOutcome(profit) {
        if (profit > 0) {
            this.metrics.winStreak++;
            this.metrics.lossStreak = 0;
        } else {
            this.metrics.lossStreak++;
            this.metrics.winStreak = 0;
        }

        // If on a losing streak, consider freezing
        if (this.metrics.lossStreak >= 3) {
            console.log('⚠️ [AdaptiveMutationGovernor] 3 losses in a row - considering freeze');
        }

        this.detectRegime();
    }

    /**
     * CORE: Detect current market regime and adjust mutation
     */
    detectRegime() {
        let newRegime = 'NORMAL';

        // Check for crisis (drawdown)
        if (this.metrics.drawdown < this.config.drawdownFreezeThreshold) {
            newRegime = 'CRISIS';
            this.state.frozen = true;
        }
        // Check volatility
        else if (this.metrics.volatility < this.config.volatilityThresholds.calm) {
            newRegime = 'CALM';
            this.state.frozen = false;
        }
        else if (this.metrics.volatility > this.config.volatilityThresholds.volatile) {
            newRegime = 'VOLATILE';
            this.state.frozen = false;
        }
        else {
            newRegime = 'NORMAL';
            this.state.frozen = false;
        }

        // Apply regime change
        if (newRegime !== this.state.currentRegime) {
            const oldRegime = this.state.currentRegime;
            this.state.currentRegime = newRegime;
            this.state.mutationRate = this.config.regimes[newRegime].mutationIntervalMs;
            this.state.lastRegimeChange = new Date();

            console.log(`🎛️ [AdaptiveMutationGovernor] REGIME CHANGE: ${oldRegime} → ${newRegime}`);
            console.log(`   Mutation rate: ${this.state.mutationRate === Infinity ? 'FROZEN' : this.state.mutationRate + 'ms'}`);

            this.emit('regime_change', {
                from: oldRegime,
                to: newRegime,
                mutationRate: this.state.mutationRate
            });
        }
    }

    /**
     * Should we mutate right now?
     */
    shouldMutate() {
        if (this.state.frozen) {
            return { mutate: false, reason: 'FROZEN - crisis mode' };
        }

        return {
            mutate: true,
            magnitude: this.config.regimes[this.state.currentRegime].mutationMagnitude,
            regime: this.state.currentRegime
        };
    }

    /**
     * Get current mutation parameters
     */
    getMutationParams() {
        const regime = this.config.regimes[this.state.currentRegime];
        return {
            intervalMs: regime.mutationIntervalMs,
            magnitude: regime.mutationMagnitude,
            regime: this.state.currentRegime,
            frozen: this.state.frozen,
            metrics: this.metrics
        };
    }

    /**
     * Continuous regime detection
     */
    startRegimeDetection() {
        setInterval(() => {
            // Simulate volatility changes for demo
            // In production, this would come from real market data
            this.detectRegime();
        }, 5000);
    }

    /**
     * Force a regime (for testing or manual override)
     */
    forceRegime(regime) {
        if (this.config.regimes[regime]) {
            this.state.currentRegime = regime;
            this.state.mutationRate = this.config.regimes[regime].mutationIntervalMs;
            this.state.frozen = regime === 'CRISIS';
            console.log(`🎛️ [AdaptiveMutationGovernor] FORCED to ${regime}`);
        }
    }
}

module.exports = new AdaptiveMutationGovernor();
