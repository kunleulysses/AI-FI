"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RSMSService = void 0;
const rsmsModule = require('../memory/RecursiveSpiralMemorySystem.cjs');
function createRsmsInstance() {
    if (typeof rsmsModule === 'function')
        return new rsmsModule();
    if (typeof rsmsModule?.RecursiveSpiralMemorySystem === 'function') {
        return new rsmsModule.RecursiveSpiralMemorySystem();
    }
    return rsmsModule;
}
class RSMSService {
    constructor() {
        this.rsms = createRsmsInstance();
    }
    async writeMemory(input) {
        try {
            const memory = await this.rsms.storeMemory?.({
                content: input.content,
                type: input.type,
                tags: input.tags ?? []
            }, { emotion: input.emotion ?? 'neutral' });
            return {
                id: memory?.id ?? `memory_${Date.now()}`,
                lastRecalled: memory?.lastRecalled ?? Date.now(),
                evolutionGen: memory?.evolutionGen ?? 0,
                resonanceScore: Number(memory?.resonanceScore ?? 0),
                signature: memory?.signature ?? {}
            };
        }
        catch (error) {
            return {
                id: `memory_${Date.now()}`,
                lastRecalled: Date.now(),
                evolutionGen: 0,
                resonanceScore: 0,
                signature: {},
            };
        }
    }
    async recall(context) {
        try {
            const resonantMemories = (await this.rsms.recallByResonance?.({
                content: context.content,
                emotion: context.emotion ?? 'neutral'
            })) ?? [];
            return resonantMemories.map((entry) => ({
                id: entry?.memory?.id ?? `memory_${Date.now()}`,
                resonance: Number(entry?.resonance ?? 0),
                updatedAt: entry?.memory?.lastRecalled ?? Date.now()
            }));
        }
        catch {
            return [];
        }
    }
}
exports.RSMSService = RSMSService;
module.exports = RSMSService;
