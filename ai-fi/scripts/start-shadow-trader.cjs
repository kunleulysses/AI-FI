
const MarketIntelligenceGrid = require('../engines/MarketIntelligenceGrid.cjs');
const TradingExecutionEngine = require('../engines/TradingExecutionEngine.cjs');
const ShadowPortfolioEngine = require('../engines/ShadowPortfolioEngine.cjs');
const SpiralMemoryBridge = require('../services/spiralMemoryBridge.cjs');
const opsTelemetry = require('../services/opsTelemetry.cjs');
const fs = require('fs');
const path = require('path');

// Load env
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

console.log('👻 [Shadow Trader] Initializing...');

const QUALITY_CONFIG = {
    enabled: process.env.SHADOW_QUALITY_GATE !== 'false',
    minSignalStrength: Number(process.env.SHADOW_MIN_SIGNAL_STRENGTH || 60),
    minDivergence: Number(process.env.SHADOW_MIN_DIVERGENCE || 6),
    minMomentumScore: Number(process.env.SHADOW_MIN_MOMENTUM_SCORE || 50),
    minReversionScore: Number(process.env.SHADOW_MIN_REVERSION_SCORE || 55),
    minConfidence: String(process.env.SHADOW_MIN_CONFIDENCE || 'MEDIUM').toUpperCase(),
    minRhythmStrength: Number(process.env.SHADOW_MIN_RHYTHM_STRENGTH || 0.3),
    minRhythmSamples: Number(process.env.SHADOW_MIN_RHYTHM_SAMPLES || 24)
};

const RESONANCE_CONFIG = {
    enabled: process.env.SHADOW_RESONANCE_GATE !== 'false',
    minWaveCoherence: Number(process.env.SHADOW_MIN_WAVE_COHERENCE || 0.3),
    minResonanceScore: Number(process.env.SHADOW_MIN_RESONANCE_SCORE || 0.55),
    minResonanceSamples: Number(process.env.SHADOW_MIN_RESONANCE_SAMPLES || 2),
    maxLookback: Number(process.env.SHADOW_RESONANCE_LOOKBACK || 12),
    autoTune: process.env.SHADOW_RESONANCE_AUTO_TUNE !== 'false',
    targetWinRate: Number(process.env.SHADOW_RESONANCE_TARGET_WIN_RATE || 0.52),
    winRateLookback: Number(process.env.SHADOW_RESONANCE_WINRATE_LOOKBACK || 30),
    minResonanceFloor: Number(process.env.SHADOW_RESONANCE_SCORE_FLOOR || 0.4),
    maxResonanceCeiling: Number(process.env.SHADOW_RESONANCE_SCORE_CEILING || 0.8),
    adjustmentScale: Number(process.env.SHADOW_RESONANCE_SCORE_ADJUSTMENT || 0.25),
    minTuneTrades: Number(process.env.SHADOW_RESONANCE_MIN_TRADES || 10),
    winHalfLifeDays: Number(process.env.SHADOW_RESONANCE_WIN_HALF_LIFE_DAYS || 30),
    lossHalfLifeDays: Number(process.env.SHADOW_RESONANCE_LOSS_HALF_LIFE_DAYS || 10),
    lossPenalty: Number(process.env.SHADOW_RESONANCE_LOSS_PENALTY || 0.5)
};

const PHASE_CONFIG = {
    enabled: process.env.SHADOW_PHASE_GATE !== 'false',
    minSamples: Number(process.env.SHADOW_PHASE_MIN_SAMPLES || 32),
    buyPhases: String(process.env.SHADOW_PHASE_BUY || 'trough,rising'),
    sellPhases: String(process.env.SHADOW_PHASE_SELL || 'crest,falling'),
    emergencyBuyStrength: Number(process.env.SHADOW_PHASE_EMERGENCY_BUY_STRENGTH || 85),
    emergencySellStrength: Number(process.env.SHADOW_PHASE_EMERGENCY_STRENGTH || 90)
};

const PHASE_EXIT_CONFIG = {
    enabled: process.env.SHADOW_PHASE_EXIT_SCALING !== 'false',
    minScale: Number(process.env.SHADOW_PHASE_EXIT_MIN_SCALE || 0.4),
    maxScale: Number(process.env.SHADOW_PHASE_EXIT_MAX_SCALE || 1),
    crestMin: Number(process.env.SHADOW_PHASE_EXIT_CREST_MIN || 0.75),
    crestMax: Number(process.env.SHADOW_PHASE_EXIT_CREST_MAX || 1),
    fallingMin: Number(process.env.SHADOW_PHASE_EXIT_FALLING_MIN || 0.85),
    fallingMax: Number(process.env.SHADOW_PHASE_EXIT_FALLING_MAX || 1),
    risingMin: Number(process.env.SHADOW_PHASE_EXIT_RISING_MIN || 0.5),
    risingMax: Number(process.env.SHADOW_PHASE_EXIT_RISING_MAX || 0.7),
    troughMin: Number(process.env.SHADOW_PHASE_EXIT_TROUGH_MIN || 0.4),
    troughMax: Number(process.env.SHADOW_PHASE_EXIT_TROUGH_MAX || 0.6)
};

const BIO_CONFIG = {
    enabled: process.env.SHADOW_BIO_RISK !== 'false',
    minMultiplier: Number(process.env.SHADOW_BIO_MIN_MULTIPLIER || 0.6),
    maxMultiplier: Number(process.env.SHADOW_BIO_MAX_MULTIPLIER || 1.4),
    highVolatility: Number(process.env.SHADOW_BIO_VOL_HIGH || 15),
    mediumVolatility: Number(process.env.SHADOW_BIO_VOL_MEDIUM || 8)
};

const CADENCE_CONFIG = {
    enabled: process.env.SHADOW_CADENCE_GOVERNOR !== 'false',
    targetDaily: Number(process.env.SHADOW_CADENCE_TARGET_DAILY || 16),
    tolerance: Number(process.env.SHADOW_CADENCE_TOLERANCE || 2),
    lookbackHours: Number(process.env.SHADOW_CADENCE_LOOKBACK_HOURS || 24),
    adjustmentScale: Number(process.env.SHADOW_CADENCE_ADJUSTMENT || 0.35),
    minSignalStrength: Number(process.env.SHADOW_CADENCE_MIN_SIGNAL_STRENGTH || 45),
    maxSignalStrength: Number(process.env.SHADOW_CADENCE_MAX_SIGNAL_STRENGTH || 70),
    minResonanceScore: Number(process.env.SHADOW_CADENCE_MIN_RESONANCE_SCORE || 0.45),
    maxResonanceScore: Number(process.env.SHADOW_CADENCE_MAX_RESONANCE_SCORE || 0.75),
    minWaveCoherence: Number(process.env.SHADOW_CADENCE_MIN_WAVE_COHERENCE || 0.22),
    maxWaveCoherence: Number(process.env.SHADOW_CADENCE_MAX_WAVE_COHERENCE || 0.4),
    cacheMs: Number(process.env.SHADOW_CADENCE_CACHE_MS || 60000)
};

const CONFIDENCE_RANK = { LOW: 0, MEDIUM: 1, HIGH: 2 };
const CADENCE_MULTIPLIER = {
    deep: 1.25,
    slow: 1.15,
    steady: 1.0,
    fast: 0.85,
    rapid: 0.7
};

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function lerp(min, max, t) {
    return min + (max - min) * clamp(t, 0, 1);
}

let cadenceCache = { at: 0, stats: null };

function parsePhaseList(value) {
    return new Set(
        String(value || '')
            .split(',')
            .map(entry => entry.trim().toLowerCase())
            .filter(Boolean)
    );
}

function resolveRhythm(signal) {
    return signal?.rhythm || signal?.wave?.primary?.rhythm || null;
}

function resolvePositionInfo(positions, symbol) {
    if (!positions || !symbol) return null;
    if (positions instanceof Map) {
        const position = positions.get(symbol);
        if (!position) return null;
        return {
            position,
            quantity: Number(position.shares ?? position.quantity ?? position.qty ?? position.amount)
        };
    }
    if (Array.isArray(positions)) {
        const match = positions.find(entry => {
            if (Array.isArray(entry)) return entry[0] === symbol;
            return entry?.symbol === symbol || entry?.instrument?.symbol === symbol;
        });
        if (!match) return null;
        const position = Array.isArray(match) ? match[1] : match;
        return {
            position,
            quantity: Number(position?.shares ?? position?.quantity ?? position?.qty ?? position?.amount)
        };
    }
    if (typeof positions === 'object') {
        const position = positions[symbol];
        if (!position) return null;
        return {
            position,
            quantity: Number(position?.shares ?? position?.quantity ?? position?.qty ?? position?.amount)
        };
    }
    return null;
}

function ratioSimilarity(current, past, tolerance = 0.35) {
    if (!Number.isFinite(current) || !Number.isFinite(past)) return null;
    if (current <= 0 || past <= 0) return null;
    const delta = Math.abs(current - past) / Math.max(current, past);
    return clamp(1 - (delta / tolerance), 0, 1);
}

function phaseSimilarity(current, past) {
    if (!Number.isFinite(current) || !Number.isFinite(past)) return null;
    let diff = Math.abs(current - past);
    diff = Math.min(diff, 1 - diff);
    return clamp(1 - (diff / 0.25), 0, 1);
}

function buildResonanceSignature(signal) {
    const rhythm = signal.rhythm || {};
    const wave = signal.wave || {};
    const wavePrimary = wave.primary || {};
    const waveCoherence = signal.waveCoherence || wave.coherence || {};
    return {
        strength: rhythm.strength,
        periodSamples: rhythm.periodSamples,
        periodSeconds: rhythm.periodSeconds,
        frequencyHz: rhythm.frequencyHz,
        cadence: rhythm.cadence,
        phasePosition: rhythm.phasePosition,
        waveCoherenceScore: waveCoherence.score,
        waveletDominantEnergyRatio: wavePrimary.wavelet?.dominantEnergyRatio
    };
}

function buildPastSignature(pastContent = {}) {
    const rhythm = pastContent.entryRhythm || pastContent.rhythm || {};
    return {
        strength: rhythm.strength,
        periodSamples: rhythm.periodSamples,
        periodSeconds: rhythm.periodSeconds,
        frequencyHz: rhythm.frequencyHz,
        cadence: rhythm.cadence,
        phasePosition: rhythm.phasePosition,
        waveCoherenceScore: pastContent.waveCoherenceScore,
        waveletDominantEnergyRatio: pastContent.waveletDominantEnergyRatio
    };
}

function computeResonanceScore(current, past) {
    if (!current || !past) return null;
    const components = [];
    const addComponent = (value, weight) => {
        if (!Number.isFinite(value)) return;
        components.push({ value, weight });
    };

    const freqSimilarity = ratioSimilarity(current.frequencyHz, past.frequencyHz, 0.35);
    if (freqSimilarity !== null) {
        addComponent(freqSimilarity, 0.35);
    } else {
        addComponent(ratioSimilarity(current.periodSamples, past.periodSamples, 0.35), 0.3);
    }

    addComponent(phaseSimilarity(current.phasePosition, past.phasePosition), 0.2);

    if (current.cadence && past.cadence) {
        addComponent(current.cadence === past.cadence ? 1 : 0, 0.15);
    }

    addComponent(ratioSimilarity(current.strength, past.strength, 0.5), 0.15);
    addComponent(ratioSimilarity(current.waveCoherenceScore, past.waveCoherenceScore, 0.4), 0.1);
    addComponent(ratioSimilarity(current.waveletDominantEnergyRatio, past.waveletDominantEnergyRatio, 0.5), 0.05);

    const totalWeight = components.reduce((sum, entry) => sum + entry.weight, 0);
    if (!totalWeight) return null;
    const weighted = components.reduce((sum, entry) => sum + (entry.value * entry.weight), 0);
    return clamp(weighted / totalWeight, 0, 1);
}

function parseOutcomeType(content = {}) {
    const outcome = String(content.outcome || '').toUpperCase();
    if (outcome) {
        if (['WIN', 'PROFIT', 'SUCCESS', 'TAKE_PROFIT'].includes(outcome)) return 'win';
        if (['LOSS', 'FAIL', 'FAILED', 'STOP', 'STOPPED', 'STOPLOSS', 'LIQUIDATED'].includes(outcome)) return 'loss';
    }
    if (Number.isFinite(content.profit)) {
        if (content.profit > 0) return 'win';
        if (content.profit < 0) return 'loss';
    }
    if (Number.isFinite(content.profitPercent)) {
        if (content.profitPercent > 0) return 'win';
        if (content.profitPercent < 0) return 'loss';
    }
    return null;
}

function parseTimestamp(value) {
    if (!value) return null;
    const timestamp = Date.parse(value);
    return Number.isNaN(timestamp) ? null : timestamp;
}

function resolveTimestamp(content = {}) {
    return parseTimestamp(content.timestamp || content.at || content.entryAt);
}

function computeDecayWeight(timestampMs, halfLifeDays) {
    if (!Number.isFinite(halfLifeDays) || halfLifeDays <= 0) return 1;
    if (!Number.isFinite(timestampMs)) return 1;
    const ageMs = Date.now() - timestampMs;
    if (!Number.isFinite(ageMs) || ageMs <= 0) return 1;
    const ageDays = ageMs / (1000 * 60 * 60 * 24);
    return Math.pow(0.5, ageDays / halfLifeDays);
}

function weightedAverage(entries = []) {
    let totalWeight = 0;
    let totalScore = 0;
    for (const entry of entries) {
        const weight = Number.isFinite(entry.weight) ? entry.weight : 1;
        if (!Number.isFinite(entry.score) || weight <= 0) continue;
        totalWeight += weight;
        totalScore += entry.score * weight;
    }
    if (!totalWeight) return null;
    return clamp(totalScore / totalWeight, 0, 1);
}

function applyCadenceAdjustment(baseValue, adjustment, minValue, maxValue) {
    if (!Number.isFinite(baseValue)) return baseValue;
    const adjusted = baseValue * (1 - adjustment);
    const minClamp = Number.isFinite(minValue) ? minValue : baseValue;
    const maxClamp = Number.isFinite(maxValue) ? maxValue : baseValue;
    return clamp(adjusted, Math.min(minClamp, maxClamp), Math.max(minClamp, maxClamp));
}

function resolveCadenceStats() {
    if (!CADENCE_CONFIG.enabled) return null;
    const now = Date.now();
    if (cadenceCache.stats && (now - cadenceCache.at) < CADENCE_CONFIG.cacheMs) {
        return cadenceCache.stats;
    }

    const history = Array.isArray(ShadowPortfolioEngine.tradeHistory)
        ? ShadowPortfolioEngine.tradeHistory
        : [];
    const lookbackMs = Number.isFinite(CADENCE_CONFIG.lookbackHours)
        ? CADENCE_CONFIG.lookbackHours * 60 * 60 * 1000
        : 0;
    if (!lookbackMs) return null;

    const cutoff = now - lookbackMs;
    const recentTrades = history.filter(entry => {
        if (!entry || entry.status !== 'SHADOW') return false;
        const action = String(entry.action || '').toUpperCase();
        if (action !== 'BUY') return false;
        const timestamp = parseTimestamp(entry.timestamp);
        return Number.isFinite(timestamp) && timestamp >= cutoff;
    });

    const target = CADENCE_CONFIG.targetDaily;
    if (!Number.isFinite(target) || target <= 0) return null;

    const count = recentTrades.length;
    const delta = target - count;
    const tolerance = Number.isFinite(CADENCE_CONFIG.tolerance) ? CADENCE_CONFIG.tolerance : 0;
    let adjustment = 0;
    if (Math.abs(delta) > tolerance) {
        const ratio = clamp(delta / target, -1, 1);
        adjustment = ratio * CADENCE_CONFIG.adjustmentScale;
    }

    const stats = {
        count,
        target,
        tolerance,
        delta,
        adjustment,
        lookbackHours: CADENCE_CONFIG.lookbackHours
    };

    cadenceCache = { at: now, stats };
    return stats;
}

function normalizeRate(value, fallback = null) {
    if (!Number.isFinite(value)) return fallback;
    if (value > 1) return value / 100;
    if (value < 0) return 0;
    return value;
}

function resolveResonanceTuning() {
    const baseThreshold = RESONANCE_CONFIG.minResonanceScore;
    if (!RESONANCE_CONFIG.autoTune) {
        return { threshold: baseThreshold, baseThreshold, tuned: false };
    }

    const history = Array.isArray(ShadowPortfolioEngine.tradeHistory)
        ? ShadowPortfolioEngine.tradeHistory
        : [];
    const realized = history.filter(entry => Number.isFinite(entry?.profit));
    const recent = RESONANCE_CONFIG.winRateLookback > 0
        ? realized.slice(-RESONANCE_CONFIG.winRateLookback)
        : realized;

    const wins = recent.filter(entry => entry.profit > 0).length;
    const losses = recent.filter(entry => entry.profit < 0).length;
    const total = wins + losses;
    const winRate = total > 0 ? wins / total : null;

    if (total < RESONANCE_CONFIG.minTuneTrades) {
        return { threshold: baseThreshold, baseThreshold, winRate, wins, losses, total, tuned: false };
    }

    const targetWinRate = normalizeRate(RESONANCE_CONFIG.targetWinRate, 0.55);
    const delta = Number.isFinite(winRate) && Number.isFinite(targetWinRate)
        ? targetWinRate - winRate
        : 0;
    const adjustmentScale = Number.isFinite(RESONANCE_CONFIG.adjustmentScale)
        ? RESONANCE_CONFIG.adjustmentScale
        : 0.35;
    const adjusted = baseThreshold + (delta * adjustmentScale);
    const floor = Number.isFinite(RESONANCE_CONFIG.minResonanceFloor) ? RESONANCE_CONFIG.minResonanceFloor : 0;
    const ceiling = Number.isFinite(RESONANCE_CONFIG.maxResonanceCeiling) ? RESONANCE_CONFIG.maxResonanceCeiling : 1;
    const min = Math.min(floor, ceiling);
    const max = Math.max(floor, ceiling);
    const threshold = clamp(adjusted, min, max);

    return {
        threshold,
        baseThreshold,
        winRate,
        wins,
        losses,
        total,
        tuned: true
    };
}

function recordGate(signal, reason) {
    opsTelemetry
        .recordEvent('signal_gated', {
            tenantId: 'global',
            symbol: signal.symbol,
            preGateAction: signal.recommendation?.action,
            preGateStrength: signal.signalStrength,
            marketRegime: signal.marketRegime,
            reliabilityScore: signal.reliabilityScore,
            dataHealthScore: signal.dataHealth?.score,
            resonanceScore: signal.resonanceScore,
            resonanceThreshold: signal.resonanceThreshold,
            resonanceWinRate: signal.resonanceWinRate,
            resonanceTuned: signal.resonanceTuned,
            cadenceTrades: signal.cadenceTrades,
            cadenceTarget: signal.cadenceTarget,
            cadenceAdjustment: signal.cadenceAdjustment,
            cadenceLookbackHours: signal.cadenceLookbackHours,
            reasons: [reason]
        })
        .catch(() => {});
}

function passesQualityGate(signal, action) {
    if (!QUALITY_CONFIG.enabled) return { ok: true };

    const cadenceStats = action === 'BUY' ? resolveCadenceStats() : null;
    const minSignalStrength = cadenceStats
        ? applyCadenceAdjustment(
            QUALITY_CONFIG.minSignalStrength,
            cadenceStats.adjustment,
            CADENCE_CONFIG.minSignalStrength,
            CADENCE_CONFIG.maxSignalStrength
        )
        : QUALITY_CONFIG.minSignalStrength;
    const strength = Number(signal.signalStrength || 0);
    const divergence = Math.abs(Number(signal.divergenceScore || 0));
    const momentum = Number(signal.momentumScore || 0);
    const reversion = Number(signal.reversionScore || 0);
    const confidence = String(signal.recommendation?.confidence || 'LOW').toUpperCase();
    const confidenceRank = CONFIDENCE_RANK[confidence] ?? 0;
    const minConfidenceRank = CONFIDENCE_RANK[QUALITY_CONFIG.minConfidence] ?? 1;

    if (strength < minSignalStrength) {
        return { ok: false, reason: `strength ${strength} < ${minSignalStrength.toFixed(1)}` };
    }
    if (divergence < QUALITY_CONFIG.minDivergence) {
        return { ok: false, reason: `divergence ${divergence.toFixed(1)} < ${QUALITY_CONFIG.minDivergence}` };
    }
    if (confidenceRank < minConfidenceRank) {
        return { ok: false, reason: `confidence ${confidence} < ${QUALITY_CONFIG.minConfidence}` };
    }
    if (momentum < QUALITY_CONFIG.minMomentumScore && reversion < QUALITY_CONFIG.minReversionScore) {
        return {
            ok: false,
            reason: `momentum ${momentum} < ${QUALITY_CONFIG.minMomentumScore} and reversion ${reversion} < ${QUALITY_CONFIG.minReversionScore}`
        };
    }

    const rhythm = signal.rhythm;
    if (rhythm && Number.isFinite(rhythm.strength)) {
        const samples = Number(rhythm.sampleCount || 0);
        if (samples >= QUALITY_CONFIG.minRhythmSamples && rhythm.strength < QUALITY_CONFIG.minRhythmStrength) {
            return {
                ok: false,
                reason: `rhythm ${(rhythm.strength * 100).toFixed(0)}% < ${(QUALITY_CONFIG.minRhythmStrength * 100).toFixed(0)}%`
            };
        }
    }

    return { ok: true };
}

function passesPhaseGate(signal, action) {
    if (!PHASE_CONFIG.enabled) return { ok: true };
    const rhythm = resolveRhythm(signal);
    if (!rhythm || !rhythm.phaseLabel) return { ok: true };

    const sampleCount = Number(rhythm.sampleCount || 0);
    if (sampleCount && sampleCount < PHASE_CONFIG.minSamples) return { ok: true };

    const phaseLabel = String(rhythm.phaseLabel || '').toLowerCase();
    if (!phaseLabel) return { ok: true };

    const allowed = action === 'BUY'
        ? parsePhaseList(PHASE_CONFIG.buyPhases)
        : parsePhaseList(PHASE_CONFIG.sellPhases);

    if (!allowed.has(phaseLabel)) {
        if (action === 'BUY' && Number(signal.signalStrength || 0) >= PHASE_CONFIG.emergencyBuyStrength) {
            return { ok: true, bypass: 'emergency_buy_strength' };
        }
        if (action === 'SELL' && Number(signal.signalStrength || 0) >= PHASE_CONFIG.emergencySellStrength) {
            return { ok: true, bypass: 'emergency_sell_strength' };
        }
        return {
            ok: false,
            reason: `phase ${phaseLabel} not in ${action === 'BUY' ? 'buy' : 'sell'} window`
        };
    }

    return { ok: true };
}

function computePhaseExitScale(signal) {
    if (!PHASE_EXIT_CONFIG.enabled) return { scale: 1 };
    const rhythm = resolveRhythm(signal);
    if (!rhythm || !rhythm.phaseLabel || !Number.isFinite(rhythm.phasePosition)) return { scale: 1 };
    if (Number(signal.signalStrength || 0) >= PHASE_CONFIG.emergencySellStrength) {
        return { scale: 1, phaseLabel: rhythm.phaseLabel, phasePosition: rhythm.phasePosition, reason: 'emergency_strength' };
    }

    const phaseLabel = String(rhythm.phaseLabel || '').toLowerCase();
    const phasePosition = Number(rhythm.phasePosition);
    let scale = 1;
    let reason = phaseLabel;

    if (phaseLabel === 'crest') {
        scale = lerp(PHASE_EXIT_CONFIG.crestMin, PHASE_EXIT_CONFIG.crestMax, (phasePosition - 0.375) / 0.25);
    } else if (phaseLabel === 'falling') {
        scale = lerp(PHASE_EXIT_CONFIG.fallingMin, PHASE_EXIT_CONFIG.fallingMax, (phasePosition - 0.625) / 0.25);
    } else if (phaseLabel === 'rising') {
        scale = lerp(PHASE_EXIT_CONFIG.risingMin, PHASE_EXIT_CONFIG.risingMax, (phasePosition - 0.125) / 0.25);
    } else if (phaseLabel === 'trough') {
        const t = phasePosition < 0.125 ? phasePosition / 0.125 : (1 - phasePosition) / 0.125;
        scale = lerp(PHASE_EXIT_CONFIG.troughMin, PHASE_EXIT_CONFIG.troughMax, t);
    }

    const minScale = Math.min(PHASE_EXIT_CONFIG.minScale, PHASE_EXIT_CONFIG.maxScale);
    const maxScale = Math.max(PHASE_EXIT_CONFIG.minScale, PHASE_EXIT_CONFIG.maxScale);
    scale = clamp(scale, minScale, maxScale);
    if (!Number.isFinite(scale)) scale = 1;

    return { scale, phaseLabel, phasePosition, reason };
}

function computeBioSizing(signal) {
    if (!BIO_CONFIG.enabled) return { multiplier: 1 };
    const rhythm = resolveRhythm(signal);
    const waveCoherence = signal.waveCoherence || signal.wave?.coherence || {};
    const volatility = Math.abs(Number(signal.institutional?.volumeChange || 0));

    let multiplier = 1;
    const cadence = rhythm?.cadence;

    if (cadence && CADENCE_MULTIPLIER[cadence]) {
        multiplier *= CADENCE_MULTIPLIER[cadence];
    }

    if (Number.isFinite(rhythm?.strength)) {
        if (rhythm.strength >= 0.6) multiplier *= 1.1;
        else if (rhythm.strength <= 0.35) multiplier *= 0.85;
    }

    if (Number.isFinite(waveCoherence?.score)) {
        if (waveCoherence.score >= 0.6) multiplier *= 1.1;
        else if (waveCoherence.score <= 0.3) multiplier *= 0.8;
    }

    if (Number.isFinite(volatility)) {
        if (volatility >= BIO_CONFIG.highVolatility) multiplier *= 0.8;
        else if (volatility >= BIO_CONFIG.mediumVolatility) multiplier *= 0.9;
        else if (volatility > 0 && volatility <= 3) multiplier *= 1.05;
    }

    multiplier = clamp(multiplier, BIO_CONFIG.minMultiplier, BIO_CONFIG.maxMultiplier);
    return {
        multiplier,
        cadence,
        strength: rhythm?.strength,
        coherence: waveCoherence?.score,
        volatility
    };
}

function passesWaveGate(signal, action) {
    if (!RESONANCE_CONFIG.enabled) return { ok: true };
    const cadenceStats = action === 'BUY' ? resolveCadenceStats() : null;
    const minCoherence = cadenceStats
        ? applyCadenceAdjustment(
            RESONANCE_CONFIG.minWaveCoherence,
            cadenceStats.adjustment,
            CADENCE_CONFIG.minWaveCoherence,
            CADENCE_CONFIG.maxWaveCoherence
        )
        : RESONANCE_CONFIG.minWaveCoherence;
    if (!Number.isFinite(minCoherence) || minCoherence <= 0) return { ok: true };
    const waveCoherence = signal.waveCoherence || signal.wave?.coherence;
    if (!waveCoherence || !waveCoherence.ready || !Number.isFinite(waveCoherence.score)) {
        return { ok: true };
    }
    if (waveCoherence.score < minCoherence) {
        return {
            ok: false,
            reason: `wave coherence ${(waveCoherence.score * 100).toFixed(0)}% < ${(minCoherence * 100).toFixed(0)}%`
        };
    }
    return { ok: true };
}

async function evaluateResonance(signal, action) {
    if (!RESONANCE_CONFIG.enabled) return { ok: true };

    const currentSignature = buildResonanceSignature(signal);
    if (!currentSignature) return { ok: true };

    const cadenceStats = action === 'BUY' ? resolveCadenceStats() : null;
    const tuning = resolveResonanceTuning();
    const resonanceThreshold = Number.isFinite(tuning.threshold)
        ? tuning.threshold
        : RESONANCE_CONFIG.minResonanceScore;
    const cadenceThreshold = cadenceStats
        ? applyCadenceAdjustment(
            resonanceThreshold,
            cadenceStats.adjustment,
            CADENCE_CONFIG.minResonanceScore,
            CADENCE_CONFIG.maxResonanceScore
        )
        : resonanceThreshold;

    const history = await SpiralMemoryBridge.searchTradePatterns(signal.symbol, RESONANCE_CONFIG.maxLookback);
    const scored = [];
    for (const entry of history) {
        const content = entry?.content || {};
        const outcomeType = parseOutcomeType(content);
        if (!outcomeType) continue;

        const pastSignature = buildPastSignature(content);
        const score = computeResonanceScore(currentSignature, pastSignature);
        if (!Number.isFinite(score)) continue;

        const timestampMs = resolveTimestamp(content);
        const halfLife = outcomeType === 'loss'
            ? RESONANCE_CONFIG.lossHalfLifeDays
            : RESONANCE_CONFIG.winHalfLifeDays;
        const weight = computeDecayWeight(timestampMs, halfLife);

        scored.push({ outcomeType, score, weight });
    }

    const wins = scored.filter(entry => entry.outcomeType === 'win');
    const losses = scored.filter(entry => entry.outcomeType === 'loss');
    const winScore = weightedAverage(wins);
    const lossScore = weightedAverage(losses);
    const penalty = Number.isFinite(lossScore) ? lossScore * RESONANCE_CONFIG.lossPenalty : 0;
    const baseScore = Number.isFinite(winScore) ? winScore : 0;
    const resonanceScore = Number.isFinite(winScore) || Number.isFinite(lossScore)
        ? clamp(baseScore - penalty, 0, 1)
        : null;
    const matches = wins.filter(entry => entry.score >= cadenceThreshold).length;
    const sampleCount = scored.length;

    if (sampleCount >= RESONANCE_CONFIG.minResonanceSamples
        && Number.isFinite(resonanceScore)
        && resonanceScore < cadenceThreshold) {
        return {
            ok: false,
            score: resonanceScore,
            matches,
            sampleCount,
            threshold: cadenceThreshold,
            winRate: tuning.winRate,
            tuned: tuning.tuned,
            cadence: cadenceStats,
            reason: `resonance ${(resonanceScore * 100).toFixed(0)}% < ${(cadenceThreshold * 100).toFixed(0)}%`
        };
    }

    return {
        ok: true,
        score: resonanceScore,
        matches,
        sampleCount,
        threshold: cadenceThreshold,
        winRate: tuning.winRate,
        tuned: tuning.tuned,
        cadence: cadenceStats
    };
}

// Force Shadow Mode if not set
if (process.env.SHADOW_MODE !== 'true') {
    console.log('⚠️ SHADOW_MODE was not true. Forcing it ON for safety.');
    process.env.SHADOW_MODE = 'true';
    TradingExecutionEngine.shadowMode = true;
}

async function start() {
    await TradingExecutionEngine.initialize();
    await ShadowPortfolioEngine.initialize();
    await MarketIntelligenceGrid.initialize();

    console.log('🔌 Wiring Grid to Trader...');

    // Loophole synthetic data feeds removed for safety; rely on verified Grid signals only.

    // Event Listener for Signals (Execution Loop)
    MarketIntelligenceGrid.on('market_signal', async (signal) => {
        const action = signal.recommendation?.action;
        if (action !== 'BUY' && action !== 'SELL') return;

        const cadenceStats = resolveCadenceStats();
        if (cadenceStats) {
            signal.cadenceTrades = cadenceStats.count;
            signal.cadenceTarget = cadenceStats.target;
            signal.cadenceAdjustment = cadenceStats.adjustment;
            signal.cadenceLookbackHours = cadenceStats.lookbackHours;
        }

        const qualityGate = passesQualityGate(signal, action);
        if (!qualityGate.ok) {
            console.log(`[ShadowQuality] Skipping ${signal.symbol}: ${qualityGate.reason}`);
            recordGate(signal, qualityGate.reason);
            return;
        }

        const waveGate = passesWaveGate(signal, action);
        if (!waveGate.ok) {
            console.log(`[ShadowWave] Skipping ${signal.symbol}: ${waveGate.reason}`);
            recordGate(signal, waveGate.reason);
            return;
        }

        const resonanceGate = await evaluateResonance(signal, action);
        if (Number.isFinite(resonanceGate.score)) {
            signal.resonanceScore = resonanceGate.score;
            signal.resonanceMatches = resonanceGate.matches;
        }
        if (Number.isFinite(resonanceGate.threshold)) {
            signal.resonanceThreshold = resonanceGate.threshold;
        }
        if (Number.isFinite(resonanceGate.winRate)) {
            signal.resonanceWinRate = resonanceGate.winRate;
        }
        if (typeof resonanceGate.tuned === 'boolean') {
            signal.resonanceTuned = resonanceGate.tuned;
        }
        if (!resonanceGate.ok) {
            console.log(`[ShadowResonance] Skipping ${signal.symbol}: ${resonanceGate.reason}`);
            recordGate(signal, resonanceGate.reason);
            return;
        }

        const phaseGate = passesPhaseGate(signal, action);
        if (!phaseGate.ok) {
            console.log(`[ShadowPhase] Skipping ${signal.symbol}: ${phaseGate.reason}`);
            recordGate(signal, phaseGate.reason);
            return;
        }

        // --- v2.0 UPGRADE: HYPE EXHAUSTION (Anti-FOMO) ---
        // If retail is hyper-pumping but smart money isn't there, get out.
        const isHypeExhausted = signal.retail?.hypeScore > 90 && signal.institutional?.percentile < 35;

        if (isHypeExhausted) {
            console.log(`🚀 [Anti-FOMO] Hype Exhaustion detected for ${signal.symbol}. Exiting 100%.`);
            await TradingExecutionEngine.executeOrder({
                symbol: signal.symbol,
                side: 'SELL',
                reason: 'Hype Exhaustion (v2.0)'
            });
            return;
        }

        // AGGRESSIVE GROWTH PROTOCOL
        const isStrongSignal = signal.signalStrength > 60;
        const isHyperConviction = signal.hyperIntelligence?.convictionScore > 80;

        // --- GLITCH MODE: INCREASED FREQUENCY ---
        const isBuySignal = action === 'BUY' && signal.signalStrength >= 30; // LOWERED FROM 40 FOR HYPER-AGRESSION
        const isSellSignal = action === 'SELL' && signal.signalStrength >= 30; // GLITCH MODE SELL

        if (isBuySignal) {
            // --- v2.0 UPGRADE: CAPITAL ROTATION ---
            // If cash is low, dump the loser to buy the winner.
            const ShadowEngine = require('../engines/ShadowPortfolioEngine.cjs');
            if (ShadowEngine.portfolio.cash < 200 && signal.signalStrength > 80) {
                console.log(`🔄 [Rotation] Low cash ($${ShadowEngine.portfolio.cash.toFixed(2)}). Rotating capital for high-conviction signal...`);

                let worstSymbol = null;
                let worstPL = Infinity;

                for (const [s, pos] of ShadowEngine.portfolio.positions) {
                    const curPrice = await ShadowEngine.getPrice(s);
                    if (!curPrice) continue;
                    const pl = (curPrice - pos.avgPrice) / pos.avgPrice;
                    if (pl < worstPL) {
                        worstPL = pl;
                        worstSymbol = s;
                    }
                }

                if (worstSymbol && worstSymbol !== signal.symbol) {
                    console.log(`🔥 [Rotation] Selling worst performer ${worstSymbol} (${(worstPL * 100).toFixed(1)}%) to fund ${signal.symbol}`);
                    await TradingExecutionEngine.executeOrder({
                        symbol: worstSymbol,
                        side: 'SELL',
                        reason: 'Capital Rotation (v2.0)'
                    });
                }
            }

            console.log(`⚡ [Signal] AGGRESSIVE BUY for ${signal.symbol} (Strength: ${signal.signalStrength})`);

            // v5.0 Upgrade: Dynamic Position Sizing
            let tradeAmount = 200;
            if (signal.signalStrength >= 85) tradeAmount = 350;
            else if (signal.signalStrength < 50) tradeAmount = 100;

            let reason = signal.recommendation.reason;

            const bioSizing = computeBioSizing(signal);
            if (Number.isFinite(bioSizing.multiplier) && bioSizing.multiplier !== 1) {
                const adjusted = Math.max(50, Math.round(tradeAmount * bioSizing.multiplier));
                console.log(`🫀 [BioRisk] ${signal.symbol} sizing x${bioSizing.multiplier.toFixed(2)} → $${adjusted}`);
                tradeAmount = adjusted;
                if (reason) {
                    reason += ` | BioRisk x${bioSizing.multiplier.toFixed(2)}`;
                }
            }

            signal.bioRiskMultiplier = bioSizing.multiplier;
            signal.bioRiskCadence = bioSizing.cadence;
            signal.bioRiskVolatility = bioSizing.volatility;

            await TradingExecutionEngine.executeOrder({
                symbol: signal.symbol,
                side: 'BUY',
                amount: tradeAmount,
                quantity: null,
                provider: 'public',
                reason,
                recommendation: signal // Pass full signal for Faded Hype check
            });
        }
        else if (isSellSignal) {
            // ONLY sell if we actually hold the asset
            const positions = await TradingExecutionEngine.getOpenPositions();
            const positionInfo = resolvePositionInfo(positions, signal.symbol);
            const hasPosition = (positionInfo && Number.isFinite(positionInfo.quantity))
                ? positionInfo.quantity > 0
                : (Array.isArray(positions)
                    ? positions.some(p => p[0] === signal.symbol)
                    : (positions instanceof Map ? positions.has(signal.symbol) : false));

            if (hasPosition) {
                const exitPlan = computePhaseExitScale(signal);
                const exitScale = Number.isFinite(exitPlan.scale) ? exitPlan.scale : 1;
                const positionQty = positionInfo && Number.isFinite(positionInfo.quantity)
                    ? positionInfo.quantity
                    : null;
                let sellQuantity = null;
                const fullThreshold = 0.95;

                if (Number.isFinite(positionQty) && positionQty > 0 && exitScale < fullThreshold) {
                    const scaled = positionQty * exitScale;
                    sellQuantity = Math.min(positionQty, Number(scaled.toFixed(8)));
                    if (!Number.isFinite(sellQuantity) || sellQuantity <= 0) {
                        sellQuantity = null;
                    }
                }

                signal.exitScale = exitScale;
                signal.exitPhaseLabel = exitPlan.phaseLabel;
                signal.exitPhasePosition = exitPlan.phasePosition;

                let sellReason = signal.recommendation.reason;
                if (Number.isFinite(exitScale) && exitScale < 0.98) {
                    const phaseTag = exitPlan.phaseLabel ? ` ${exitPlan.phaseLabel}` : '';
                    sellReason = sellReason
                        ? `${sellReason} | PhaseExit x${exitScale.toFixed(2)}${phaseTag}`
                        : `PhaseExit x${exitScale.toFixed(2)}${phaseTag}`;
                }

                console.log(`⚡ [Signal] AGGRESSIVE SELL for ${signal.symbol} (Strength: ${signal.signalStrength})`);

                await TradingExecutionEngine.executeOrder({
                    symbol: signal.symbol,
                    side: 'SELL',
                    amount: null,
                    quantity: sellQuantity,
                    provider: 'public',
                    reason: sellReason,
                    recommendation: signal
                });
            }
        }
    });

    // Start the Grid Loop
    console.log('🚀 [Shadow Trader] ACTIVATING CORE LOOP...');
    await MarketIntelligenceGrid.start();
}

start().catch(e => console.error('Fatal:', e));
