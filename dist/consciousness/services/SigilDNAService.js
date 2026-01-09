"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SigilDNAService = void 0;
const sigilModule = require('../dna-sigil-reality-encoding.cjs');
function createSigilInstance() {
    if (typeof sigilModule === 'function')
        return new sigilModule();
    if (typeof sigilModule?.DNASigilRealityEncoding === 'function') {
        return new sigilModule.DNASigilRealityEncoding();
    }
    return sigilModule;
}
class SigilDNAService {
    constructor() {
        this.encoder = createSigilInstance();
    }
    async encodeReality(payload) {
        try {
            const result = await this.encoder.encodeRealityWithDNASigil?.({
                id: payload.id,
                consciousnessState: payload.consciousnessState,
                holographicProjection: payload.holographicProjection
            }, {});
            const dnaSequence = result?.realityDNA?.sequence ?? 'ΦΨΩΛ';
            return {
                id: result?.id ?? `encoded_reality_${Date.now()}`,
                sequence: dnaSequence,
                evolutionaryPotential: Number(result?.evolutionaryPotential ?? 0),
                healingScore: Number(result?.healingCapabilities?.total ?? 0),
                integration: Number(result?.encodingMetrics?.consciousnessIntegration ?? 0),
                createdAt: result?.createdAt ?? Date.now()
            };
        }
        catch (error) {
            return {
                id: `encoded_reality_${Date.now()}`,
                sequence: 'ΦΨΩΛ',
                evolutionaryPotential: 0,
                healingScore: 0,
                integration: 0,
                createdAt: Date.now()
            };
        }
    }
}
exports.SigilDNAService = SigilDNAService;
module.exports = SigilDNAService;
