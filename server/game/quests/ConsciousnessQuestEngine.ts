import type { ConsciousnessCycleResult } from '../consciousness/ConsciousnessAdapters';
import type { ConsciousnessState } from '../consciousness/ConsciousnessOrchestrator';
import { gameStateStore } from '../state-store';

type Stage = 'stabilize' | 'soothe' | 'align' | 'complete';

interface QuestEffects {
  forcedMode?: string;
  gateOpen?: boolean;
}

const QUEST_ID = 'tutorial_consciousness_intro';

export class ConsciousnessQuestEngine {
  private stage: Stage = 'stabilize';
  private stableCycles = 0;
  private inhaleStreak = 0;
  private setpieceCycles = 0;

  async process(cycle: ConsciousnessCycleResult, kairos: ConsciousnessState['kairos']): Promise<QuestEffects | undefined> {
    if (this.setpieceCycles > 0) {
      this.setpieceCycles -= 1;
      return { forcedMode: this.stage === 'complete' ? 'AURORA_CRADLE' : 'SOLAR_BLOOM', gateOpen: this.stage === 'complete' };
    }

    switch (this.stage) {
      case 'stabilize':
        if (cycle.projection.fidelity >= 0.6 && cycle.memory.resonanceScore >= 0.55) {
          this.stableCycles += 1;
          if (this.stableCycles >= 2) {
              return await this.advanceStage('soothe', cycle);
          }
        } else {
          this.stableCycles = 0;
        }
        break;

      case 'soothe':
        if (kairos.phase === 'inhale' && kairos.coherence >= 0.65) {
          this.inhaleStreak += 1;
          if (this.inhaleStreak >= 2) {
              return await this.advanceStage('align', cycle);
          }
        } else {
          this.inhaleStreak = 0;
        }
        break;

      case 'align':
        if (cycle.sigilDNA.integration >= 0.5 && cycle.projection.fidelity >= 0.75) {
            return await this.advanceStage('complete', cycle);
        }
        break;
      default:
        break;
    }
    return undefined;
  }

  private async advanceStage(stage: Stage, cycle: ConsciousnessCycleResult): Promise<QuestEffects | undefined> {
    this.stage = stage;
    this.stableCycles = 0;
    this.inhaleStreak = 0;

    const questState = this.buildQuestState(stage, cycle);
    await gameStateStore.upsertQuestState(QUEST_ID, questState);
    if (stage === 'align') {
      this.setpieceCycles = 3;
      return { forcedMode: 'SOLAR_BLOOM' };
    }
    if (stage === 'complete') {
      gameStateStore.setActStage('ACT_I');
      gameStateStore.setGlobalFlag('act1Awake', true);
      this.setpieceCycles = 6;
      return { forcedMode: 'AURORA_CRADLE', gateOpen: true };
    }
    return undefined;
  }

  private buildQuestState(stage: Stage, cycle: ConsciousnessCycleResult) {
    const base = {
      id: QUEST_ID,
      title: 'Consciousness Tutorial',
      objectives: [
        {
          id: 'stabilize',
          description: 'Stabilize holographic fidelity above 60%',
          required: 1,
          current: stage !== 'stabilize' ? 1 : cycle.projection.fidelity >= 0.6 ? 1 : 0
        },
        {
          id: 'soothe',
          description: 'Guide Kairos breath through two serene inhales',
          required: 2,
          current: stage === 'align' || stage === 'complete' ? 2 : stage === 'soothe' ? this.inhaleStreak : 0
        },
        {
          id: 'align',
          description: 'Align Sigil DNA with the Sanctuary core',
          required: 1,
          current: stage === 'complete' ? 1 : 0
        }
      ]
    };
    return base;
  }
}

export const consciousnessQuestEngine = new ConsciousnessQuestEngine();
