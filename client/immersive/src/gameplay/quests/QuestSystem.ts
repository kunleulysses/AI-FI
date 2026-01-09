import { eventBus } from '../../core/events/EventBus';
import type { QuestState } from './types';
import { QuestLoader } from './QuestLoader';
import { worldState } from '../../network/WorldStateService';
import type { ConsciousnessSnapshot, PlayerQuestProgressRow } from '../../network/types';

export class QuestSystem {
  private state: QuestState | null = null;
  private availableQuests: Set<string> = new Set(['tutorial', 'attunement_basic']); // Start with tutorial + basic quest
  private serverSnapshots = new Map<string, PlayerQuestProgressRow>();

  constructor() {
    // Listen for consciousness-driven quest unlocks
    eventBus.on('quests:unlocked', ({ quests }) => {
      quests.forEach(id => {
        this.availableQuests.add(id);
        console.log(`[QuestSystem] ✨ Quest unlocked: ${id}`);
      });
    });

    // Listen for quest locks (consciousness dropped below threshold)
    eventBus.on('quests:locked', ({ quests }) => {
      quests.forEach(id => {
        this.availableQuests.delete(id);
        console.log(`[QuestSystem] 🔒 Quest locked: ${id}`);
      });
    });

    // Listen for consciousness updates to check objective progress
    eventBus.on('consciousness:update', (snapshot) => {
      this.updateConsciousnessObjectives(snapshot);
    });

    // Listen for dialogue actions (e.g. requesting skybox)
    eventBus.on('dialogue:action', (action: string) => {
      console.log(`[QuestSystem] 🗣️ Dialogue action: ${action}`);
      this.advance(action);
    });

    eventBus.on('player:quests', ({ quests }) => {
      this.syncFromServer(quests);
    });

    // Listen for player movement to check location-based objectives
    eventBus.on('player:moved', ({ position }) => {
      this.checkLocationObjectives(position);
    });
  }

  async load(questId: string) {
    try {
      this.state = await QuestLoader.load(questId);
      this.applyServerSnapshot(questId);
      this.broadcast();
    } catch (error) {
      console.error(`[QuestSystem] Failed to load quest ${questId}`, error);
    }
  }

  advance(target: string) {
    if (!this.state) return;
    const objective = this.state.objectives.find((obj) => obj.target === target);
    if (!objective || objective.required === undefined) return;
    if (typeof objective.current !== 'number') {
      objective.current = 0;
    }
    if (objective.current >= objective.required) return;
    objective.current += 1;
    this.broadcast();
  }

  /**
   * Update consciousness-driven objectives based on current consciousness state
   */
  private updateConsciousnessObjectives(snapshot: ConsciousnessSnapshot) {
    if (!this.state) return;

    let updated = false;
    this.state.objectives.forEach(obj => {
      if (obj.consciousnessGoal) {
        const currentValue = this.getMetricValue(snapshot, obj.consciousnessGoal);
        obj.consciousnessGoal.currentValue = currentValue;

        // Check if objective is complete
        if (currentValue >= obj.consciousnessGoal.threshold) {
          console.log(`[QuestSystem] 🎯 Consciousness objective "${obj.id}" complete!`);
        }
        updated = true;
      }
    });

    if (updated) {
      this.broadcast();
    }
  }

  /**
   * Extract metric value from consciousness snapshot
   */
  private getMetricValue(snapshot: ConsciousnessSnapshot, goal: NonNullable<QuestState['objectives'][0]['consciousnessGoal']>): number {
    switch (goal.type) {
      case 'hologram':
        return snapshot.hologram?.fidelity ?? 0;
      case 'sigil':
        return snapshot.sigilDNA?.integration ?? 0;
      case 'memory':
        return snapshot.spiralMemory?.coherence ?? 0;
      case 'kairos':
        return snapshot.kairos.coherence ?? 0;
      default:
        return 0;
    }
  }

  /**
   * Check if player position satisfies any movement objectives
   */
  private checkLocationObjectives(position: { x: number; y: number; z: number }) {
    if (!this.state) return;

    this.state.objectives.forEach(obj => {
      if (obj.type === 'movement' && obj.target) {
        // Simple zone checking logic
        // In a real game, this would use a proper ZoneManager or bounding boxes
        let matched = false;

        if (obj.target === 'north' && position.z < -50) matched = true;
        if (obj.target === 'south' && position.z > 50) matched = true;
        if (obj.target === 'east' && position.x > 50) matched = true;
        if (obj.target === 'west' && position.x < -50) matched = true;
        if (obj.target === 'monolith_valley' && Math.abs(position.x) < 20 && Math.abs(position.z) < 20) matched = true;

        if (matched) {
          this.advance(obj.target);
        }
      }
    });
  }

  private broadcast() {
    if (!this.state) return;
    const snapshot: QuestState = JSON.parse(JSON.stringify(this.state));
    eventBus.emit('quest:update', snapshot);
    void worldState.saveQuestState(snapshot);
  }

  getAvailableQuests(): string[] {
    return Array.from(this.availableQuests);
  }

  private syncFromServer(records: PlayerQuestProgressRow[]) {
    let updated = false;
    records.forEach((record) => {
      this.serverSnapshots.set(record.questId, record);
      if (record.status !== 'locked') {
        this.availableQuests.add(record.questId);
      }
      if (this.state?.id === record.questId) {
        updated = this.applyServerSnapshot(record.questId) || updated;
      }
    });
    if (updated) {
      this.broadcast();
    }
  }

  private applyServerSnapshot(questId: string): boolean {
    const snapshot = this.serverSnapshots.get(questId);
    if (!snapshot || !this.state || this.state.id !== questId) return false;
    if (Array.isArray(snapshot.objectives) && snapshot.objectives.length > 0) {
      snapshot.objectives.forEach((remote) => {
        const local = this.state?.objectives.find((obj) => obj.id === remote.id);
        if (local) {
          local.current = remote.current ?? local.current ?? 0;
          if (remote.required !== undefined) {
            local.required = remote.required;
          }
          if (remote.target) {
            local.target = remote.target;
          }
        }
      });
    }
    if (snapshot.completedAt) {
      this.state.completedAt = new Date(snapshot.completedAt).getTime();
    }
    return true;
  }
}

export const questSystem = new QuestSystem();
