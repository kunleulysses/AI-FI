import { db } from '../../db';
import { questDefinitions, questUnlockRequirements, playerQuestProgress } from '@shared/schema';
import { eq, and } from 'drizzle-orm';
import type { ConsciousnessSnapshot } from '../types/ConsciousnessSnapshot';
import { DEFAULT_PLAYER_ID } from '../constants';

interface UnlockRequirements {
    minHologramFidelity?: number;
    minSigilIntegration?: number;
    minMemoryCoherence?: number;
    requiredBreathPhase?: string;
    minBreath?: number;
}

export class QuestUnlockService {
    /**
     * Check all quests for a player and unlock/lock based on consciousness state
     */
  async checkUnlocks(playerId: string = DEFAULT_PLAYER_ID, consciousness: ConsciousnessSnapshot): Promise<{
        unlocked: string[];
        locked: string[];
    }> {
        const allQuests = await db.select().from(questDefinitions);
        const unlocked: string[] = [];
        const locked: string[] = [];

        for (const quest of allQuests) {
            const requirements = await this.getRequirements(quest.id);
            const currentProgress = await this.getProgress(playerId, quest.id);

            const meetsRequirements = this.meetsRequirements(consciousness, requirements);
            const currentStatus = currentProgress?.status || 'locked';

            // Auto-unlock if requirements met
            if (meetsRequirements && currentStatus === 'locked') {
                await this.unlockQuest(playerId, quest.id, consciousness);
                unlocked.push(quest.id);
            }

            // Auto-lock if requirements no longer met (except completed quests)
            else if (!meetsRequirements && ['unlocked', 'active'].includes(currentStatus)) {
                await this.lockQuest(playerId, quest.id);
                locked.push(quest.id);
            }
        }

        return { unlocked, locked };
    }

    /**
     * Get unlock requirements for a quest
     */
  private async getRequirements(questId: string): Promise<UnlockRequirements | null> {
        const [requirements] = await db
            .select()
            .from(questUnlockRequirements)
            .where(eq(questUnlockRequirements.questId, questId))
            .limit(1);

        if (!requirements) return null;

        return {
            minHologramFidelity: requirements.minHologramFidelity ?? undefined,
            minSigilIntegration: requirements.minSigilIntegration ?? undefined,
            minMemoryCoherence: requirements.minMemoryCoherence ?? undefined,
            requiredBreathPhase: requirements.requiredBreathPhase ?? undefined,
            minBreath: requirements.minBreath ?? undefined
        };
    }

    /**
     * Get player's progress for a quest
     */
  async getProgress(playerId: string = DEFAULT_PLAYER_ID, questId: string) {
        const [progress] = await db
            .select()
            .from(playerQuestProgress)
            .where(
                and(
                    eq(playerQuestProgress.playerId, playerId),
                    eq(playerQuestProgress.questId, questId)
                )
            )
            .limit(1);

        return progress;
    }

    /**
     * Check if consciousness meets requirements
     */
    private meetsRequirements(consciousness: ConsciousnessSnapshot, reqs: UnlockRequirements | null): boolean {
        // No requirements = always unlocked
        if (!reqs) return true;

        // Check hologram fidelity
        if (reqs.minHologramFidelity !== undefined) {
            const fidelity = consciousness.hologram?.fidelity ?? 0;
            if (fidelity < reqs.minHologramFidelity) return false;
        }

        // Check sigil integration
        if (reqs.minSigilIntegration !== undefined) {
            const integration = consciousness.sigilDNA?.integration ?? 0;
            if (integration < reqs.minSigilIntegration) return false;
        }

        // Check memory coherence
        if (reqs.minMemoryCoherence !== undefined) {
            const coherence = consciousness.spiralMemory?.resonanceScore ?? 0;
            if (coherence < reqs.minMemoryCoherence) return false;
        }

        // Check breath phase
        if (reqs.requiredBreathPhase !== undefined) {
            if (consciousness.kairos.phase !== reqs.requiredBreathPhase) return false;
        }

        // Check minimum breath count
        if (reqs.minBreath !== undefined) {
            if (consciousness.kairos.breath < reqs.minBreath) return false;
        }

        return true;
    }

    /**
     * Unlock a quest for a player
     */
  async forceUnlock(playerId: string = DEFAULT_PLAYER_ID, questId: string, consciousness: ConsciousnessSnapshot) {
    await this.unlockQuest(playerId, questId, consciousness);
  }

  private async unlockQuest(playerId: string, questId: string, consciousness: ConsciousnessSnapshot) {
        const [quest] = await db.select().from(questDefinitions).where(eq(questDefinitions.id, questId)).limit(1);
        if (!quest) return;

        const existing = await this.getProgress(playerId, questId);

        if (existing) {
            // Update existing record
            await db
                .update(playerQuestProgress)
                .set({
                    status: 'unlocked',
                    unlockedAt: new Date(),
                    consciousnessSnapshot: consciousness as any,
                    updatedAt: new Date()
                })
                .where(eq(playerQuestProgress.id, existing.id));
        } else {
            // Create new record
            await db.insert(playerQuestProgress).values({
                playerId,
                questId,
                status: 'unlocked',
                objectives: quest.objectives as any,
                unlockedAt: new Date(),
                consciousnessSnapshot: consciousness as any
            });
        }

        console.log(`[QuestUnlock] ✨ Unlocked quest "${questId}" for player ${playerId}`);
    }

    /**
     * Lock a quest for a player
     */
  private async lockQuest(playerId: string, questId: string) {
        const existing = await this.getProgress(playerId, questId);
        if (!existing) return;

        await db
            .update(playerQuestProgress)
            .set({
                status: 'locked',
                updatedAt: new Date()
            })
            .where(eq(playerQuestProgress.id, existing.id));

        console.log(`[QuestUnlock] 🔒 Locked quest "${questId}" for player ${playerId}`);
    }

    /**
     * Get all quests for a player with their status
     */
  async getPlayerQuests(playerId: string) {
    return await db
      .select()
      .from(playerQuestProgress)
      .where(eq(playerQuestProgress.playerId, playerId));
  }

  async completeQuest(playerId: string = DEFAULT_PLAYER_ID, questId: string, consciousness: ConsciousnessSnapshot) {
    const existing = await this.getProgress(playerId, questId);
    if (!existing || existing.status === 'completed') return false;

    await db
      .update(playerQuestProgress)
      .set({
        status: 'completed',
        completedAt: new Date(),
        consciousnessSnapshot: consciousness as any,
        updatedAt: new Date()
      })
      .where(eq(playerQuestProgress.id, existing.id));
    return true;
  }
}

export const questUnlockService = new QuestUnlockService();
