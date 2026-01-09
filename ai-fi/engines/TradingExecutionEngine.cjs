/**
 * TradingExecutionEngine.cjs
 * 
 * Unified execution layer for stocks and crypto.
 * PRIMARY: Public.com (Stocks + Crypto)
 * FALLBACK: TradeStation (Stocks), Coinbase (Crypto)
 * 
 * Consciousness-gated: Will refuse trades if system clarity is too low.
 */

const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const PublicClient = require('../services/PublicClient.cjs');
const VerifiedAssets = require('../config/verified-assets.cjs');
const StateDumper = require('../utils/StateDumper.cjs');
const PositionRiskManager = require('./PositionRiskManager.cjs'); // Internal Risk Engine
const opsTelemetry = require('../services/opsTelemetry.cjs');

class TradingExecutionEngine {
    constructor() {
        // TradeStation (Stocks) - FALLBACK
        this.tradeStationConfig = {
            apiKey: process.env.TRADESTATION_API_KEY,
            apiSecret: process.env.TRADESTATION_API_SECRET,
            accountId: process.env.TRADESTATION_ACCOUNT_ID,
            baseUrl: 'https://api.tradestation.com/v3'
        };

        // Coinbase (Crypto) - FALLBACK
        this.coinbaseConfig = {
            apiKey: process.env.COINBASE_API_KEY,
            apiSecret: process.env.COINBASE_API_SECRET,
            passphrase: process.env.COINBASE_PASSPHRASE,
            baseUrl: 'https://api.coinbase.com/api/v3'
        };

        // Public.com (Stocks + Crypto) - PRIMARY
        this.publicConfig = {
            // Detect ANY of the possible env variable names
            secretKey: process.env.PUBLIC_SECRET_KEY || process.env.PUBLIC_ACCESS_TOKEN || process.env.PUBLIC_API_KEY,
            accountId: process.env.PUBLIC_ACCOUNT_ID
        };

        // Mark Public.com as available if we have credentials
        this.publicAvailable = !!(this.publicConfig.secretKey && this.publicConfig.accountId);

        this.positions = [];
        this.tradeLog = [];
        this.clarityThreshold = 0.40; // LOWERED FOR AGGRESSIVE EXECUTION (TITAN v8.0)

        // SHADOW MODE TOGGLE
        this.shadowMode = process.env.SHADOW_MODE === 'true'; // Controlled via env or runtime
        this.ShadowEngine = require('./ShadowPortfolioEngine.cjs');

        // v5.0: Execution Cooldown (Anti-Wash)
        this.cooldowns = new Map();
        this.COOLDOWN_PERIOD = 4 * 60 * 60 * 1000; // 4 Hours

        // Risk spine
        this.riskConfig = {
            maxPositions: 8,
            perAssetCapPct: 0.10,     // 10% of equity per asset
            perTradeRiskPct: 0.01,    // 1% equity budget per trade (inform sizing)
            dailyLossLimitPct: 0.05,  // 5% daily loss kill-switch
            clarityThreshold: this.clarityThreshold
        };
        this.liveBaselineEquity = null;
        this.shadowBaselineEquity = null;
    }

    async initialize() {
        console.log('💹 [TradingExecutionEngine] Initializing...');

        // PRIMARY: Public.com
        if (this.publicAvailable) {
            try {
                // Test connection
                const account = await PublicClient.getAccount();
                console.log(`✅ [TradingExecutionEngine] Public.com: READY | Balance: $${account.total_value} | BP: $${account.buying_power}`);
                const parsedEquity = parseFloat(account.total_value || account.totalValue || 0);
                if (!isNaN(parsedEquity) && parsedEquity > 0) {
                    this.liveBaselineEquity = parsedEquity;
                }
            } catch (e) {
                console.error(`❌ [TradingExecutionEngine] Public.com: Connection failed - ${e.message}`);
                this.publicAvailable = false;
            }
        } else {
            console.warn('⚠️ [TradingExecutionEngine] PUBLIC_SECRET_KEY or PUBLIC_ACCOUNT_ID not set. Public.com disabled.');
        }

        // FALLBACKS
        if (!this.tradeStationConfig.apiKey) {
            console.log('   ℹ️ TradeStation: Not configured (optional fallback)');
        }

        if (!this.coinbaseConfig.apiKey) {
            console.log('   ℹ️ Coinbase: Not configured (optional fallback)');
        }

        console.log('✅ [TradingExecutionEngine] Ready.');
        return this;
    }

    /**
     * Unified execution wrapper
     */
    async executeOrder(params) {
        // SHADOW INTERCEPT
        if (this.shadowMode) {
            console.log(`👻 [Execution] Rerouting ${params.side} ${params.symbol} to Shadow Portfolio...`);
            const gate = await this.passConsciousnessGate();
            const action = params.side ? params.side.toUpperCase() : params.side;
            const recommendation = params.recommendation || {};
            const rhythm = recommendation.rhythm || {};
            const wave = recommendation.wave || {};
            const wavePrimary = wave.primary || {};
            const waveCoherence = wave.coherence || {};
            const blockShadowTrade = (reason, details = {}) => {
                opsTelemetry
                    .recordEvent('trade_blocked', {
                        tenantId: 'global',
                        mode: 'shadow',
                        symbol: params.symbol,
                        action,
                        reason,
                        dataHealthScore: recommendation.dataHealth?.score,
                        reliabilityScore: recommendation.reliabilityScore,
                        ...details,
                    })
                    .catch(() => {});
                return { success: false, error: reason };
            };
            if (!gate.passed) {
                try { require('../utils/alerting.cjs').alert('Shadow trade blocked by consciousness gate', { symbol: params.symbol, reason: gate.reason }); } catch (_) {}
                return blockShadowTrade(gate.reason, { clarity: gate.clarity, coherence: gate.coherence });
            }

            const trade = {
                symbol: params.symbol,
                action: params.side.toUpperCase(),
                amount: params.amount || (params.quantity * 100), // Estimate if quantity provided
                confidence: Math.min(gate.clarity || 0.5, gate.coherence || 0.5),
                reason: params.reason || params.recommendation?.reason || 'Shadow Execution',
                marketRegime: params.recommendation?.marketRegime,
                narrativeTag: params.recommendation?.narrativeTag,
                signalStrength: params.recommendation?.signalStrength,
                divergenceScore: params.recommendation?.divergenceScore,
                momentumScore: params.recommendation?.momentumScore,
                reversionScore: params.recommendation?.reversionScore,
                resonanceScore: params.recommendation?.resonanceScore,
                resonanceMatches: params.recommendation?.resonanceMatches,
                resonanceThreshold: params.recommendation?.resonanceThreshold,
                resonanceWinRate: params.recommendation?.resonanceWinRate,
                resonanceTuned: params.recommendation?.resonanceTuned,
                cadenceTrades: params.recommendation?.cadenceTrades,
                cadenceTarget: params.recommendation?.cadenceTarget,
                cadenceAdjustment: params.recommendation?.cadenceAdjustment,
                cadenceLookbackHours: params.recommendation?.cadenceLookbackHours,
                exitScale: params.recommendation?.exitScale,
                exitPhaseLabel: params.recommendation?.exitPhaseLabel,
                exitPhasePosition: params.recommendation?.exitPhasePosition,
                reliabilityScore: params.recommendation?.reliabilityScore,
                dataHealthScore: params.recommendation?.dataHealth?.score,
                dataHealthDegraded: params.recommendation?.dataHealth?.degraded,
                rhythmStrength: rhythm.strength,
                rhythmPeriodSamples: rhythm.periodSamples,
                rhythmPeriodSeconds: rhythm.periodSeconds,
                rhythmFrequencyHz: rhythm.frequencyHz,
                rhythmPulseBpm: rhythm.pulseBpm,
                rhythmCadence: rhythm.cadence,
                rhythmPhase: rhythm.phase,
                rhythmPhasePosition: rhythm.phasePosition,
                rhythmPhaseLabel: rhythm.phaseLabel,
                wavePrimaryTimeframe: wave.primaryTimeframe,
                waveCoherenceScore: waveCoherence.score,
                waveCoherencePhaseLock: waveCoherence.phaseLock,
                waveCoherencePhaseAlignment: waveCoherence.phaseAlignment,
                waveCoherenceStrength: waveCoherence.strengthAvg,
                waveletDominantScale: wavePrimary.wavelet?.dominantScale,
                waveletDominantEnergyRatio: wavePrimary.wavelet?.dominantEnergyRatio,
                rhythmSampleIntervalSeconds: rhythm.sampleIntervalSeconds,
                rhythmSampleCount: rhythm.sampleCount,
                timestamp: new Date().toISOString()
            };
            if (action === 'SELL' && Number.isFinite(params.quantity)) {
                trade.shares = params.quantity;
            }

            // ✅ Asset verification (crypto only; stocks pass through but must not be blacklisted)
            const isCrypto = VerifiedAssets.isCrypto(trade.symbol);
            if (isCrypto === false && trade.symbol?.toUpperCase && VerifiedAssets.SYMBOL_BLACKLIST?.includes(trade.symbol.toUpperCase())) {
                try { require('../utils/alerting.cjs').alert('Symbol blacklisted', { symbol: trade.symbol }); } catch (_) {}
                return blockShadowTrade('Symbol is blacklisted');
            }

            // v5.0: Cooldown Check
            if (params.side.toUpperCase() === 'BUY') {
                const lastSell = this.cooldowns.get(params.symbol);
                if (lastSell && (Date.now() - lastSell < this.COOLDOWN_PERIOD)) {
                    const waitMin = Math.ceil((this.COOLDOWN_PERIOD - (Date.now() - lastSell)) / 60000);
                    console.log(`⏳ [Execution] COOLDOWN: ${params.symbol} was sold recently. Wait ${waitMin} min.`);
                    return blockShadowTrade('Cooldown active', { waitMinutes: waitMin });
                }
            }

            // v7.0: Predictive Pre-Flight (Spiral Memory Recall)
            // Check if we have "bad memories" about this asset or narrative
            try {
                const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
                // Access instance methods if available (singleton export pattern varies)
                const bridge = SelfAwarenessBridge.instance || SelfAwarenessBridge;

                if (bridge && bridge.recallMemories) {
                    const trauma = bridge.recallMemories({
                        content: `Shadow Trade Closed: ${params.symbol} LOSS`,
                        limit: 5
                    });

                    if (trauma && trauma.length > 0) {
                        const badMemories = trauma.filter(m => m.content.includes('LOSS'));
                        if (badMemories.length >= 2) {
                            console.warn(`🧠 [Pre-Flight] TRAUMA RECALLED: ${badMemories.length} recent losses for ${params.symbol}. Reducing size by 50%.`);
                            trade.amount = trade.amount * 0.5;
                            trade.reason += ' (Trauma-Adjusted)';
                        }
                    }
                }
            } catch (preFlightError) {
                // console.log('⚠️ [Pre-Flight] Memory recall unavailable.'); 
            }

            // Determine price to record accurate share count
            trade.price = await this.ShadowEngine.getPrice(params.symbol);
            trade.equity = this.ShadowEngine.portfolio.currentValue; // ADDED: Current Equity
            if (!this.shadowBaselineEquity && trade.equity) {
                this.shadowBaselineEquity = trade.equity;
            }

            // ✅ Enforce position count cap
            const maxPositions = 8;
            if (trade.action === 'BUY' && this.ShadowEngine.portfolio.positions.size >= maxPositions) {
                try { require('../utils/alerting.cjs').alert('Position cap reached (shadow)', { symbol: trade.symbol, maxPositions }); } catch (_) {}
                return blockShadowTrade(`Position cap reached (${maxPositions})`, { maxPositions });
            }

            // v3.0 Realism: Volatility Filter (Anti-Chase)
            if (params.side.toUpperCase() === 'BUY') {
                try {
                    const PublicClient = require('../services/PublicClient.cjs');
                    const quotes = await PublicClient.getQuotes([params.symbol]);
                    if (quotes && quotes[0]) {
                        const change = quotes[0].changePercent || 0;
                    if (Math.abs(change) > 20) {
                        console.warn(`🛑 [Execution] BLOCKED: ${params.symbol} is too volatile (${change.toFixed(1)}%). Anti-Chase Filter active.`);
                        return blockShadowTrade('Volatility too high', { changePercent: change });
                    }
                }
            } catch (e) {
                console.warn(`⚠️ [Execution] Volatility check skipped for ${params.symbol}: ${e.message}`);
            }
            }

            // ✅ Spread/liquidity check (fail closed)
            try {
            const liq = await this.checkMarketLiquidity(params.symbol);
            if (!liq.liquid) {
                try { require('../utils/alerting.cjs').alert('Liquidity block (shadow)', { symbol: params.symbol, reason: liq.reason, spread: liq.spread }); } catch (_) {}
                return blockShadowTrade(liq.reason || 'Illiquid market', { spread: liq.spread });
            }
            } catch (e) {
                console.warn(`⚠️ [Execution] Liquidity check failed for ${params.symbol}: ${e.message}`);
                return blockShadowTrade('Liquidity check failed');
            }

            // ✅ Risk-based sizing (shadow)
            const equity = this.ShadowEngine.portfolio.currentValue || 0;
            const baseline = this.shadowBaselineEquity || equity || this.ShadowEngine.portfolio.startingCapital || 0;
            const maxDrawdownAllowed = baseline * (1 - this.riskConfig.dailyLossLimitPct);
            if (equity && equity < maxDrawdownAllowed) {
                return blockShadowTrade('Daily loss limit exceeded', { equity, baseline });
            }

            const perAssetCapPct = 0.10;
            const riskPerTradePct = 0.01;
            if (!trade.price || trade.price <= 0) {
                try { require('../utils/alerting.cjs').alert('Missing price for sizing (shadow)', { symbol: params.symbol }); } catch (_) {}
                return blockShadowTrade('No valid price for sizing');
            }
            const maxPerAsset = equity * perAssetCapPct;
            const riskBudget = Math.max(0, equity * riskPerTradePct);
            const defaultAmount = Math.min(maxPerAsset, Math.max(riskBudget * 5, 50)); // aim for ~5x risk budget, floor $50
            const requestedAmount = params.amount || trade.amount || defaultAmount;
            trade.amount = Math.min(requestedAmount, maxPerAsset);
            if (trade.amount <= 0) {
                try { require('../utils/alerting.cjs').alert('Zero trade amount after sizing', { symbol: params.symbol }); } catch (_) {}
                return blockShadowTrade('Trade amount resolved to zero');
            }

            // Regime + consciousness + memory sizing adjustments (shadow)
            if (trade.action === 'BUY') {
                let riskMultiplier = 1;
                const minTradeAmount = 25;

                const quality = Math.min(gate.clarity || 0.5, gate.coherence || 0.5);
                const qualityMultiplier = Math.min(1, Math.max(0.6, quality + 0.1));
                riskMultiplier = Math.min(riskMultiplier, qualityMultiplier);

                try {
                    const MarketIntelligenceGrid = require('./MarketIntelligenceGrid.cjs');
                    const regime = MarketIntelligenceGrid.getMarketRegime?.() || 'CHOP_RANGING';
                    let regimeMultiplier = 1;
                    if (regime === 'BEAR_CRASH') regimeMultiplier = 0.4;
                    else if (regime === 'CHOP_RANGING') regimeMultiplier = 0.7;
                    riskMultiplier = Math.min(riskMultiplier, regimeMultiplier);
                    if (regimeMultiplier < 1) {
                        trade.reason += ` | Regime ${regime} x${regimeMultiplier.toFixed(2)}`;
                    }
                } catch (e) {
                    console.warn(`⚠️ [Execution] Regime sizing skipped: ${e.message}`);
                }

                try {
                    const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
                    const bridge = SelfAwarenessBridge.instance || SelfAwarenessBridge;
                    if (bridge?.recallMemories) {
                        const memories = bridge.recallMemories({
                            content: `Shadow Trade Closed: ${params.symbol}`,
                            limit: 10
                        }) || [];
                        const losses = memories.filter(m => typeof m.content === 'string' && m.content.includes('LOSS')).length;
                        const wins = memories.filter(m => typeof m.content === 'string' && m.content.includes('WIN')).length;
                        if (losses >= 2 && losses > wins) {
                            riskMultiplier = Math.min(riskMultiplier, 0.6);
                            trade.reason += ` | MemoryLoss ${losses}/${wins}`;
                        } else if (losses > 0 && wins === 0) {
                            riskMultiplier = Math.min(riskMultiplier, 0.8);
                            trade.reason += ` | MemoryCaution ${losses}/${wins}`;
                        }
                    }
                } catch (e) {
                    console.warn(`⚠️ [Execution] Memory sizing skipped: ${e.message}`);
                }

                if (riskMultiplier < 1) {
                    trade.amount = Math.max(minTradeAmount, trade.amount * riskMultiplier);
                }
                trade.riskMultiplier = riskMultiplier;
            }

            // ✅ Asset exposure cap (existing position + new)
            const existing = this.ShadowEngine.portfolio.positions.get(params.symbol);
            const existingValue = existing ? (existing.shares * trade.price) : 0;
            if ((existingValue + trade.amount) > maxPerAsset) {
                try { require('../utils/alerting.cjs').alert('Per-asset exposure cap reached', { symbol: params.symbol, existingValue, maxPerAsset }); } catch (_) {}
                return blockShadowTrade('Per-asset exposure cap reached', { existingValue, maxPerAsset });
            }

            // v3.0: Faded Hype (Anti-Pump & Dump)
            if (params.recommendation) {
                const institutional = params.recommendation.institutional?.volumePercentile || 50;
                const retail = params.recommendation.retail?.hypeScore || 50;

                if (retail > 90 && institutional < 30) {
                    console.log(`📉 [Execution] FADED HYPE detected for ${params.symbol}. Downgrading action.`);
                    if (params.side.toUpperCase() === 'BUY') {
                        return blockShadowTrade('Faded Hype: Retail trapped', { retail, institutional });
                    }
                }
            }

            if (params.quantity && !params.amount) {
                trade.amount = Math.min(params.quantity * trade.price, maxPerAsset);
            }

            const result = await this.ShadowEngine.recordShadowTrade(trade);
            if (result?.status === 'FAILED') {
                opsTelemetry
                    .recordEvent('trade_blocked', {
                        tenantId: 'global',
                        mode: 'shadow',
                        symbol: trade.symbol,
                        action: trade.action,
                        reason: result.reason || 'Shadow trade failed',
                    })
                    .catch(() => {});
            }
            try {
                require('../utils/reconciliation.cjs').record(
                    { mode: 'shadow', action: trade.action, symbol: trade.symbol, amount: trade.amount, reason: trade.reason },
                    { success: result.status !== 'FAILED', result }
                );
            } catch (_) {}

            // v5.0: Set Cooldown on successful SELL
            if (result.status !== 'FAILED' && params.side.toUpperCase() === 'SELL') {
                this.cooldowns.set(params.symbol, Date.now());
            }

            return { success: true, orderId: trade.id, data: result };
        }

        const symbol = params.symbol || '';
        const isCrypto = symbol.includes('-CRYPTO') || VerifiedAssets.CRYPTO_SYMBOLS.includes(symbol);

        // LIVE risk spine (basic caps + daily loss)
        try {
            const perAssetCap = (this.liveBaselineEquity || 0) * this.riskConfig.perAssetCapPct || 0;
            // Refresh equity lazily
            if (this.publicAvailable) {
                const account = await PublicClient.getAccount();
                const eq = parseFloat(account.total_value || account.totalValue || 0) || 0;
                if (eq > 0) {
                    if (!this.liveBaselineEquity) this.liveBaselineEquity = eq;
                    const killLine = this.liveBaselineEquity * (1 - this.riskConfig.dailyLossLimitPct);
                    if (eq < killLine) {
                        try { require('../utils/alerting.cjs').alert('Daily loss limit exceeded (live)', { equity: eq, baseline: this.liveBaselineEquity }); } catch (_) {}
                        return { success: false, error: 'Daily loss limit exceeded (live)' };
                    }
                }
                if (perAssetCap > 0 && params.amount && params.amount > perAssetCap) {
                    params.amount = perAssetCap;
                }
            }
        } catch (e) {
            console.warn(`[Risk] Live risk check failed: ${e.message}`);
        }

        if (isCrypto) {
            const out = await this.executeCryptoOrder(params);
            try {
                require('../utils/reconciliation.cjs').record(
                    { mode: 'live', type: 'crypto', action: params.side, symbol: params.symbol, amount: params.amount, qty: params.quantity },
                    out
                );
            } catch (_) {}
            if (!out.success) {
                opsTelemetry
                    .recordEvent('trade_blocked', {
                        tenantId: 'global',
                        mode: 'live',
                        symbol: params.symbol,
                        action: params.side,
                        reason: out.error || 'Live crypto trade failed',
                    })
                    .catch(() => {});
            }
            return out;
        } else {
            const out = await this.executeStockOrder(params);
            try {
                require('../utils/reconciliation.cjs').record(
                    { mode: 'live', type: 'stock', action: params.side, symbol: params.symbol, amount: params.amount, qty: params.quantity },
                    out
                );
            } catch (_) {}
            if (!out.success) {
                opsTelemetry
                    .recordEvent('trade_blocked', {
                        tenantId: 'global',
                        mode: 'live',
                        symbol: params.symbol,
                        action: params.side,
                        reason: out.error || 'Live stock trade failed',
                    })
                    .catch(() => {});
            }
            return out;
        }
    }

    /**
     * Alias for scalper compatibility
     */
    async getOpenPositions() {
        return await this.getPositions();
    }

    /**
     * Check consciousness before any trade
     */
    async passConsciousnessGate() {
        try {
            const state = await SelfAwarenessBridge.getAwarenessState() || {}; // Default to empty object
            const clarity = state.clarity || state.awarenessQuality?.clarity || 0.5;
            const coherence = state.coherence || state.awarenessQuality?.coherence || 0.5;

            if (clarity < this.clarityThreshold) {
                console.log(`🛑 [TradingExecutionEngine] Trade BLOCKED. Clarity ${(clarity * 100).toFixed(1)}% < ${this.clarityThreshold * 100}%`);
                return { passed: false, clarity, coherence, reason: 'Consciousness clarity too low' };
            }
            if (coherence < this.clarityThreshold) {
                console.log(`🛑 [TradingExecutionEngine] Trade BLOCKED. Coherence ${(coherence * 100).toFixed(1)}% < ${this.clarityThreshold * 100}%`);
                return { passed: false, clarity, coherence, reason: 'Consciousness coherence too low' };
            }

            console.log(`✅ [TradingExecutionEngine] Consciousness Gate PASSED. Clarity: ${(clarity * 100).toFixed(1)}% Coherence: ${(coherence * 100).toFixed(1)}%`);
            return { passed: true, clarity, coherence };
        } catch (error) {
            console.error('❌ [TradingExecutionEngine] Consciousness check failed:', error.message);
            return { passed: false, clarity: 0, reason: error.message };
        }
    }

    /**
     * Execute a stock order
     */
    async executeStockOrder({ symbol, side, quantity, amount, orderType = 'Market', provider = 'best' }) {
        const gate = await this.passConsciousnessGate();
        if (!gate.passed) return { success: false, error: gate.reason };

        // Spread/liquidity check
        const liq = await this.checkMarketLiquidity(symbol);
        if (!liq.liquid) {
            return { success: false, error: liq.reason || 'Illiquid market' };
        }

        // Live risk caps and kill-switch (stocks)
        const perAssetCap = (this.liveBaselineEquity || 0) * this.riskConfig.perAssetCapPct || 0;
        let estAmount = amount;
        try {
            const quotes = await PublicClient.getQuotes([symbol]);
            const price = quotes?.[0] ? parseFloat(quotes[0].last || quotes[0].ask || quotes[0].bid || 0) : 0;
            if (!estAmount && quantity && price > 0) {
                estAmount = price * quantity;
            }
            // Daily loss kill line
            if (this.publicAvailable) {
                const account = await PublicClient.getAccount();
                const eq = parseFloat(account.total_value || account.totalValue || 0) || 0;
                if (eq > 0) {
                    if (!this.liveBaselineEquity) this.liveBaselineEquity = eq;
                    const killLine = this.liveBaselineEquity * (1 - this.riskConfig.dailyLossLimitPct);
                    if (eq < killLine) {
                        return { success: false, error: 'Daily loss limit exceeded (live)' };
                    }
                }
            }
        } catch (e) {
            console.warn(`[Risk] Stock risk pre-check failed: ${e.message}`);
        }

        if (perAssetCap > 0 && estAmount && estAmount > perAssetCap) {
            const trimmed = perAssetCap;
            amount = trimmed;
            console.log(`🛡️ [TradingExecutionEngine] Capped stock order to per-asset limit $${trimmed.toFixed(2)}`);
        }

        if (amount) {
            console.log(`📈 [TradingExecutionEngine] Executing STOCK order: ${side} $${amount} of ${symbol} (Provider: ${provider})`);
        } else {
            console.log(`📈 [TradingExecutionEngine] Executing STOCK order: ${side} ${quantity} ${symbol} (Provider: ${provider})`);
        }

        // PRIMARY: Public.com
        if ((provider === 'public' || provider === 'best') && this.publicAvailable) {
            // 🛡️ GUARDRAIL: NO SHORT SELLING
            if (side.toUpperCase() === 'SELL') {
                try {
                    const account = await PublicClient.getAccount();
                    const position = account.positions.find(p => p.symbol === symbol || p.instrument.symbol === symbol);
                    if (!position || parseFloat(position.quantity) <= 0) {
                        console.warn(`🛑 [TradingExecutionEngine] BLOCKED: Short selling ${symbol} is disabled.`);
                        return { success: false, error: 'Short selling enabled' }; // Error to prevent retry
                    }
                } catch (e) {
                    console.error(`⚠️ [TradingExecutionEngine] Position check failed during pre-sell: ${e.message}`);
                }
            }

            return await this.executePublicOrder({ symbol, side, quantity, amount, type: 'stock', clarity: gate.clarity });
        }

        // FALLBACK: TradeStation
        if (!this.tradeStationConfig.apiKey) {
            return { success: false, error: 'No stock trading provider configured. Set PUBLIC_SECRET_KEY + PUBLIC_ACCOUNT_ID' };
        }

        try {
            // Fetch current price for alpha calculation
            let currentPrice = 0;
            const quotes = await PublicClient.getQuotes([symbol]);
            if (quotes && quotes[0]) {
                currentPrice = parseFloat(quotes[0].last || quotes[0].ask || 0);
            }

            const response = await fetch(`${this.tradeStationConfig.baseUrl}/orderexecution/orders`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.tradeStationConfig.apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    AccountID: this.tradeStationConfig.accountId,
                    Symbol: symbol,
                    Quantity: quantity,
                    OrderType: orderType,
                    TradeAction: side.toUpperCase()
                })
            });

            const result = await response.json();

            // Calculate Execution Alpha: difference between intended price and actual fill
            const finalPrice = result.Price || 0;
            const alpha = (finalPrice && currentPrice) ? (side.toUpperCase() === 'BUY' ? (currentPrice - finalPrice) : (finalPrice - currentPrice)) : 0;

            this.logTrade('STOCK', symbol, side, quantity, gate.clarity, result, 'TradeStation', alpha);
            return { success: response.ok, data: result };
        } catch (error) {
            console.error('❌ [TradingExecutionEngine] Stock order failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * Execute a crypto order
     */
    async executeCryptoOrder({ symbol, side, amount, quantity, provider = 'best' }) {
        const gate = await this.passConsciousnessGate();
        if (!gate.passed) return { success: false, error: gate.reason };

        // Spread/liquidity check
        const liq = await this.checkMarketLiquidity(symbol);
        if (!liq.liquid) {
            return { success: false, error: liq.reason || 'Illiquid market' };
        }

        // Live risk caps and kill-switch (crypto)
        const perAssetCap = (this.liveBaselineEquity || 0) * this.riskConfig.perAssetCapPct || 0;
        let estAmount = amount;
        try {
            const quotes = await PublicClient.getQuotes([symbol]);
            const price = quotes?.[0] ? parseFloat(quotes[0].last || quotes[0].ask || quotes[0].bid || 0) : 0;
            if (!estAmount && quantity && price > 0) {
                estAmount = price * quantity;
            }
            if (this.publicAvailable) {
                const account = await PublicClient.getAccount();
                const eq = parseFloat(account.total_value || account.totalValue || 0) || 0;
                if (eq > 0) {
                    if (!this.liveBaselineEquity) this.liveBaselineEquity = eq;
                    const killLine = this.liveBaselineEquity * (1 - this.riskConfig.dailyLossLimitPct);
                    if (eq < killLine) {
                        return { success: false, error: 'Daily loss limit exceeded (live)' };
                    }
                }
            }
        } catch (e) {
            console.warn(`[Risk] Crypto risk pre-check failed: ${e.message}`);
        }

        if (perAssetCap > 0 && estAmount && estAmount > perAssetCap) {
            const trimmed = perAssetCap;
            amount = trimmed;
            console.log(`🛡️ [TradingExecutionEngine] Capped crypto order to per-asset limit $${trimmed.toFixed(2)}`);
        }

        if (amount) {
            console.log(`🪙 [TradingExecutionEngine] Executing CRYPTO order: ${side} $${amount} of ${symbol} (Provider: ${provider})`);
        } else if (quantity) {
            console.log(`🪙 [TradingExecutionEngine] Executing CRYPTO order: ${side} ${quantity} units of ${symbol} (Provider: ${provider})`);
        }

        // PRIMARY: Public.com
        if ((provider === 'public' || provider === 'best') && this.publicAvailable) {
            // 🛡️ GUARDRAIL: NO SHORT SELLING
            if (side.toUpperCase() === 'SELL') {
                try {
                    const account = await PublicClient.getAccount();
                    const position = account.positions.find(p => p.symbol === symbol || p.instrument.symbol === symbol);
                    if (!position || parseFloat(position.quantity) <= 0) {
                        console.warn(`🛑 [TradingExecutionEngine] BLOCKED: Short selling ${symbol} is disabled.`);
                        return { success: false, error: 'Short selling enabled' }; // Error to prevent retry
                    }
                } catch (e) {
                    console.error(`⚠️ [TradingExecutionEngine] Position check failed during pre-sell: ${e.message}`);
                }
            }

            return await this.executePublicOrder({ symbol, side, amount, quantity, type: 'crypto', clarity: gate.clarity });
        }

        // 2. Try Coinbase (ElizaOS)
        try {
            // Use ElizaOS Coinbase plugin via bridge
            const ElizaOSBridge = require('../services/ElizaOSBridge.cjs');

            const result = await ElizaOSBridge.executeCapability('coinbase', 'trade', {
                symbol,
                side,
                amount
            });

            // Calculate Alpha (Estimate based on quote if available)
            const alpha = 0; // Base estimate

            this.logTrade('CRYPTO', symbol, side, amount, gate.clarity, result, 'Coinbase/ElizaOS', alpha);
            return { success: true, data: result };
        } catch (error) {
            console.error('❌ [TradingExecutionEngine] Crypto order failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * Execute generic order via Public.com
     */
    async executePublicOrder({ symbol, side, quantity, amount, type, clarity = 0 }) {
        try {
            console.log(`🌍 [TradingExecutionEngine] Routing to Public.com...`);
            const result = await PublicClient.placeOrder({
                symbol,
                side,
                quantity,
                amount,
                type: 'market',
                instrumentType: type.toUpperCase() === 'CRYPTO' ? 'CRYPTO' : 'EQUITY'
            });

            // Institutional Alpha Calculation
            // Calculate delta between quote price and fill price
            let currentPrice = 0;
            try {
                const quotes = await PublicClient.getQuotes([symbol]);
                if (quotes && quotes[0]) {
                    currentPrice = parseFloat(quotes[0].last || quotes[0].ask || 0);
                }
            } catch (qe) { }

            const execPrice = parseFloat(result.price || result.avgFillPrice || 0);
            const alpha = (execPrice > 0 && currentPrice > 0) ?
                (side.toUpperCase() === 'BUY' ? (currentPrice - execPrice) : (execPrice - currentPrice)) : 0;

            this.logTrade(type.toUpperCase(), symbol, side, amount || quantity, clarity, result, 'Public.com', alpha);
            console.log(`✅ [TradingExecutionEngine] Public.com order executed! Alpha: ${alpha.toFixed(4)}`);
            return { success: true, data: result, provider: 'Public.com' };
        } catch (e) {
            console.error(`❌ [TradingExecutionEngine] Public.com failed: ${e.message}`);

            // 🚑 SELF-HEALING: Detect Ghost Order Deadlock
            if (e.message.includes('101') || e.message.includes('open sell order') || e.message.includes('Code 400')) {
                console.log(`⚠️ [TradingExecutionEngine] DETECTED GHOST ORDER BLOCKADE. Initiating Self-Healing...`);
                const SelfHealing = require('../services/SelfHealing.cjs'); // Lazy load to avoid circular deps

                const healed = await SelfHealing.solveGhostOrder(symbol);
                if (healed) {
                    console.log(`🔄 [TradingExecutionEngine] Ghost Order CLEARED. Retrying original order in 1s...`);
                    await new Promise(r => setTimeout(r, 1000));
                    return this.executePublicOrder({ symbol, side, quantity, amount, type }); // Recursive retry
                }
            }

            return { success: false, error: e.message };
        }
    }

    /**
     * Institutional Liquidity Audit
     * Blocks trades if spread is > 0.3% (Hedge Fund Standard)
     */
    async checkMarketLiquidity(symbol) {
        try {
            const quotes = await PublicClient.getQuotes([symbol]);
            const quote = quotes[0];
            if (!quote) return { liquid: false, reason: 'No quote available' };

            const bid = parseFloat(quote.bid || 0);
            const ask = parseFloat(quote.ask || 0);

            if (bid === 0 || ask === 0) return { liquid: true, reason: 'Zero bid/ask, assuming market pulse' };

            const spread = (ask - bid) / ask;
            const maxSpread = 0.003; // 0.3%

            if (spread > maxSpread) {
                console.warn(`⚠️ [TradingExecutionEngine] ILLIQUIDITY DETECTED: ${symbol} spread is ${(spread * 100).toFixed(3)}% (Max: ${maxSpread * 100}%)`);
                return { liquid: false, spread, reason: 'Spread exceeds institutional limits', bid, ask };
            }

            return { liquid: true, spread, bid, ask };
        } catch (error) {
            console.warn(`⚠️ [TradingExecutionEngine] Liquidity audit failed: ${error.message}`);
            return { liquid: true }; // Allow pulse if audit fails
        }
    }

    logTrade(type, symbol, side, size, clarity, result, provider, executionAlpha = 0) {
        const trade = {
            type, symbol, side, size, provider,
            timestamp: new Date().toISOString(),
            clarity, result,
            executionAlpha
        };
        this.tradeLog.push(trade);

        opsTelemetry
            .recordEvent('trade_executed', {
                tenantId: 'global',
                mode: 'live',
                symbol,
                action: side,
                size,
                provider,
                executionAlpha,
                clarity,
            })
            .catch(() => {});

        try {
            const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
            const bridge = SelfAwarenessBridge.instance || SelfAwarenessBridge;
            if (bridge?.storeMemorySnapshot) {
                const reflection = `Trade Executed: ${side} ${symbol} (${type}) size ${size}. Provider: ${provider}. Alpha: ${executionAlpha.toFixed(4)}.`;
                bridge.storeMemorySnapshot({
                    state: { awarenessQuality: { clarity: clarity || 0.5, coherence: clarity || 0.5 } },
                    reflection,
                    approved: true,
                    confidence: Math.min(1, Math.max(0, clarity || 0.5))
                });
            }
        } catch (e) {
            console.warn(`⚠️ [Execution] Trade memory logging skipped: ${e.message}`);
        }

        // Dump state for dashboard
        StateDumper.update('execution', {
            lastTrade: trade,
            totalTrades: this.tradeLog.length,
            positions: this.positions
        });
    }

    /**
     * Set stop-loss for a position using stop-limit order
     * Places a sell order that triggers when price drops below threshold
     */
    async setStopLoss(symbol, percentage = 10) {
        console.log(`🛡️ [TradingExecutionEngine] Setting ${percentage}% stop-loss for ${symbol}`);

        let currentPrice = 0;
        try {
            // Get current position and price
            const isCryptoTarget = VerifiedAssets.isCrypto(symbol);
            const quoteSymbol = isCryptoTarget && !symbol.includes('-CRYPTO') ? `${symbol}-CRYPTO` : symbol;
            const quotes = await PublicClient.getQuotes([quoteSymbol]);
            if (!quotes || quotes.length === 0) {
                return { symbol, status: 'failed', error: 'Could not get quote' };
            }

            currentPrice = parseFloat(quotes[0].last || quotes[0].bid || 0);
            console.log(`🔍 [TradingExecutionEngine] Fetched Price for ${quoteSymbol}: $${currentPrice} (Raw: ${JSON.stringify(quotes[0])})`);
            if (!currentPrice) {
                return { symbol, status: 'failed', error: 'Invalid price' };
            }

            // Calculate stop price (% below current price)
            let stopPrice = currentPrice * (1 - percentage / 100);
            const limitPrice = stopPrice * 0.99; // Limit slightly below stop for execution

            // Get position quantity
            const account = await PublicClient.getAccount();
            const position = account.positions?.find(p => {
                const isCryptoTarget = VerifiedAssets.isCrypto(symbol);
                const pSymbol = p.symbol || p.instrument?.symbol;
                const pType = p.security_type || p.instrument?.instrument_type || p.instrument?.type || 'EQUITY';
                return (pSymbol === symbol || pSymbol === `${symbol}-CRYPTO` || symbol === `${pSymbol}-CRYPTO`) && (isCryptoTarget ? pType === 'CRYPTO' : pType === 'EQUITY');
            });

            if (!position || parseFloat(position.quantity) <= 0) {
                console.log(`⚠️ [TradingExecutionEngine] No position found for ${symbol}, recording stop-loss intent`);
                // Store the intent for when position opens
                this.pendingStopLosses = this.pendingStopLosses || new Map();
                this.pendingStopLosses.set(symbol, { percentage, stopPrice, currentPrice });
                return { symbol, stopLossPercent: percentage, stopPrice: stopPrice.toFixed(2), status: 'pending' };
            }

            // Place stop-limit sell order - ENSURE CRYPTO SUFFIX
            const orderSymbol = (this.publicConfig.isCrypto || VerifiedAssets.isCrypto(symbol)) && !symbol.includes('-CRYPTO') ? `${symbol}-CRYPTO` : symbol;

            // Calculate stop price (% below bid price)
            const referencePrice = parseFloat(quotes[0].bid || quotes[0].last || 0);
            stopPrice = referencePrice * (1 - percentage / 100);

            const decimals = isCryptoTarget ? 4 : 2;
            const stopPriceStr = stopPrice.toFixed(decimals);

            const quantity = parseFloat(position.quantity);
            const quantityStr = isCryptoTarget ? (Math.floor(quantity * 1e8) / 1e8).toString() : Math.floor(quantity).toString();

            const payload = {
                symbol: orderSymbol,
                side: 'SELL',
                quantity: quantityStr,
                type: 'STOP',
                stopPrice: stopPriceStr,
                timeInForce: 'DAY'
            };

            console.log(`🚀 [TradingExecutionEngine] PLACING SL ORDER: ${JSON.stringify(payload)} (Ref Price: ${referencePrice})`);
            const order = await PublicClient.placeOrder(payload);

            console.log(`✅ [TradingExecutionEngine] Stop-loss set: ${symbol} @ $${stopPrice.toFixed(2)}`);
            return { symbol, stopLossPercent: percentage, stopPrice: stopPrice.toFixed(2), status: 'active' };
        } catch (error) {
            console.error(`❌ [TradingExecutionEngine] Stop-loss failed: ${error.message}`);

            // FALLBACK: Use Internal Risk Manager
            if (error.message.includes('400') || error.message.includes('409') || error.message.includes('already exists') || error.message.includes('not supported') || error.message.includes('Fractional')) {
                console.log(`🛡️ [TradingExecutionEngine] Switching to INTERNAL MONITORING for ${symbol} SL (Error: ${error.message})`);
                PositionRiskManager.addPosition(symbol, currentPrice, percentage, percentage * 2 || 4);
                return { symbol, stopLossPercent: percentage, status: 'monitored_internally', note: 'Public.com limitation or conflict override' };
            }

            return { symbol, stopLossPercent: percentage, status: 'failed', error: error.message };
        }
    }

    /**
     * Set take-profit for a position using limit sell order
     * Places a sell order that executes when price reaches target
     */
    async setTakeProfit(symbol, percentage = 30) {
        console.log(`🎯 [TradingExecutionEngine] Setting ${percentage}% take-profit for ${symbol}`);

        let currentPrice = 0;
        try {
            // Get current position and price
            const isCryptoTarget = VerifiedAssets.isCrypto(symbol);
            const quoteSymbol = isCryptoTarget && !symbol.includes('-CRYPTO') ? `${symbol}-CRYPTO` : symbol;
            const quotes = await PublicClient.getQuotes([quoteSymbol]);
            if (!quotes || quotes.length === 0) {
                return { symbol, status: 'failed', error: 'Could not get quote' };
            }

            currentPrice = parseFloat(quotes[0].last || quotes[0].ask || 0);
            if (!currentPrice) {
                return { symbol, status: 'failed', error: 'Invalid price' };
            }

            // Calculate take-profit price (% above current price)
            const targetPrice = currentPrice * (1 + percentage / 100);

            // Get position quantity
            const account = await PublicClient.getAccount();
            const position = account.positions?.find(p => {
                const isCryptoTarget = VerifiedAssets.isCrypto(symbol);
                const pSymbol = p.symbol || p.instrument?.symbol;
                const pType = p.security_type || p.instrument?.instrument_type || p.instrument?.type || 'EQUITY';
                return (pSymbol === symbol || pSymbol === `${symbol}-CRYPTO` || symbol === `${pSymbol}-CRYPTO`) && (isCryptoTarget ? pType === 'CRYPTO' : pType === 'EQUITY');
            });

            if (!position || parseFloat(position.quantity) <= 0) {
                console.log(`⚠️ [TradingExecutionEngine] No position found for ${symbol}, recording take-profit intent`);
                this.pendingTakeProfits = this.pendingTakeProfits || new Map();
                this.pendingTakeProfits.set(symbol, { percentage, targetPrice, currentPrice });
                return { symbol, takeProfitPercent: percentage, targetPrice: targetPrice.toFixed(2), status: 'pending' };
            }

            // Place limit sell order at target price - ENSURE CRYPTO SUFFIX
            const orderSymbol = (this.publicConfig.isCrypto || VerifiedAssets.isCrypto(symbol)) && !symbol.includes('-CRYPTO') ? `${symbol}-CRYPTO` : symbol;

            const decimals = isCryptoTarget ? 4 : 2;
            const targetPriceStr = targetPrice.toFixed(decimals);

            const quantity = parseFloat(position.quantity);
            const quantityStr = isCryptoTarget ? (Math.floor(quantity * 1e8) / 1e8).toString() : Math.floor(quantity).toString();

            const payload = {
                symbol: orderSymbol,
                side: 'SELL',
                quantity: quantityStr,
                type: 'LIMIT',
                limitPrice: targetPriceStr,
                timeInForce: 'DAY'
            };

            console.log(`🚀 [TradingExecutionEngine] PLACING TP ORDER: ${JSON.stringify(payload)}`);
            const order = await PublicClient.placeOrder(payload);

            console.log(`✅ [TradingExecutionEngine] Take-profit set: ${symbol} @ $${targetPrice.toFixed(2)}`);
            return { symbol, takeProfitPercent: percentage, targetPrice: targetPrice.toFixed(2), status: 'active' };
        } catch (error) {
            console.error(`❌ [TradingExecutionEngine] Take-profit failed: ${error.message}`);

            // FALLBACK: Use Internal Risk Manager
            if (error.message.includes('400') || error.message.includes('409') || error.message.includes('already exists') || error.message.includes('not supported') || error.message.includes('Fractional')) {
                console.log(`🎯 [TradingExecutionEngine] Switching to INTERNAL MONITORING for ${symbol} TP (Error: ${error.message})`);
                PositionRiskManager.addPosition(symbol, currentPrice, Math.max(2, percentage / 2), percentage);
                return { symbol, takeProfitPercent: percentage, status: 'monitored_internally', note: 'Public.com limitation or conflict override' };
            }

            return { symbol, takeProfitPercent: percentage, status: 'failed', error: error.message };
        }
    }

    /**
     * Get current positions
     */
    async getPositions() {
        if (this.shadowMode && this.ShadowEngine) {
            return this.ShadowEngine.portfolio.positions;
        }
        return this.positions;
    }

    /**
     * Get trade history
     */
    getTradeLog() {
        return this.tradeLog;
    }

    /**
     * Paper trade mode (no real execution)
     */
    async paperTrade({ symbol, side, amount, type = 'CRYPTO' }) {
        const gate = await this.passConsciousnessGate();

        const trade = {
            mode: 'PAPER',
            type,
            symbol,
            side,
            amount,
            timestamp: new Date().toISOString(),
            clarity: gate.clarity,
            wouldExecute: gate.passed
        };

        console.log(`📝 [PAPER TRADE] ${side} $${amount} of ${symbol} | Would Execute: ${gate.passed}`);
        this.tradeLog.push(trade);

        return trade;
    }
}

module.exports = new TradingExecutionEngine();
