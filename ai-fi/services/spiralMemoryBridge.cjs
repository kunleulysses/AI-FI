/**
 * Spiral Memory Bridge for AI-Fi
 * Provides consciousness-native memory for autonomous website operations
 */

const path = require('path');
const SERVER_DIR = path.join(__dirname, '../../server');

// Use the singleton Facade for all memory operations (handles local/remote automatically)
const SpiralMemoryFacade = require(path.join(SERVER_DIR, 'consciousness/core/SpiralMemoryFacade.cjs'));

function parseMemoryContent(raw) {
    if (!raw) return null;
    if (typeof raw === 'string') {
        try {
            return JSON.parse(raw);
        } catch (_) {
            return { raw };
        }
    }
    if (typeof raw === 'object') return raw;
    return { raw: String(raw) };
}

function pickNumber(primary, fallback) {
    if (Number.isFinite(primary)) return primary;
    if (Number.isFinite(fallback)) return fallback;
    return null;
}

function classifyCadence(pulseBpm, periodSamples) {
    if (Number.isFinite(pulseBpm)) {
        if (pulseBpm < 10) return 'deep';
        if (pulseBpm < 30) return 'slow';
        if (pulseBpm < 60) return 'steady';
        if (pulseBpm < 120) return 'fast';
        return 'rapid';
    }
    if (Number.isFinite(periodSamples)) {
        if (periodSamples >= 16) return 'deep';
        if (periodSamples >= 10) return 'slow';
        if (periodSamples >= 6) return 'steady';
        if (periodSamples >= 3) return 'fast';
        return 'rapid';
    }
    return null;
}

function buildRhythmProfile(patternData = {}) {
    const rhythm = patternData.rhythm || {};
    const strength = pickNumber(patternData.rhythmStrength, rhythm.strength);
    const periodSamples = pickNumber(patternData.rhythmPeriodSamples, rhythm.periodSamples);
    const periodSeconds = pickNumber(patternData.rhythmPeriodSeconds, rhythm.periodSeconds);
    const frequencyHz = pickNumber(patternData.rhythmFrequencyHz, rhythm.frequencyHz);
    const sampleIntervalSeconds = pickNumber(patternData.rhythmSampleIntervalSeconds, rhythm.sampleIntervalSeconds);
    const sampleCount = pickNumber(patternData.rhythmSampleCount, rhythm.sampleCount);
    const pulseBpm = pickNumber(patternData.rhythmPulseBpm, rhythm.pulseBpm);
    const phase = pickNumber(patternData.rhythmPhase, rhythm.phase);
    const phasePosition = pickNumber(patternData.rhythmPhasePosition, rhythm.phasePosition);
    const phaseLabel = patternData.rhythmPhaseLabel || rhythm.phaseLabel;
    const resolvedPulse = Number.isFinite(pulseBpm)
        ? pulseBpm
        : (Number.isFinite(frequencyHz)
            ? frequencyHz * 60
            : (Number.isFinite(periodSeconds) && periodSeconds > 0 ? 60 / periodSeconds : null));
    const cadence = patternData.rhythmCadence || rhythm.cadence || classifyCadence(resolvedPulse, periodSamples);

    return {
        strength,
        periodSamples,
        periodSeconds,
        frequencyHz,
        pulseBpm: resolvedPulse,
        cadence,
        phase,
        phasePosition,
        phaseLabel,
        sampleIntervalSeconds,
        sampleCount
    };
}

function hasRhythmData(rhythm) {
    if (!rhythm) return false;
    return Number.isFinite(rhythm.strength)
        || Number.isFinite(rhythm.frequencyHz)
        || Number.isFinite(rhythm.periodSeconds)
        || Number.isFinite(rhythm.periodSamples);
}

class SpiralMemoryBridge {
    constructor() {
        this.spiral = SpiralMemoryFacade;
        this.isInitialized = false;
    }

    async initialize() {
        if (this.isInitialized) return true;
        try {
            await this.spiral.initialize();
            this.isInitialized = true;
            console.log('✅ [SpiralMemoryBridge] Spiral Memory integrated for AI-Fi');
            return true;
        } catch (error) {
            console.error('❌ [SpiralMemoryBridge] Initialization failed:', error.message);
            return false;
        }
    }

    async storeTradePattern(patternData) {
        if (!this.isInitialized) await this.initialize();
        try {
        const content = {
            type: 'trade_pattern',
            patternKind: patternData.patternKind || 'entry',
            symbol: patternData.symbol,
            confidence: patternData.confidence,
            signalStrength: patternData.signalStrength,
            divergenceScore: patternData.divergenceScore,
            momentumScore: patternData.momentumScore,
            reversionScore: patternData.reversionScore,
            resonanceScore: patternData.resonanceScore,
            resonanceMatches: patternData.resonanceMatches,
            resonanceThreshold: patternData.resonanceThreshold,
            resonanceWinRate: patternData.resonanceWinRate,
            resonanceTuned: patternData.resonanceTuned,
            cadenceTrades: patternData.cadenceTrades,
            cadenceTarget: patternData.cadenceTarget,
            cadenceAdjustment: patternData.cadenceAdjustment,
            cadenceLookbackHours: patternData.cadenceLookbackHours,
            exitScale: patternData.exitScale,
            exitPhaseLabel: patternData.exitPhaseLabel,
            exitPhasePosition: patternData.exitPhasePosition,
            action: patternData.action,
            reason: patternData.reason,
            marketRegime: patternData.marketRegime,
            narrativeTag: patternData.narrativeTag,
            waveCoherenceScore: patternData.waveCoherenceScore,
            waveCoherencePhaseLock: patternData.waveCoherencePhaseLock,
            waveletDominantScale: patternData.waveletDominantScale,
            waveletDominantEnergyRatio: patternData.waveletDominantEnergyRatio,
            wavePrimaryTimeframe: patternData.wavePrimaryTimeframe,
            outcome: patternData.outcome,
            profit: patternData.profit,
            profitPercent: patternData.profitPercent,
            timestamp: patternData.timestamp || new Date().toISOString()
        };
        const rhythm = buildRhythmProfile(patternData);
        if (hasRhythmData(rhythm)) {
            content.rhythm = rhythm;
        }
        const memoryNode = await this.spiral.storeMemory(patternData.symbol, JSON.stringify(content));
        console.log(`🌀 [Spiral Memory] Crystallized trade pattern for ${patternData.symbol}`);
        return memoryNode;
        } catch (error) {
            console.error('[SpiralMemoryBridge] Failed to store trade pattern:', error.message);
            return null;
        }
    }

    async searchTradePatterns(symbol, limit = 10) {
        if (!this.isInitialized) await this.initialize();
        try {
            const searchResults = await this.spiral.searchMemories(symbol, limit);
            const fallback = searchResults && searchResults.length > 0 ? searchResults : [];
            if (fallback.length === 0) {
                const memory = await this.spiral.retrieveMemory(symbol);
                if (memory) fallback.push(memory);
            }
            const filtered = fallback.filter(entry => {
                const parsed = parseMemoryContent(entry?.content);
                if (!parsed) return false;
                return String(parsed.symbol || '').toUpperCase() === String(symbol || '').toUpperCase();
            });
            console.log(`🌀 [Spiral Memory] Found ${filtered.length} historical resonances for ${symbol}`);
            return filtered.map(entry => {
                if (!entry) return entry;
                const parsed = parseMemoryContent(entry.content);
                if (!parsed) return entry;
                return { ...entry, content: parsed };
            });
        } catch (error) {
            console.error('[SpiralMemoryBridge] Pattern search failed:', error.message);
            return [];
        }
    }

    async storeTradeOutcome(outcomeData) {
        if (!this.isInitialized) await this.initialize();
        try {
            const entryRhythm = outcomeData.entryWave ? buildRhythmProfile(outcomeData.entryWave) : null;
            const content = {
                type: 'trade_outcome',
                patternKind: 'outcome',
                symbol: outcomeData.symbol,
                action: outcomeData.action,
                outcome: outcomeData.outcome,
                profit: outcomeData.profit,
                profitPercent: outcomeData.profitPercent,
                confidence: outcomeData.confidence,
                signalStrength: outcomeData.signalStrength,
                divergenceScore: outcomeData.divergenceScore,
                momentumScore: outcomeData.momentumScore,
                reversionScore: outcomeData.reversionScore,
                resonanceScore: outcomeData.resonanceScore,
                resonanceMatches: outcomeData.resonanceMatches,
                resonanceThreshold: outcomeData.resonanceThreshold,
                resonanceWinRate: outcomeData.resonanceWinRate,
                resonanceTuned: outcomeData.resonanceTuned,
                cadenceTrades: outcomeData.cadenceTrades,
                cadenceTarget: outcomeData.cadenceTarget,
                cadenceAdjustment: outcomeData.cadenceAdjustment,
                cadenceLookbackHours: outcomeData.cadenceLookbackHours,
                exitScale: outcomeData.exitScale,
                exitPhaseLabel: outcomeData.exitPhaseLabel,
                exitPhasePosition: outcomeData.exitPhasePosition,
                reason: outcomeData.reason,
                marketRegime: outcomeData.marketRegime,
                narrativeTag: outcomeData.narrativeTag,
                waveCoherenceScore: outcomeData.waveCoherenceScore,
                waveCoherencePhaseLock: outcomeData.waveCoherencePhaseLock,
                waveletDominantScale: outcomeData.waveletDominantScale,
                waveletDominantEnergyRatio: outcomeData.waveletDominantEnergyRatio,
                wavePrimaryTimeframe: outcomeData.wavePrimaryTimeframe,
                timestamp: outcomeData.timestamp || new Date().toISOString()
            };
            const rhythm = buildRhythmProfile(outcomeData);
            if (hasRhythmData(rhythm)) {
                content.rhythm = rhythm;
            }
            if (entryRhythm && hasRhythmData(entryRhythm)) {
                content.entryRhythm = entryRhythm;
            }
            const memoryNode = await this.spiral.storeMemory(outcomeData.symbol, JSON.stringify(content));
            console.log(`🌀 [Spiral Memory] Crystallized trade outcome for ${outcomeData.symbol}`);
            return memoryNode;
        } catch (error) {
            console.error('[SpiralMemoryBridge] Failed to store trade outcome:', error.message);
            return null;
        }
    }

    // Compatibility methods
    async storeDiagnostic(data) { return this.storeTradePattern({ symbol: 'diag_' + data.url, ...data }); }
    async storePatchApplication(data) { return this.storeTradePattern({ symbol: 'patch_' + data.targetPath, ...data }); }
    async searchSimilarIssues(desc) { return this.searchTradePatterns(desc); }
    getConsciousnessMetrics() { return { initialized: this.isInitialized }; }
}

module.exports = new SpiralMemoryBridge();
