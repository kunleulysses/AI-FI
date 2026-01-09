"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HolographicService = void 0;
const holographicModule = require('../holographic-consciousness-reality-generator.cjs');
function createGeneratorInstance() {
    if (typeof holographicModule?.HolographicConsciousnessRealityGenerator === 'function') {
        return new holographicModule.HolographicConsciousnessRealityGenerator();
    }
    if (typeof holographicModule?.ConsciousnessRealityProjector === 'function') {
        return new holographicModule.ConsciousnessRealityProjector();
    }
    if (typeof holographicModule === 'function') {
        return new holographicModule();
    }
    return holographicModule;
}
class HolographicService {
    constructor() {
        this.generator = createGeneratorInstance();
    }
    resolveMode(summary, state) {
        if (!summary.success)
            return 'ABYSSAL_GLITCH';
        if (summary.fidelity >= 0.85 && (state.phase ?? 'inhale') === 'inhale') {
            return 'SOLAR_BLOOM';
        }
        if (summary.fidelity < 0.5 || summary.realityLevel < 0.5) {
            return 'ABYSSAL_GLITCH';
        }
        if ((state.integration ?? 0.9) >= 0.9 && summary.fidelity >= 0.7) {
            return 'AURORA_CRADLE';
        }
        return 'CRYSTAL_STILLNESS';
    }
    async project(request, state) {
        try {
            const method = this.generator?.generateHolographicConsciousnessReality ??
                this.generator?.projectConsciousnessReality ??
                this.generator?.enhanceConsciousnessReality;
            const result = typeof method === 'function' ? await method.call(this.generator, request, state) : null;
            const reality = result?.realityResult ?? {};
            const summary = {
                success: result?.success !== false,
                fidelity: Number(reality.projectionFidelity ?? reality.consciousnessIntegration ?? 0),
                realityLevel: Number(result?.realityLevel ?? reality.realityLevel ?? 0),
                projectionType: reality.projectionType ?? request.region ?? 'unknown',
                mood: reality.environmentMood ?? request.weather ?? 'neutral',
                mode: 'CRYSTAL_STILLNESS',
                timestamp: Date.now(),
                enhancements: Array.isArray(result?.enhancements) ? result.enhancements : []
            };
            summary.mode = this.resolveMode(summary, state);
            if (result?.error) {
                summary.errors = [String(result.error)];
            }
            return summary;
        }
        catch (error) {
            return {
                success: false,
                fidelity: 0,
                realityLevel: 0,
                projectionType: request.region,
                mood: request.weather ?? 'static',
                mode: 'ABYSSAL_GLITCH',
                timestamp: Date.now(),
                enhancements: [],
                errors: [error instanceof Error ? error.message : String(error)]
            };
        }
    }
}
exports.HolographicService = HolographicService;
module.exports = HolographicService;
