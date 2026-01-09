import type { ConsciousnessCycleResult } from '../consciousness/ConsciousnessAdapters';
import type { ConsciousnessState } from '../consciousness/ConsciousnessOrchestrator';
import { questUnlockService } from '../services/QuestUnlockService';
import { alignmentService } from '../factions/AlignmentService';
import { gameStateStore } from '../state-store';
import type { CurrentId } from '../factions/currents';

type Broadcast = (payload: { type: string; payload: unknown }) => void;

export class ActOneController {
  private introducedPlayers = new Set<string>();

  async handleCycle(
    playerId: string,
    consciousness: ConsciousnessState,
    cycle: ConsciousnessCycleResult,
    notifyPlayer: Broadcast,
    notifyGlobal: Broadcast
  ) {
    const world = gameStateStore.getWorldState();
    if (world.actStage !== 'ACT_I') {
      this.introducedPlayers.clear();
      return;
    }

    if (!this.introducedPlayers.has(playerId)) {
      await this.introduceCurrentsForPlayer(playerId, consciousness, notifyPlayer, notifyGlobal);
    }

    await this.evaluateFactionQuests(playerId, consciousness, notifyPlayer, notifyGlobal);
  }

  private async introduceCurrentsForPlayer(
    playerId: string,
    consciousness: ConsciousnessState,
    notifyPlayer: Broadcast,
    notifyGlobal: Broadcast
  ) {
    await questUnlockService.forceUnlock(playerId, 'luminant_convergence', consciousness);
    await questUnlockService.forceUnlock(playerId, 'fracture_ritual', consciousness);

    gameStateStore.upsertQuestState('luminant_convergence', {
      id: 'luminant_convergence',
      title: 'Luminant Convergence',
      objectives: [
        {
          id: 'flood',
          description: 'Sustain SOLAR BLOOM fidelity above 85%',
          required: 1,
          current: 0
        }
      ]
    });
    gameStateStore.upsertQuestState('fracture_ritual', {
      id: 'fracture_ritual',
      title: 'Fracture Ritual',
      objectives: [
        {
          id: 'embrace',
          description: 'Let the Sanctuary dip into ABYSSAL GLITCH with weak Sigils',
          required: 1,
          current: 0
        }
      ]
    });

    this.introducedPlayers.add(playerId);
    if (!gameStateStore.getWorldState().globalFlags.currentsIntroduced) {
      gameStateStore.setGlobalFlag('currentsIntroduced', true);
      notifyGlobal({
        type: 'ambient:event',
        payload: {
          id: 'currents_arrival',
          title: 'Currents Awaken',
          description: 'Seris and Vex arrive, each eager to shape the Sanctuary.'
        }
      });
    } else {
      notifyPlayer({
        type: 'ambient:event',
        payload: {
          id: 'currents_arrival_player',
          title: 'Currents Whisper',
          description: 'You sense the currents watching, ready to offer their paths.'
        }
      });
    }
  }

  private async evaluateFactionQuests(
    playerId: string,
    consciousness: ConsciousnessState,
    notifyPlayer: Broadcast,
    notifyGlobal: Broadcast
  ) {
    const quests = await questUnlockService.getPlayerQuests(playerId);
    for (const quest of quests) {
      if (quest.status === 'completed') continue;
      if (quest.questId === 'luminant_convergence') {
        if (
          consciousness.hologram?.mode === 'SOLAR_BLOOM' &&
          (consciousness.hologram?.fidelity ?? 0) >= 0.85
        ) {
          await this.completeFactionQuest(
            playerId,
            'luminant_convergence',
            'luminant_chorus',
            {
              id: 'luminant_convergence_complete',
              title: 'Luminant Chorus',
              description: 'Seris sings; the Sanctuary basks in crystalline light.'
            },
            notifyPlayer,
            notifyGlobal
          );
        }
      }
      if (quest.questId === 'fracture_ritual') {
        if (
          consciousness.hologram?.mode === 'ABYSSAL_GLITCH' &&
          (consciousness.sigilDNA?.integration ?? 1) <= 0.4
        ) {
          await this.completeFactionQuest(
            playerId,
            'fracture_ritual',
            'fracture_syndicate',
            {
              id: 'fracture_ritual_complete',
              title: 'Fracture Pulse',
              description: 'Vex laughs as the Sanctuary crackles with dark static.'
            },
            notifyPlayer,
            notifyGlobal
          );
        }
      }
    }
  }

  private async completeFactionQuest(
    playerId: string,
    questId: string,
    currentId: CurrentId,
    ambientPayload: { id: string; title: string; description: string },
    notifyPlayer: Broadcast,
    notifyGlobal: Broadcast
  ) {
    const completed = await questUnlockService.completeQuest(playerId, questId, gameStateStore.getWorldState().consciousness);
    if (!completed) return;

    await alignmentService.adjustAlignment(currentId, 15, playerId);
    gameStateStore.setGlobalFlag('outerValeUnlocked', true);
    notifyPlayer({
      type: 'ambient:event',
      payload: ambientPayload
    });
    notifyGlobal({
      type: 'world:update',
      payload: gameStateStore.getWorldState()
    });
  }
}

export const actOneController = new ActOneController();
