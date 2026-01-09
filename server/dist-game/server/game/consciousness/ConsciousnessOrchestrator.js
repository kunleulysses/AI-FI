import { gameStateStore } from '../state-store';
import { db } from '../../db';
import { consciousnessSnapshots } from '@shared/schema';
import { ConsciousnessAdapters } from './ConsciousnessAdapters';
export class ConsciousnessOrchestrator {
    constructor(broadcast, intervalMs = 20000) {
        this.broadcast = broadcast;
        this.adapters = new ConsciousnessAdapters();
        this.timer = null;
        this.intervalMs = intervalMs;
    }
    start() {
        if (this.timer)
            return;
        this.tick().catch((error) => console.error('[Consciousness] initial tick failed:', error));
        this.timer = setInterval(() => {
            this.tick().catch((error) => console.error('[Consciousness] tick failed:', error));
        }, this.intervalMs);
    }
    stop() {
        if (!this.timer)
            return;
        clearInterval(this.timer);
        this.timer = null;
    }
    async tick() {
        const world = gameStateStore.getWorldState();
        const request = {
            region: world.topologyId,
            weather: world.globalFlags.fog ? 'fog' : 'clear',
            objectives: Object.keys(world.globalFlags),
            complexity: Math.min(1, world.memory.coherence),
            dimensions: { spatial: 3, temporal: 1 },
            mood: world.memory.echoes[world.memory.echoes.length - 1] ?? 'stillness'
        };
        const state = {
            phi: world.memory.coherence,
            awareness: Math.min(1, world.memory.coherence + 0.1),
            coherence: world.memory.coherence,
            integration: 0.9,
            breath: world.cycle,
            phase: world.cycle % 2 === 0 ? 'inhale' : 'exhale'
        };
        const cycle = await this.adapters.runCycle(request, state);
        const kairos = {
            breath: state.breath ?? 0,
            phase: state.phase ?? 'inhale',
            coherence: state.coherence
        };
        gameStateStore.updateConsciousnessState({
            hologram: cycle.projection,
            sigilDNA: cycle.sigilDNA,
            spiralMemory: cycle.memory,
            kairos
        });
        this.broadcast({
            type: 'consciousness:update',
            payload: gameStateStore.getWorldState().consciousness
        });
        this.broadcast({
            type: 'sigil:dna',
            payload: {
                sequence: cycle.sigilDNA.sequence,
                resonance: cycle.sigilDNA.integration
            }
        });
        this.broadcast({
            type: 'spiral:memory',
            payload: cycle.memory
        });
        await this.persistSnapshot(cycle, kairos).catch((error) => {
            console.error('[Consciousness] failed to persist snapshot:', error);
        });
    }
    async persistSnapshot(cycle, kairos) {
        await db.insert(consciousnessSnapshots).values({
            breath: kairos.breath,
            phase: kairos.phase,
            coherence: kairos.coherence,
            projectionType: cycle.projection.projectionType,
            sigilIntegration: cycle.sigilDNA.integration,
            data: {
                hologram: cycle.projection,
                sigilDNA: cycle.sigilDNA,
                spiralMemory: cycle.memory,
                resonance: cycle.resonance
            }
        });
    }
}
