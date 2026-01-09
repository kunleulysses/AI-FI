import { gameStateStore } from '../state-store';
import { db } from '../../db';
import { consciousnessSnapshots } from '@shared/schema';
import type { HolographicProjectionSummary, SigilDNAEncodingSummary, SpiralMemorySnapshot } from '../../consciousness/services/types';
import type { ConsciousnessSnapshot } from '../types/ConsciousnessSnapshot';
import { ConsciousnessAdapters, type ConsciousnessCycleResult } from './ConsciousnessAdapters';
import { consciousnessQuestEngine } from '../quests/ConsciousnessQuestEngine';
import { actOneController } from '../acts/ActOneController';
import {
  ambientEventEngine,
  type PlayerLocation,
  type TriggeredAmbientEvent
} from '../events/AmbientEventEngine';
import { questUnlockService } from '../services/QuestUnlockService';

type BroadcastEvent = {
  type: string;
  payload: unknown;
  playerId?: string;
};

export interface ConsciousnessState extends ConsciousnessSnapshot { }

export class ConsciousnessOrchestrator {
  private readonly adapters = new ConsciousnessAdapters();
  private timer: NodeJS.Timeout | null = null;
  private readonly intervalMs: number;
  private getPlayerIds?: () => string[];
  private sendToPlayer?: (playerId: string, event: BroadcastEvent) => void;
  private getPlayerLocations?: () => PlayerLocation[];
  private registerAmbientEvent?: (event: TriggeredAmbientEvent) => void;
  private cleanupAmbientEvents?: () => void;

  constructor(private broadcast: (event: BroadcastEvent) => void, intervalMs = 20000) {
    this.intervalMs = intervalMs;
  }

  setPlayerHooks(
    getPlayerIds: () => string[],
    sendToPlayer: (playerId: string, event: BroadcastEvent) => void,
    getPlayerLocations?: () => PlayerLocation[],
    registerAmbientEvent?: (event: TriggeredAmbientEvent) => void,
    cleanupAmbientEvents?: () => void
  ) {
    this.getPlayerIds = getPlayerIds;
    this.sendToPlayer = sendToPlayer;
    this.getPlayerLocations = getPlayerLocations;
    this.registerAmbientEvent = registerAmbientEvent;
    this.cleanupAmbientEvents = cleanupAmbientEvents;
  }

  start() {
    if (this.timer) return;
    this.tick().catch((error) => console.error('[Consciousness] initial tick failed:', error));
    this.timer = setInterval(() => {
      this.tick().catch((error) => console.error('[Consciousness] tick failed:', error));
    }, this.intervalMs);
  }

  stop() {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = null;
  }

  private async tick() {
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

    const consciousness = {
      hologram: cycle.projection,
      sigilDNA: cycle.sigilDNA,
      spiralMemory: cycle.memory,
      kairos
    };

    gameStateStore.updateConsciousnessState(consciousness);

    this.broadcast({
      type: 'consciousness:update',
      payload: consciousness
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

    const questEffects = await consciousnessQuestEngine.process(cycle, kairos);
    if (questEffects?.forcedMode) {
      cycle.projection.mode = questEffects.forcedMode;
      gameStateStore.updateConsciousnessState({
        hologram: cycle.projection,
        sigilDNA: cycle.sigilDNA,
        spiralMemory: cycle.memory,
        kairos
      });
    }
    if (questEffects?.gateOpen !== undefined) {
      const changed = gameStateStore.setGlobalFlag('consciousGateOpen', questEffects.gateOpen);
      if (changed) {
        this.broadcast({
          type: 'world:update',
          payload: gameStateStore.getWorldState()
        });
      }
    }

    await this.persistSnapshot(cycle, kairos).catch((error) => {
      console.error('[Consciousness] failed to persist snapshot:', error);
    });

    const playerIds = this.getPlayerIds ? this.getPlayerIds() : [];
    for (const playerId of playerIds) {
      const { unlocked, locked } = await questUnlockService.checkUnlocks(playerId, consciousness);
      if (unlocked.length > 0) {
        this.sendToPlayer?.(playerId, { type: 'quests:unlocked', payload: { quests: unlocked, playerId } });
        console.log(`[Consciousness] 🎯 Unlocked quests for ${playerId}: ${unlocked.join(', ')}`);
      }
      if (locked.length > 0) {
        this.sendToPlayer?.(playerId, { type: 'quests:locked', payload: { quests: locked, playerId } });
        console.log(`[Consciousness] 🔒 Locked quests for ${playerId}: ${locked.join(', ')}`);
      }

      await actOneController.handleCycle(
        playerId,
        consciousness,
        cycle,
        (event) => this.sendToPlayer?.(playerId, { ...event, playerId }),
        this.broadcast
      );
    }

    const playerLocations = this.getPlayerLocations ? this.getPlayerLocations() : [];
    const triggeredAmbient = ambientEventEngine.maybeTrigger(
      consciousness,
      this.broadcast,
      playerLocations
    );
    if (triggeredAmbient && this.registerAmbientEvent) {
      this.registerAmbientEvent(triggeredAmbient);
    }
    this.cleanupAmbientEvents?.();

    // --- Art Pipeline ---
    // 1. Process any pending generation jobs
    const { generativeArtService } = await import('../services/GenerativeArtService');
    await generativeArtService.processPendingPlans(this.broadcast);

    // 2. Occasionally ask Art Director for new plans (e.g., every 5 cycles)
    if ((gameStateStore.getWorldState().cycle % 5) === 0) {
      const { artDirectorService } = await import('../services/ArtDirectorService');
      // For now, focus on the main hub
      await artDirectorService.generateUpdatePlan('sanctuary_hub');
    }
  }

  private async persistSnapshot(cycle: ConsciousnessCycleResult, kairos: ConsciousnessState['kairos']) {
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
