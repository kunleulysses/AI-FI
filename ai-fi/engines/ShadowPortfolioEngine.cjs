/**
 * ShadowPortfolioEngine.cjs
 * 
 * GENIUS UPGRADE #1: Solves the "No Live Results Problem"
 * 
 * Problem: No live trading results yet - just backtests.
 * Solution: Run a SHADOW PORTFOLIO alongside real trading.
 * 
 * - Tracks every trade AI-Fi WOULD make
 * - Calculates theoretical P&L in real-time
 * - Builds verifiable track record WITHOUT risking money
 * - When ready to go live, you have PROOF it works
 */

const { EventEmitter } = require('events');
const fs = require('fs/promises');
const path = require('path');
const PublicClient = require('../services/PublicClient.cjs');
const VerifiedAssets = require('../config/verified-assets.cjs');
const opsTelemetry = require('../services/opsTelemetry.cjs');

class ShadowPortfolioEngine extends EventEmitter {
    constructor() {
        super();
        this.name = 'ShadowPortfolioEngine';

        // Shadow portfolio state
        this.portfolio = {
            startingCapital: 2000,
            currentValue: 2000,
            cash: 2000,
            positions: new Map(),
            peakValue: 2000
        };

        // Trade history for verification
        this.tradeHistory = [];

        // Performance metrics
        this.metrics = {
            totalTrades: 0,
            winningTrades: 0,
            losingTrades: 0,
            totalProfit: 0,
            maxDrawdown: 0,
            sharpeRatio: 0,
            startDate: new Date()
        };

        this.config = {
            logPath: path.join(__dirname, '../logs/shadow_portfolio.json'),
            updateIntervalMs: 60000  // Update prices every minute
        };

        this.balanceSnapshotConfig = {
            enabled: process.env.SHADOW_BALANCE_SLACK !== 'false',
            intervalMs: Number(process.env.SHADOW_BALANCE_INTERVAL_MS || 300000),
            minDelta: Number(process.env.SHADOW_BALANCE_MIN_DELTA || 0),
            lookbackHours: Number(process.env.SHADOW_BALANCE_LOOKBACK_HOURS || 24),
            saveState: process.env.SHADOW_BALANCE_SAVE_STATE !== 'false',
            historyHours: Number(process.env.SHADOW_BALANCE_HISTORY_HOURS || 48),
            dailyLookbackHours: Number(process.env.SHADOW_DAILY_PNL_LOOKBACK_HOURS || 24)
        };
        this.lastBalanceSnapshot = { at: 0, value: null };
        this.balanceSnapshots = [];

        this.feeRate = 0.0005; // 5 bps
        this.slippageRate = 0.001; // 10 bps baseline
    }

    async initialize() {
        console.log('👻 [ShadowPortfolioEngine] Initializing shadow portfolio...');
        await this.loadState();
        await this.purgatoryCheck(); // Remove ghost assets
        this.saveState(); // Force save to confirm reset immediately
        this.startPriceUpdates();
        console.log(`✅ [ShadowPortfolioEngine] Value: $${this.portfolio.currentValue.toFixed(2)} | Trades: ${this.metrics.totalTrades}`);
        return this;
    }

    /**
     * PURGATORY CHECK: Removes assets that have no price or are unverified.
     */
    async purgatoryCheck() {
        console.log('🔥 [ShadowPortfolioEngine] Running Purgatory Check...');
        const toPurge = [];

        for (const [symbol, position] of this.portfolio.positions) {
            const price = await this.getPrice(symbol);
            // If price is null and it's not a verified asset, it's a ghost
            if (price === null || price === 0) {
                toPurge.push(symbol);
            }
        }

        for (const symbol of toPurge) {
            const position = this.portfolio.positions.get(symbol);
            console.warn(`💀 [ShadowPortfolioEngine] PURGING GHOST ASSET: ${symbol}`);

            const purgeRecord = {
                id: `purge_${Date.now()}_${symbol}`,
                symbol,
                action: 'PURGE',
                amount: 0,
                price: 0,
                shares: position.shares,
                timestamp: new Date().toISOString(),
                status: 'PURGED',
                reason: 'Invalid or Unpriced Asset'
            };

            this.tradeHistory.push(purgeRecord);
            this.portfolio.positions.delete(symbol);
        }

        if (toPurge.length > 0) {
            await this.updatePortfolioValue();
            await this.saveState();
        }
    }

    /**
     * RECORD: Log a trade AI-Fi would make (without executing)
     */
    async recordShadowTrade(trade) {
        const { symbol, action, amount, price, confidence, timestamp } = trade;
        // Use bid/ask-aware fill price where possible
        const currentPrice = await this.getFillPrice(symbol, action) || price || await this.getPrice(symbol);

        if (!currentPrice || currentPrice <= 0) {
            console.warn(`🛑 [Shadow] REJECTED: No valid price for ${symbol}`);
            return { status: 'FAILED', reason: 'INVALID_PRICE' };
        }

        const tradeRecord = {
            id: `shadow_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            symbol,
            action,
            amount,
            price: currentPrice,
            confidence,
            reason: trade.reason,
            marketRegime: trade.marketRegime,
            narrativeTag: trade.narrativeTag,
            signalStrength: trade.signalStrength,
            divergenceScore: trade.divergenceScore,
            momentumScore: trade.momentumScore,
            reversionScore: trade.reversionScore,
            resonanceScore: trade.resonanceScore,
            resonanceMatches: trade.resonanceMatches,
            resonanceThreshold: trade.resonanceThreshold,
            resonanceWinRate: trade.resonanceWinRate,
            resonanceTuned: trade.resonanceTuned,
            cadenceTrades: trade.cadenceTrades,
            cadenceTarget: trade.cadenceTarget,
            cadenceAdjustment: trade.cadenceAdjustment,
            cadenceLookbackHours: trade.cadenceLookbackHours,
            exitScale: trade.exitScale,
            exitPhaseLabel: trade.exitPhaseLabel,
            exitPhasePosition: trade.exitPhasePosition,
            riskMultiplier: trade.riskMultiplier,
            reliabilityScore: trade.reliabilityScore,
            dataHealthScore: trade.dataHealthScore,
            dataHealthDegraded: trade.dataHealthDegraded,
            rhythmStrength: trade.rhythmStrength,
            rhythmPeriodSamples: trade.rhythmPeriodSamples,
            rhythmPeriodSeconds: trade.rhythmPeriodSeconds,
            rhythmFrequencyHz: trade.rhythmFrequencyHz,
            rhythmPulseBpm: trade.rhythmPulseBpm,
            rhythmCadence: trade.rhythmCadence,
            rhythmPhase: trade.rhythmPhase,
            rhythmPhasePosition: trade.rhythmPhasePosition,
            rhythmPhaseLabel: trade.rhythmPhaseLabel,
            wavePrimaryTimeframe: trade.wavePrimaryTimeframe,
            waveCoherenceScore: trade.waveCoherenceScore,
            waveCoherencePhaseLock: trade.waveCoherencePhaseLock,
            waveCoherencePhaseAlignment: trade.waveCoherencePhaseAlignment,
            waveCoherenceStrength: trade.waveCoherenceStrength,
            waveletDominantScale: trade.waveletDominantScale,
            waveletDominantEnergyRatio: trade.waveletDominantEnergyRatio,
            rhythmSampleIntervalSeconds: trade.rhythmSampleIntervalSeconds,
            rhythmSampleCount: trade.rhythmSampleCount,
            timestamp: timestamp || new Date().toISOString(),
            status: 'SHADOW',
            equity: this.portfolio.currentValue
        };

        // Update shadow portfolio
        if (action === 'BUY') {
            // FIX: Enforce Cash Limits (No Infinite Margin)
            if (this.portfolio.cash < amount) {
                console.warn(`🛑 [Shadow] INSUFFICIENT FUNDS. Cash: $${this.portfolio.cash.toFixed(2)} | Cost: $${amount.toFixed(2)}`);
                return { status: 'FAILED', reason: 'INSUFFICIENT_FUNDS' };
            }

            // v3.0 Realism: Apply dynamic slippage/fee using configured rates
            const slippageCost = amount * this.slippageRate;
            const commissionCost = amount * this.feeRate;
            const adjustedAmount = amount - (slippageCost + commissionCost);

            const shares = adjustedAmount / tradeRecord.price;
            this.portfolio.cash -= amount;

            const existing = this.portfolio.positions.get(symbol) || {
                shares: 0,
                avgPrice: 0,
                peakPrice: 0,
                clustersSold: [],
                costBasis: 0
            };
            const previousCostBasis = (existing.costBasis !== undefined)
                ? existing.costBasis
                : (existing.avgPrice || 0) * (existing.shares || 0);
            const newShares = existing.shares + shares;
            const newCostBasis = previousCostBasis + amount;

            existing.shares = newShares;
            existing.costBasis = newCostBasis;
            existing.avgPrice = newShares > 0 ? newCostBasis / newShares : 0;
            existing.peakPrice = Math.max(existing.peakPrice || 0, tradeRecord.price);
            existing.entryWave = {
                at: tradeRecord.timestamp,
                strength: tradeRecord.rhythmStrength,
                periodSamples: tradeRecord.rhythmPeriodSamples,
                periodSeconds: tradeRecord.rhythmPeriodSeconds,
                frequencyHz: tradeRecord.rhythmFrequencyHz,
                pulseBpm: tradeRecord.rhythmPulseBpm,
                cadence: tradeRecord.rhythmCadence,
                phase: tradeRecord.rhythmPhase,
                phasePosition: tradeRecord.rhythmPhasePosition,
                phaseLabel: tradeRecord.rhythmPhaseLabel,
                wavePrimaryTimeframe: tradeRecord.wavePrimaryTimeframe,
                waveCoherenceScore: tradeRecord.waveCoherenceScore,
                waveCoherencePhaseLock: tradeRecord.waveCoherencePhaseLock,
                waveletDominantScale: tradeRecord.waveletDominantScale,
                waveletDominantEnergyRatio: tradeRecord.waveletDominantEnergyRatio
            };
            this.portfolio.positions.set(symbol, existing);

            tradeRecord.shares = shares;
            tradeRecord.slippage = slippageCost;
            tradeRecord.commission = commissionCost;
            tradeRecord.grossAmount = amount;
            tradeRecord.netAmount = adjustedAmount;
            tradeRecord.cashDelta = -amount;
            tradeRecord.costBasisDelta = amount;
            tradeRecord.costBasisAfter = newCostBasis;

            this.metrics.totalSlippage = (this.metrics.totalSlippage || 0) + slippageCost;
            this.metrics.totalFees = (this.metrics.totalFees || 0) + commissionCost;

            this.tradeHistory.push(tradeRecord);
            this.metrics.totalTrades++;

            // v7.1: SPIRAL MEMORY INJECTION (Entry)
            try {
                const { detectNarrative } = require('../utils/NarrativeDetector.cjs');
                const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
                const narrative = detectNarrative(symbol);
                const memoryContent = `Shadow Trade Opened: ${symbol} BUY. Narrative: ${narrative}. Reason: ${trade.reason || 'Unknown'}`;

                if (SelfAwarenessBridge.instance) {
                    SelfAwarenessBridge.instance.storeMemorySnapshot({
                        state: { consciousnessLevel: 'HIGH' },
                        reflection: memoryContent,
                        approved: true,
                        confidence: confidence
                    });
                    console.log(`🧠 [Shadow] Spiral Memory Injected (Entry): ${narrative}`);
                }
            } catch (memError) {
                console.warn('⚠️ [Shadow] Failed to inject Entry Memory:', memError.message);
            }
        } else if (action === 'SELL') {
            const position = this.portfolio.positions.get(symbol);
            if (position && position.shares > 0) {
                const entryWave = position.entryWave || null;
                const sellShares = trade.shares || (trade.amount ? (trade.amount / tradeRecord.price) : position.shares);
                const actualSellShares = Math.min(sellShares, position.shares);

                const rawSellValue = actualSellShares * tradeRecord.price;

                const slippageCost = rawSellValue * this.slippageRate;
                const commissionCost = rawSellValue * this.feeRate;
                const netSellValue = rawSellValue - (slippageCost + commissionCost);

                const positionCostBasis = (position.costBasis !== undefined)
                    ? position.costBasis
                    : (position.avgPrice || 0) * (position.shares || 0);
                const costBasisDelta = actualSellShares * position.avgPrice;
                const profit = netSellValue - costBasisDelta;

                this.portfolio.cash += netSellValue;
                position.shares -= actualSellShares;
                position.costBasis = Math.max(0, positionCostBasis - costBasisDelta);

                if (position.shares <= 0) {
                    this.portfolio.positions.delete(symbol);
                } else {
                    position.avgPrice = position.shares > 0 ? position.costBasis / position.shares : 0;
                    this.portfolio.positions.set(symbol, position);
                }

                tradeRecord.profit = profit;
                tradeRecord.profitPercent = costBasisDelta > 0 ? (profit / costBasisDelta) * 100 : 0;
                tradeRecord.amount = netSellValue;
                tradeRecord.shares = actualSellShares;
                tradeRecord.slippage = slippageCost;
                tradeRecord.commission = commissionCost;
                tradeRecord.grossAmount = rawSellValue;
                tradeRecord.netAmount = netSellValue;
                tradeRecord.cashDelta = netSellValue;
                tradeRecord.costBasisDelta = costBasisDelta;
                tradeRecord.costBasisAfter = position.shares > 0 ? position.costBasis : 0;

                this.metrics.totalSlippage = (this.metrics.totalSlippage || 0) + slippageCost;
                this.metrics.totalFees = (this.metrics.totalFees || 0) + commissionCost;

                // Update metrics
                if (profit > 0) {
                    this.metrics.winningTrades++;
                } else {
                    this.metrics.losingTrades++;
                }
                this.metrics.totalProfit += profit;

                this.tradeHistory.push(tradeRecord);
                this.metrics.totalTrades++;

                // v7.0: SPIRAL MEMORY INJECTION
                // Store the "Trade Lesson" into the Unified Memory System
                try {
                    const { detectNarrative } = require('../utils/NarrativeDetector.cjs');
                    const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

                    // Use lightweight utility (avoids full grid initialization)
                    const narrative = detectNarrative(symbol);

                    const memoryContent = `Shadow Trade Closed: ${symbol} ${profit >= 0 ? 'WIN' : 'LOSS'} (${tradeRecord.profitPercent.toFixed(2)}%). Narrative: ${narrative}. Reason: ${tradeRecord.reason || 'Unknown'}`;

                    const memoryMeta = {
                        type: 'episodic',
                        origin: 'shadow_trader',
                        symbol: symbol,
                        outcome: profit >= 0 ? 'WIN' : 'LOSS',
                        profitPercent: tradeRecord.profitPercent,
                        narrative: narrative, // AI_BOOM, MEME_MANIA, etc.
                        confidence: confidence
                    };

                    // Access the bridge instance directly if available, or create new
                    if (SelfAwarenessBridge.instance) {
                        SelfAwarenessBridge.instance.storeMemorySnapshot({
                            state: { consciousnessLevel: 'HIGH' },
                            reflection: memoryContent,
                            approved: true,
                            confidence: confidence
                        });
                        console.log(`🧠 [Shadow] Spiral Memory Injected: ${narrative} | ${memoryMeta.outcome}`);
                    }
                } catch (memError) {
                    console.warn('⚠️ [Shadow] Failed to inject Spiral Memory:', memError.message);
                }

                try {
                    const SpiralMemoryBridge = require('../services/spiralMemoryBridge.cjs');
                    SpiralMemoryBridge
                        .storeTradeOutcome({
                            symbol: tradeRecord.symbol,
                            action: tradeRecord.action,
                            outcome: profit >= 0 ? 'WIN' : 'LOSS',
                            profit: tradeRecord.profit,
                            profitPercent: tradeRecord.profitPercent,
                            reason: tradeRecord.reason,
                            marketRegime: tradeRecord.marketRegime,
                            narrativeTag: tradeRecord.narrativeTag,
                            signalStrength: tradeRecord.signalStrength,
                            divergenceScore: tradeRecord.divergenceScore,
                            momentumScore: tradeRecord.momentumScore,
                            reversionScore: tradeRecord.reversionScore,
                            resonanceScore: tradeRecord.resonanceScore,
                            resonanceMatches: tradeRecord.resonanceMatches,
                            resonanceThreshold: tradeRecord.resonanceThreshold,
                            resonanceWinRate: tradeRecord.resonanceWinRate,
                            resonanceTuned: tradeRecord.resonanceTuned,
                            cadenceTrades: tradeRecord.cadenceTrades,
                            cadenceTarget: tradeRecord.cadenceTarget,
                            cadenceAdjustment: tradeRecord.cadenceAdjustment,
                            cadenceLookbackHours: tradeRecord.cadenceLookbackHours,
                            exitScale: tradeRecord.exitScale,
                            exitPhaseLabel: tradeRecord.exitPhaseLabel,
                            exitPhasePosition: tradeRecord.exitPhasePosition,
                            rhythmStrength: tradeRecord.rhythmStrength,
                            rhythmPeriodSamples: tradeRecord.rhythmPeriodSamples,
                            rhythmPeriodSeconds: tradeRecord.rhythmPeriodSeconds,
                            rhythmFrequencyHz: tradeRecord.rhythmFrequencyHz,
                            rhythmPulseBpm: tradeRecord.rhythmPulseBpm,
                            rhythmCadence: tradeRecord.rhythmCadence,
                            rhythmPhase: tradeRecord.rhythmPhase,
                            rhythmPhasePosition: tradeRecord.rhythmPhasePosition,
                            rhythmPhaseLabel: tradeRecord.rhythmPhaseLabel,
                            wavePrimaryTimeframe: tradeRecord.wavePrimaryTimeframe,
                            waveCoherenceScore: tradeRecord.waveCoherenceScore,
                            waveCoherencePhaseLock: tradeRecord.waveCoherencePhaseLock,
                            waveletDominantScale: tradeRecord.waveletDominantScale,
                            waveletDominantEnergyRatio: tradeRecord.waveletDominantEnergyRatio,
                            entryWave,
                            timestamp: tradeRecord.timestamp
                        })
                        .catch(() => { });
                } catch (error) {
                    console.warn('[Shadow] Spiral outcome store failed:', error?.message || error);
                }
            } else {
                return { status: 'FAILED', reason: 'NO_POSITION' };
            }
        }

        // Update portfolio value
        await this.updatePortfolioValue();

        // Log for verification
        console.log(`👻 [SHADOW] ${action} ${symbol} @ $${tradeRecord.price.toFixed(2)} | Confidence: ${(confidence * 100).toFixed(0)}%`);

        // Save state
        await this.saveState();

        // Update equity to post-trade value
        tradeRecord.equity = this.portfolio.currentValue;

        try {
            const SpiralMemoryBridge = require('../services/spiralMemoryBridge.cjs');
            SpiralMemoryBridge
                .storeTradePattern({
                    symbol: tradeRecord.symbol,
                    action: tradeRecord.action,
                    confidence: tradeRecord.confidence,
                    signalStrength: tradeRecord.signalStrength,
                    divergenceScore: tradeRecord.divergenceScore,
                    momentumScore: tradeRecord.momentumScore,
                    reversionScore: tradeRecord.reversionScore,
                    resonanceScore: tradeRecord.resonanceScore,
                    resonanceMatches: tradeRecord.resonanceMatches,
                    resonanceThreshold: tradeRecord.resonanceThreshold,
                    resonanceWinRate: tradeRecord.resonanceWinRate,
                    resonanceTuned: tradeRecord.resonanceTuned,
                    cadenceTrades: tradeRecord.cadenceTrades,
                    cadenceTarget: tradeRecord.cadenceTarget,
                    cadenceAdjustment: tradeRecord.cadenceAdjustment,
                    cadenceLookbackHours: tradeRecord.cadenceLookbackHours,
                    exitScale: tradeRecord.exitScale,
                    exitPhaseLabel: tradeRecord.exitPhaseLabel,
                    exitPhasePosition: tradeRecord.exitPhasePosition,
                    marketRegime: tradeRecord.marketRegime,
                    narrativeTag: tradeRecord.narrativeTag,
                    reason: tradeRecord.reason,
                    rhythmStrength: tradeRecord.rhythmStrength,
                    rhythmPeriodSamples: tradeRecord.rhythmPeriodSamples,
                    rhythmPeriodSeconds: tradeRecord.rhythmPeriodSeconds,
                    rhythmFrequencyHz: tradeRecord.rhythmFrequencyHz,
                    rhythmPulseBpm: tradeRecord.rhythmPulseBpm,
                    rhythmCadence: tradeRecord.rhythmCadence,
                    rhythmPhase: tradeRecord.rhythmPhase,
                    rhythmPhasePosition: tradeRecord.rhythmPhasePosition,
                    rhythmPhaseLabel: tradeRecord.rhythmPhaseLabel,
                    wavePrimaryTimeframe: tradeRecord.wavePrimaryTimeframe,
                    waveCoherenceScore: tradeRecord.waveCoherenceScore,
                    waveCoherencePhaseLock: tradeRecord.waveCoherencePhaseLock,
                    waveletDominantScale: tradeRecord.waveletDominantScale,
                    waveletDominantEnergyRatio: tradeRecord.waveletDominantEnergyRatio,
                    rhythmSampleIntervalSeconds: tradeRecord.rhythmSampleIntervalSeconds,
                    rhythmSampleCount: tradeRecord.rhythmSampleCount,
                    timestamp: tradeRecord.timestamp
                })
                .catch(() => { });
        } catch (error) {
            console.warn('[Shadow] Spiral memory store failed:', error?.message || error);
        }

        opsTelemetry
            .recordEvent('shadow_trade', {
                tenantId: 'global',
                mode: 'shadow',
                symbol: tradeRecord.symbol,
                action: tradeRecord.action,
                amount: tradeRecord.amount,
                price: tradeRecord.price,
                shares: tradeRecord.shares,
                confidence: tradeRecord.confidence,
                reason: tradeRecord.reason,
                marketRegime: tradeRecord.marketRegime,
                narrativeTag: tradeRecord.narrativeTag,
                signalStrength: tradeRecord.signalStrength,
                riskMultiplier: tradeRecord.riskMultiplier,
                reliabilityScore: tradeRecord.reliabilityScore,
                dataHealthScore: tradeRecord.dataHealthScore,
                dataHealthDegraded: tradeRecord.dataHealthDegraded,
                resonanceScore: tradeRecord.resonanceScore,
                resonanceMatches: tradeRecord.resonanceMatches,
                resonanceThreshold: tradeRecord.resonanceThreshold,
                resonanceWinRate: tradeRecord.resonanceWinRate,
                resonanceTuned: tradeRecord.resonanceTuned,
                cadenceTrades: tradeRecord.cadenceTrades,
                cadenceTarget: tradeRecord.cadenceTarget,
                cadenceAdjustment: tradeRecord.cadenceAdjustment,
                cadenceLookbackHours: tradeRecord.cadenceLookbackHours,
                exitScale: tradeRecord.exitScale,
                exitPhaseLabel: tradeRecord.exitPhaseLabel,
                exitPhasePosition: tradeRecord.exitPhasePosition,
                rhythmStrength: tradeRecord.rhythmStrength,
                rhythmPeriodSamples: tradeRecord.rhythmPeriodSamples,
                rhythmPeriodSeconds: tradeRecord.rhythmPeriodSeconds,
                rhythmFrequencyHz: tradeRecord.rhythmFrequencyHz,
                rhythmPulseBpm: tradeRecord.rhythmPulseBpm,
                rhythmCadence: tradeRecord.rhythmCadence,
                rhythmPhase: tradeRecord.rhythmPhase,
                rhythmPhasePosition: tradeRecord.rhythmPhasePosition,
                rhythmPhaseLabel: tradeRecord.rhythmPhaseLabel,
                wavePrimaryTimeframe: tradeRecord.wavePrimaryTimeframe,
                waveCoherenceScore: tradeRecord.waveCoherenceScore,
                waveCoherencePhaseLock: tradeRecord.waveCoherencePhaseLock,
                waveCoherencePhaseAlignment: tradeRecord.waveCoherencePhaseAlignment,
                waveCoherenceStrength: tradeRecord.waveCoherenceStrength,
                waveletDominantScale: tradeRecord.waveletDominantScale,
                waveletDominantEnergyRatio: tradeRecord.waveletDominantEnergyRatio,
                rhythmSampleIntervalSeconds: tradeRecord.rhythmSampleIntervalSeconds,
                rhythmSampleCount: tradeRecord.rhythmSampleCount,
                profit: tradeRecord.profit,
                profitPercent: tradeRecord.profitPercent,
                equity: tradeRecord.equity,
                timestamp: tradeRecord.timestamp,
            })
            .catch(() => { });

        return tradeRecord;
    }

    /**
     * PHANTOM SYNCHRONIZATION (The Exorcism)
     * "Absorbs" a real-world position into shadow memory so strategies can manage it.
     */
    async absorbGhost(symbol, quantity, price) {
        console.log(`👻 [ShadowPortfolio] ABSORBING GHOST: ${quantity} ${symbol} @ $${price}`);

        const existing = this.portfolio.positions.get(symbol) || { shares: 0, avgPrice: 0, peakPrice: 0, costBasis: 0 };
        const existingCostBasis = (existing.costBasis !== undefined)
            ? existing.costBasis
            : (existing.avgPrice || 0) * (existing.shares || 0);

        // Calculate weighted average price
        const totalValue = existingCostBasis + (quantity * price);
        const totalShares = existing.shares + quantity;
        const newAvgPrice = totalShares > 0 ? totalValue / totalShares : 0;

        // Update Position
        existing.shares = totalShares;
        existing.avgPrice = newAvgPrice;
        existing.costBasis = totalValue;
        existing.peakPrice = Math.max(existing.peakPrice || 0, price);
        this.portfolio.positions.set(symbol, existing);

        // Log the "Exorcism" event
        const exorcismRecord = {
            id: `exorcism_${Date.now()}`,
            symbol,
            action: 'ABSORB',
            amount: quantity * price,
            price: price,
            shares: quantity,
            timestamp: new Date().toISOString(),
            status: 'SYNCED'
        };
        this.tradeHistory.push(exorcismRecord);

        // Save state immediately
        await this.updatePortfolioValue();
        await this.saveState();

        return exorcismRecord;
    }

    /**
     * Get current price for a symbol using REAL APIs
     * Uses PublicClient for stocks, CoinGecko for crypto
     */
    async getPrice(symbol) {
        // Check cache first (avoid hammering APIs)
        const cacheKey = `price_${symbol}`;
        const cached = this.priceCache?.get(cacheKey);
        if (cached && (Date.now() - cached.timestamp) < 60000) {
            return cached.price;
        }

        // Initialize cache if needed
        if (!this.priceCache) {
            this.priceCache = new Map();
        }

        const isCrypto = VerifiedAssets.isCrypto(symbol);

        try {
            try {
                if (isCrypto) {
                    // PRIMITIVE 1: CoinGecko (Optional Layer)
                    // We use the free tier endpoints which don't technically require a key but are rate limited
                    const ids = {
                        'BTC': 'bitcoin', 'ETH': 'ethereum', 'SOL': 'solana',
                        'AVAX': 'avalanche-2', 'MATIC': 'matic-network', 'ARB': 'arbitrum',
                        'OP': 'optimism', 'LINK': 'chainlink', 'UNI': 'uniswap',
                        'AAVE': 'aave', 'DOGE': 'dogecoin', 'SHIB': 'shiba-inu',
                        'LTC': 'litecoin', 'DOT': 'polkadot', 'TRX': 'tron',
                        'BCH': 'bitcoin-cash', 'XRP': 'ripple', 'ADA': 'cardano',
                        'FIL': 'filecoin', 'APT': 'aptos'
                    };
                    const id = ids[symbol] || symbol.toLowerCase();
                    const apiKey = process.env.COINGECKO_API_KEY; // Optional

                    try {
                        // Short timeout to fallback quickly
                        const controller = new AbortController();
                        const timeoutId = setTimeout(() => controller.abort(), 1500);

                        const response = await fetch(
                            `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`,
                            {
                                headers: apiKey ? { 'x-cg-demo-api-key': apiKey } : {},
                                signal: controller.signal
                            }
                        );
                        clearTimeout(timeoutId);

                        if (response.ok) {
                            const data = await response.json();
                            const price = data[id]?.usd;
                            if (price) {
                                this.priceCache.set(cacheKey, { price, timestamp: Date.now() });
                                return price;
                            }
                        }
                    } catch (cgError) {
                        // Silent catch - we expect this on free tier / no key
                    }

                    // PRIMITIVE 2: Public.com (Robust Fallback)
                    // If CoinGecko fails/throttles, we use our institutional Public feed
                    // console.log(`[Shadow] Fallback to Public.com for ${symbol}`); -- quiet
                    const PublicClient = require('../services/PublicClient.cjs');
                    const quotes = await PublicClient.getQuotes([symbol]);

                    if (quotes && quotes.length > 0) {
                        const price = quotes[0].last || quotes[0].ask || quotes[0].bid;
                        if (price) {
                            this.priceCache.set(cacheKey, { price, timestamp: Date.now() });
                            return price;
                        }
                    }
                } else {
                } catch (e) {
                    console.warn(`[ShadowPortfolio] Price fetch failed for ${symbol}: ${e.message}`);
                }

                // Return cached price if available, otherwise fallback
                const lastPrice = this.priceCache?.get(cacheKey)?.price;
                if (lastPrice) return lastPrice;

                // Last resort fallback (should rarely hit this)
                console.warn(`[ShadowPortfolio] Using fallback price for ${symbol}`);
                return null; // Fixed: No more magical $100 propping up the portfolio
            }

    /**
     * Bid/ask-aware fill price estimation.
     * - Stocks: use Public.com bid/ask when available.
     * - Crypto: apply synthetic spread to spot price when bid/ask unavailable.
     */
    async getFillPrice(symbol, action) {
                const isCrypto = VerifiedAssets.isCrypto(symbol);
                try {
                    if (!isCrypto) {
                        const PublicClient = require('../services/PublicClient.cjs');
                        const quotes = await PublicClient.getQuotes([symbol]);
                        if (quotes && quotes[0]) {
                            const bid = parseFloat(quotes[0].bid || 0);
                            const ask = parseFloat(quotes[0].ask || 0);
                            const last = parseFloat(quotes[0].last || 0);
                            if (action === 'BUY') {
                                return ask || last || bid || null;
                            }
                            if (action === 'SELL') {
                                return bid || last || ask || null;
                            }
                            return last || bid || ask || null;
                        }
                    }
                } catch (e) {
                    console.warn(`[ShadowPortfolio] Quote fetch failed for ${symbol}: ${e.message}`);
                }

                // Fallback: synthetic spread for crypto or missing data
                const spot = await this.getPrice(symbol);
                if (!spot) return null;
                const spreadBps = 0.2 / 100; // 20 bps synthetic spread
                if (action === 'BUY') return spot * (1 + spreadBps);
                if (action === 'SELL') return spot * (1 - spreadBps);
                return spot;
            }


    /**
     * Update portfolio value with current prices and evaluate risk
     */
    async updatePortfolioValue() {
                let positionsValue = 0;

                for (const [symbol, position] of this.portfolio.positions) {
                    const currentPrice = await this.getPrice(symbol);
                    if (currentPrice) {
                        positionsValue += position.shares * currentPrice;

                        // Track peak for TSL
                        position.peakPrice = Math.max(position.peakPrice || position.avgPrice, currentPrice);
                    }
                }

                this.portfolio.currentValue = this.portfolio.cash + positionsValue;

                // Track peak for drawdown calculation
                if (this.portfolio.currentValue > this.portfolio.peakValue) {
                    this.portfolio.peakValue = this.portfolio.currentValue;
                }

                // Calculate drawdown
                const drawdown = (this.portfolio.peakValue - this.portfolio.currentValue) / this.portfolio.peakValue;
                if (drawdown > this.metrics.maxDrawdown) {
                    this.metrics.maxDrawdown = drawdown;
                }

                // AUTO-EXIT LOGIC (TSL & TP Clusters)
                // Running this inside update loop ensures we exit even if Trader script isn't active
                await this.evaluateRiskRules();

                await this.maybeRecordBalanceSnapshot();
            }

    async maybeRecordBalanceSnapshot() {
                if (!this.balanceSnapshotConfig.enabled) return;

                const now = Date.now();
                const intervalMs = Number(this.balanceSnapshotConfig.intervalMs || 0);
                if (intervalMs > 0 && (now - this.lastBalanceSnapshot.at) < intervalMs) return;

                const currentValue = Number(this.portfolio.currentValue || 0);
                const lastValue = Number.isFinite(this.lastBalanceSnapshot.value)
                    ? this.lastBalanceSnapshot.value
                    : null;
                const delta = lastValue !== null ? (currentValue - lastValue) : null;
                if (lastValue !== null && Number.isFinite(this.balanceSnapshotConfig.minDelta)) {
                    if (Math.abs(delta) < this.balanceSnapshotConfig.minDelta) {
                        this.lastBalanceSnapshot.at = now;
                        return;
                    }
                }

                const dailySummary = this.recordBalanceSnapshot(now, currentValue);
                const dailyTargetMin = Number(process.env.SHADOW_DAILY_TARGET_MIN);
                const dailyTargetMax = Number(process.env.SHADOW_DAILY_TARGET_MAX);
                const hasDailyTarget = Number.isFinite(dailyTargetMin) || Number.isFinite(dailyTargetMax);
                let dailyTargetStatus = null;
                if (Number.isFinite(dailySummary.dailyPnl) && hasDailyTarget) {
                    if (Number.isFinite(dailyTargetMin) && dailySummary.dailyPnl < dailyTargetMin) {
                        dailyTargetStatus = 'below';
                    } else if (Number.isFinite(dailyTargetMax) && dailySummary.dailyPnl > dailyTargetMax) {
                        dailyTargetStatus = 'above';
                    } else {
                        dailyTargetStatus = 'within';
                    }
                }

                let totalCost = 0;
                for (const [symbol, position] of this.portfolio.positions) {
                    const positionCostBasis = (position.costBasis !== undefined)
                        ? position.costBasis
                        : (position.shares || 0) * (position.avgPrice || 0);
                    totalCost += positionCostBasis;
                }

                const positionsValue = this.portfolio.currentValue - this.portfolio.cash;
                const unrealized = positionsValue - totalCost;
                const realized = this.metrics.totalProfit || 0;
                const totalReturn = this.portfolio.startingCapital
                    ? ((this.portfolio.currentValue - this.portfolio.startingCapital) / this.portfolio.startingCapital) * 100
                    : 0;

                const lookbackHours = Number(this.balanceSnapshotConfig.lookbackHours || 24);
                const lookbackMs = lookbackHours > 0 ? (lookbackHours * 60 * 60 * 1000) : 0;
                const cutoff = lookbackMs > 0 ? (now - lookbackMs) : null;
                const recentTrades = cutoff
                    ? this.tradeHistory.filter(trade => {
                        if (!trade || (trade.action !== 'BUY' && trade.action !== 'SELL')) return false;
                        const timestamp = Date.parse(trade.timestamp || trade.at || '');
                        return Number.isFinite(timestamp) && timestamp >= cutoff;
                    }).length
                    : null;

                const lastTrade = this.tradeHistory[this.tradeHistory.length - 1];
                const winRate = (this.metrics.winningTrades + this.metrics.losingTrades) > 0
                    ? (this.metrics.winningTrades / (this.metrics.winningTrades + this.metrics.losingTrades)) * 100
                    : 0;

                const payload = {
                    tenantId: 'global',
                    mode: 'shadow',
                    currentValue: this.portfolio.currentValue,
                    cash: this.portfolio.cash,
                    positionsCount: this.portfolio.positions.size,
                    balanceDelta: delta,
                    realizedProfit: realized,
                    unrealizedProfit: unrealized,
                    totalReturn,
                    totalTrades: this.metrics.totalTrades,
                    winRate,
                    maxDrawdown: this.metrics.maxDrawdown,
                    lastTradeAt: lastTrade?.timestamp || lastTrade?.at || null,
                    recentTrades,
                    lookbackHours,
                    dailyPnl: dailySummary.dailyPnl,
                    dailyReturn: dailySummary.dailyReturn,
                    dailyLookbackHours: dailySummary.lookbackHours,
                    dailyTargetMin: Number.isFinite(dailyTargetMin) ? dailyTargetMin : null,
                    dailyTargetMax: Number.isFinite(dailyTargetMax) ? dailyTargetMax : null,
                    dailyTargetStatus,
                    cadenceTarget: Number(process.env.SHADOW_CADENCE_TARGET_DAILY || 16)
                };

                await opsTelemetry.recordEvent('shadow_balance', payload).catch(() => { });

                if (this.balanceSnapshotConfig.saveState) {
                    await this.saveState();
                }

                this.lastBalanceSnapshot = { at: now, value: currentValue };
            }

            recordBalanceSnapshot(now, currentValue) {
                if (!Number.isFinite(now) || !Number.isFinite(currentValue)) {
                    return { dailyPnl: null, dailyReturn: null, lookbackHours: this.balanceSnapshotConfig.dailyLookbackHours };
                }

                const snapshots = Array.isArray(this.balanceSnapshots) ? this.balanceSnapshots : [];
                snapshots.push({ at: now, value: currentValue });

                const historyHours = Number(this.balanceSnapshotConfig.historyHours || 0);
                if (Number.isFinite(historyHours) && historyHours > 0) {
                    const cutoff = now - (historyHours * 60 * 60 * 1000);
                    this.balanceSnapshots = snapshots.filter((snap) => snap.at >= cutoff);
                } else {
                    this.balanceSnapshots = snapshots.slice(-5000);
                }

                const lookbackHours = Number(this.balanceSnapshotConfig.dailyLookbackHours || 24);
                if (!Number.isFinite(lookbackHours) || lookbackHours <= 0) {
                    return { dailyPnl: null, dailyReturn: null, lookbackHours: this.balanceSnapshotConfig.dailyLookbackHours };
                }

                const dailyCutoff = now - (lookbackHours * 60 * 60 * 1000);
                let dailyStart = null;
                for (const snap of this.balanceSnapshots) {
                    if (snap.at >= dailyCutoff) {
                        dailyStart = snap;
                        break;
                    }
                }

                if (!dailyStart || !Number.isFinite(dailyStart.value) || dailyStart.value <= 0) {
                    return { dailyPnl: null, dailyReturn: null, lookbackHours };
                }

                const dailyPnl = currentValue - dailyStart.value;
                const dailyReturn = (dailyPnl / dailyStart.value) * 100;
                return { dailyPnl, dailyReturn, lookbackHours };
            }

    /**
     * EVALUATE RISK RULES: Automated Institutional Exit Layer
     */
    async evaluateRiskRules() {
                const sells = [];
                const MarketIntelligenceGrid = require('./MarketIntelligenceGrid.cjs');
                const regime = MarketIntelligenceGrid.getMarketRegime() || 'CHOP_RANGING';

                // v6.0: CIRCUIT BREAKER (>10% Portfolio Drawdown)
                const portfolioDrawdown = (this.portfolio.peakValue - this.portfolio.currentValue) / this.portfolio.peakValue;
                if (portfolioDrawdown > 0.10) {
                    console.error(`🚨 [CIRCUIT BREAKER] PORTFOLIO CRASHED > 10% (Drawdown: ${(portfolioDrawdown * 100).toFixed(1)}%). LIQUIDATING ALL POSITIONS.`);
                    for (const [s, p] of this.portfolio.positions) {
                        sells.push({ symbol: s, reason: 'CIRCUIT BREAKER (Panic Exit)', fullExit: true });
                    }
                } else {
                    // Standard Risk Loop (Only if Circuit Breaker didn't trip)
                    for (const [symbol, position] of this.portfolio.positions) {
                        const currentPrice = await this.getPrice(symbol);
                        if (!currentPrice) continue;

                        const entryPrice = position.avgPrice;
                        const pnlPercent = (currentPrice - entryPrice) / entryPrice;

                        // v6.0: Adaptive Trailing Stop
                        // BULL: 8%, CHOP: 3%, CRASH: 2%
                        let stopPercent = 0.05;
                        if (regime === 'BULL_TREND') stopPercent = 0.08;
                        else if (regime === 'CHOP_RANGING') stopPercent = 0.03;
                        else if (regime === 'BEAR_CRASH') stopPercent = 0.02;

                        // Check TSL
                        const dropFromPeak = (position.peakPrice - currentPrice) / position.peakPrice;
                        if (dropFromPeak >= stopPercent) {
                            console.log(`📉 [Shadow] TSL Triggered for ${symbol} (-${(stopPercent * 100).toFixed(0)}% dynamic stop) [Regime: ${regime}]`);
                            sells.push({ symbol, reason: `Adaptive TSL (${(stopPercent * 100).toFixed(0)}% - ${regime})`, fullExit: true });
                            continue; // Full exit
                        }

                        // 2. Take Profit Clusters (v2.0 Logic)
                        position.clustersSold = position.clustersSold || [];

                        if (pnlPercent >= 0.20) {
                            console.log(`🎯 [Shadow] TP Target Final (20%) reached for ${symbol}`);
                            sells.push({ symbol, reason: 'Take Profit Cluster (20%)', fullExit: true });
                        } else if (pnlPercent >= 0.10 && !position.clustersSold.includes(10)) {
                            console.log(`🎯 [Shadow] TP Target 2 (10%) reached for ${symbol}. Scaling out 33%...`);
                            sells.push({ symbol, reason: 'Take Profit Cluster (10%)', shares: position.shares * 0.33 });
                            position.clustersSold.push(10);
                        } else if (pnlPercent >= 0.05 && !position.clustersSold.includes(5)) {
                            console.log(`🎯 [Shadow] TP Target 1 (5%) reached for ${symbol}. Scaling out 33%...`);
                            sells.push({ symbol, reason: 'Take Profit Cluster (5%)', shares: position.shares * 0.33 });
                            position.clustersSold.push(5);
                        }
                    }
                }

                for (const sell of sells) {
                    await this.recordShadowTrade({
                        symbol: sell.symbol,
                        action: 'SELL',
                        shares: sell.shares,
                        price: await this.getPrice(sell.symbol),
                        confidence: 1.0,
                        reason: sell.reason,
                        timestamp: new Date().toISOString()
                    });
                }
            }

            /**
             * Generate performance report
             */
            generateReport() {
                const daysSinceStart = (Date.now() - this.metrics.startDate.getTime()) / (1000 * 60 * 60 * 24);

                // P&L Calculations
                let totalCost = 0;
                for (const [symbol, position] of this.portfolio.positions) {
                    const positionCostBasis = (position.costBasis !== undefined)
                        ? position.costBasis
                        : position.shares * position.avgPrice;
                    totalCost += positionCostBasis;
                }

                const realizedPL = this.metrics.totalProfit;
                const unrealizedPL = (this.portfolio.currentValue - this.portfolio.cash) - totalCost;
                const totalValue = this.portfolio.currentValue;
                const totalReturn = ((totalValue - this.portfolio.startingCapital) / this.portfolio.startingCapital) * 100;

                const winRate = (this.metrics.winningTrades + this.metrics.losingTrades) > 0
                    ? (this.metrics.winningTrades / (this.metrics.winningTrades + this.metrics.losingTrades)) * 100
                    : 0;

                const avgConfidence = this.tradeHistory.length > 0
                    ? this.tradeHistory.reduce((sum, t) => sum + (t.confidence || 0.5), 0) / this.tradeHistory.length
                    : 0.5;

                const slippagePct = ((this.metrics.totalSlippage || 0) / this.portfolio.startingCapital) * 100;
                const feesPct = ((this.metrics.totalFees || 0) / this.portfolio.startingCapital) * 100;

                // ANSI Color Tokens
                const cyan = '\x1b[36m';
                const green = '\x1b[32m';
                const yellow = '\x1b[33m';
                const red = '\x1b[31m';
                const reset = '\x1b[0m';
                const bold = '\x1b[1m';

                const formatUsd = (value) => {
                    if (value === null || value === undefined || Number.isNaN(value)) return 'N/A';
                    return `$${value.toFixed(2)}`;
                };

                const lastTrade = this.tradeHistory[this.tradeHistory.length - 1];
                const lastAction = lastTrade ? `${lastTrade.action} ${lastTrade.symbol}` : 'N/A';
                const lastGross = lastTrade ? (
                    (lastTrade.grossAmount !== undefined)
                        ? lastTrade.grossAmount
                        : (lastTrade.action === 'SELL'
                            ? ((lastTrade.amount || 0) + (lastTrade.slippage || 0) + (lastTrade.commission || 0))
                            : lastTrade.amount)
                ) : null;
                const lastNet = lastTrade ? (
                    (lastTrade.netAmount !== undefined)
                        ? lastTrade.netAmount
                        : (lastTrade.action === 'SELL'
                            ? lastTrade.amount
                            : (lastTrade.amount || 0) - (lastTrade.slippage || 0) - (lastTrade.commission || 0))
                ) : null;
                const lastCostBasisDelta = lastTrade ? (
                    (lastTrade.costBasisDelta !== undefined)
                        ? lastTrade.costBasisDelta
                        : (lastTrade.action === 'BUY' ? lastGross : null)
                ) : null;
                const lastProfit = (lastTrade && typeof lastTrade.profit === 'number') ? lastTrade.profit : null;
                const lastReason = lastTrade?.reason || 'N/A';
                const lastRegime = lastTrade?.marketRegime || 'N/A';
                const lastNarrative = lastTrade?.narrativeTag || 'N/A';
                const lastRiskMultiplier = (lastTrade && typeof lastTrade.riskMultiplier === 'number')
                    ? lastTrade.riskMultiplier
                    : null;
                const lastReliability = (lastTrade && typeof lastTrade.reliabilityScore === 'number')
                    ? lastTrade.reliabilityScore
                    : null;
                const lastDataHealth = (lastTrade && typeof lastTrade.dataHealthScore === 'number')
                    ? lastTrade.dataHealthScore
                    : null;
                const lastDataHealthDegraded = (lastTrade && typeof lastTrade.dataHealthDegraded === 'boolean')
                    ? lastTrade.dataHealthDegraded
                    : null;

                const report = {
                    [`${cyan}${bold}╔══════════════════════════════════════════╗${reset}`]: '',
                    [`${cyan}${bold}║       AI-FI CAPITAL SHADOW REPORT        ║${reset}`]: '',
                    [`${cyan}${bold}╚══════════════════════════════════════════╝${reset}`]: '',
                    [` ${bold}Portfolio Identity:${reset}`]: '',
                    '   Starting Capital': `${bold}$${this.portfolio.startingCapital.toFixed(2)}${reset}`,
                    '   Current Value   ': `${bold}${totalValue >= this.portfolio.startingCapital ? green : red}$${totalValue.toFixed(2)}${reset}`,
                    '   Cash Balance    ': `$${this.portfolio.cash.toFixed(2)}`,
                    [`${cyan}────────────────────────────────────────────${reset}`]: '',
                    [` ${bold}Performance Metrics:${reset}`]: '',
                    '   Realized P&L    ': `${realizedPL >= 0 ? green : red}${realizedPL >= 0 ? '+' : ''}$${realizedPL.toFixed(2)}${reset}`,
                    '   Unrealized P&L  ': `${unrealizedPL >= 0 ? green : red}${unrealizedPL >= 0 ? '+' : ''}$${unrealizedPL.toFixed(2)}${reset}`,
                    '   Total Return    ': `${totalReturn >= 0 ? green : red}${totalReturn >= 0 ? '+' : ''}${totalReturn.toFixed(2)}%${reset}`,
                    '   Neural Confidence': `${yellow}${(avgConfidence * 100).toFixed(1)}%${reset}`,
                    [`${cyan}────────────────────────────────────────────${reset}`]: '',
                    [` ${bold}Execution Integrity:${reset}`]: '',
                    '   Total Fees      ': `${red}$${(this.metrics.totalFees || 0).toFixed(2)}${reset}`,
                    '   Total Slippage  ': `${red}$${(this.metrics.totalSlippage || 0).toFixed(2)}${reset}`,
                    '   Execution Loss  ': `${red}-${((slippagePct + feesPct).toFixed(2))}%${reset}`,
                    [` ${bold}Last Trade (Gross/Net/Cost Basis):${reset}`]: '',
                    '   Action          ': lastAction,
                    '   Gross Amount    ': formatUsd(lastGross),
                    '   Net Amount      ': formatUsd(lastNet),
                    '   Cost Basis Δ    ': formatUsd(lastCostBasisDelta),
                    '   P&L             ': lastProfit === null ? 'N/A' : `${lastProfit >= 0 ? green : red}${lastProfit >= 0 ? '+' : ''}$${lastProfit.toFixed(2)}${reset}`,
                    '   Reason          ': lastReason,
                    '   Regime          ': lastRegime,
                    '   Narrative       ': lastNarrative,
                    '   Risk Multiplier ': lastRiskMultiplier === null ? 'N/A' : lastRiskMultiplier.toFixed(2),
                    '   Reliability     ': lastReliability === null ? 'N/A' : `${lastReliability.toFixed(0)}/100`,
                    '   Data Health     ': lastDataHealth === null ? 'N/A' : `${lastDataHealth.toFixed(0)}/100`,
                    '   Data Degraded   ': lastDataHealthDegraded === null ? 'N/A' : (lastDataHealthDegraded ? 'YES' : 'NO'),
                    [`${cyan}────────────────────────────────────────────${reset}`]: '',
                    [` ${bold}Trade Statistics:${reset}`]: '',
                    '   Total Trades    ': this.metrics.totalTrades,
                    '   Winning Trades  ': `${green}${this.metrics.winningTrades}${reset}`,
                    '   Losing Trades   ': `${red}${this.metrics.losingTrades}${reset}`,
                    '   Win Rate        ': `${bold}${winRate.toFixed(1)}%${reset}`,
                    '   Max Drawdown    ': `${red}${(this.metrics.maxDrawdown * 100).toFixed(2)}%${reset}`,
                    [`${cyan}────────────────────────────────────────────${reset}`]: '',
                    '   Uptime          ': `${daysSinceStart.toFixed(1)} days`,
                    '   Projection (Ann)': `${totalReturn >= 0 ? green : red}${daysSinceStart > 0.1 ? ((totalReturn / daysSinceStart) * 365).toFixed(1) : 'TBD'}%${reset}`
                };

                return report;
            }

            /**
             * Print report to console
             */
            printReport() {
                const report = this.generateReport();
                for (const [key, value] of Object.entries(report)) {
                    if (value === '') {
                        console.log(key);
                    } else {
                        console.log(`${key}: ${value}`);
                    }
                }
                console.log('\x1b[36m' + '╚══════════════════════════════════════════╝' + '\x1b[0m\n');
            }

            /**
             * Get verifiable trade history (for investors/auditors)
             */
            getVerifiableHistory() {
                return {
                    portfolio: {
                        startingCapital: this.portfolio.startingCapital,
                        currentValue: this.portfolio.currentValue,
                        cash: this.portfolio.cash,
                        positions: Array.from(this.portfolio.positions.entries())
                    },
                    metrics: this.metrics,
                    balanceSnapshots: this.balanceSnapshots,
                    trades: this.tradeHistory,
                    generatedAt: new Date().toISOString()
                };
            }

    /**
     * Save state to disk
     */
    async saveState() {
                try {
                    const dir = path.dirname(this.config.logPath);
                    await fs.mkdir(dir, { recursive: true });
                    await fs.writeFile(
                        this.config.logPath,
                        JSON.stringify(this.getVerifiableHistory(), null, 2)
                    );
                } catch (e) {
                    console.error('❌ [ShadowPortfolioEngine] Failed to save state:', e);
                }
            }

    /**
     * Load state from disk
     */
    async loadState() {
                try {
                    const data = await fs.readFile(this.config.logPath, 'utf8');
                    const state = JSON.parse(data);

                    this.portfolio.startingCapital = state.portfolio.startingCapital;
                    this.portfolio.currentValue = state.portfolio.currentValue;
                    this.portfolio.cash = (state.portfolio.cash !== undefined) ? state.portfolio.cash : state.portfolio.currentValue;
                    this.portfolio.positions = new Map(state.portfolio.positions);
                    for (const [symbol, position] of this.portfolio.positions) {
                        if (position.costBasis === undefined) {
                            position.costBasis = (position.avgPrice || 0) * (position.shares || 0);
                        }
                        if (position.avgPrice === undefined && position.shares > 0) {
                            position.avgPrice = position.costBasis / position.shares;
                        }
                        this.portfolio.positions.set(symbol, position);
                    }
                    this.metrics = state.metrics;
                    this.tradeHistory = state.trades;
                    this.balanceSnapshots = Array.isArray(state.balanceSnapshots) ? state.balanceSnapshots : [];
                    if (this.metrics && typeof this.metrics.startDate === 'string') {
                        this.metrics.startDate = new Date(this.metrics.startDate);
                    }

                    console.log(`👻 [ShadowPortfolioEngine] Loaded ${this.tradeHistory.length} historical trades`);
                } catch (e) {
                    // First run or no saved state
                    console.log('👻 [ShadowPortfolioEngine] Starting fresh shadow portfolio');
                }
            }

            /**
             * Continuous price updates
             */
            startPriceUpdates() {
                setInterval(async () => {
                    await this.updatePortfolioValue();
                }, this.config.updateIntervalMs);
            }
        }

module.exports = new ShadowPortfolioEngine();
