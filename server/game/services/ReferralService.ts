import { and, eq, sql } from 'drizzle-orm';
import { db } from '../../db';
import {
  playerQuestProgress,
  questDefinitions,
  referralClaims,
  referralCodes
} from '@shared/schema';
import type { ConsciousnessSnapshot } from '../types/ConsciousnessSnapshot';
import { DEFAULT_PLAYER_ID } from '../constants';

export const REFERRAL_QUEST_ID = 'referral_awakening';
export const DEFAULT_REFERRAL_CODE = 'AION-REFERRAL-10';

type RedemptionResult =
  | { success: true; code: string; rewardCredits: number }
  | { success: false; reason: string };

class ReferralService {
  async seedDefaults() {
    const normalizedCode = DEFAULT_REFERRAL_CODE;
    const [existing] = await db
      .select()
      .from(referralCodes)
      .where(eq(referralCodes.code, normalizedCode))
      .limit(1);

    if (!existing) {
      await db.insert(referralCodes).values({
        code: normalizedCode,
        rewardCredits: 1000,
        description: 'Founders invite — claim your $10 resonance credit',
        isActive: true,
        maxUses: 1000
      });
      console.log(`[Referral] Seeded default code ${normalizedCode}`);
    }
  }

  async redeem(
    rawCode: string,
    playerId: string = DEFAULT_PLAYER_ID,
    consciousness: ConsciousnessSnapshot | null
  ): Promise<RedemptionResult> {
    const code = rawCode?.trim().toUpperCase();
    if (!code) {
      return { success: false, reason: 'Missing code' };
    }

    const [existing] = await db
      .select()
      .from(referralCodes)
      .where(eq(referralCodes.code, code))
      .limit(1);

    if (!existing) {
      return { success: false, reason: 'Code not found' };
    }
    if (!existing.isActive) {
      return { success: false, reason: 'Code is inactive' };
    }
    if (existing.maxUses !== null && existing.maxUses !== undefined && existing.uses >= existing.maxUses) {
      return { success: false, reason: 'Code has been fully claimed' };
    }

    const [alreadyClaimed] = await db
      .select()
      .from(referralClaims)
      .where(
        and(
          eq(referralClaims.playerId, playerId),
          eq(referralClaims.code, code)
        )
      )
      .limit(1);

    if (alreadyClaimed) {
      return { success: false, reason: 'You already claimed this code' };
    }

    const rewardCredits = existing.rewardCredits ?? 1000;

    await db.insert(referralClaims).values({
      playerId,
      code,
      rewardCredits,
      notes: 'Referral redemption'
    });

    await db
      .update(referralCodes)
      .set({
        uses: sql`${referralCodes.uses} + 1`
      })
      .where(eq(referralCodes.code, code));

    await this.ensureQuestDefinition();
    await this.markQuestCompleted(playerId, rewardCredits, consciousness);

    return { success: true, code, rewardCredits };
  }

  private async ensureQuestDefinition() {
    const [existing] = await db
      .select()
      .from(questDefinitions)
      .where(eq(questDefinitions.id, REFERRAL_QUEST_ID))
      .limit(1);

    if (!existing) {
      await db.insert(questDefinitions).values({
        id: REFERRAL_QUEST_ID,
        title: 'Referral Awakening',
        description: 'Claim a founder invite and let the currents gift you resonance credits.',
        objectives: [
          {
            id: 'redeem_referral',
            description: 'Redeem a referral code and accept the gift.',
            required: 1,
            current: 0
          }
        ],
        rewards: [
          { type: 'credits', amount: 10, unit: 'USD', flavor: 'Resonance credit' }
        ]
      });
      console.log('[Referral] Seeded referral quest definition.');
    }
  }

  private async markQuestCompleted(
    playerId: string,
    rewardCredits: number,
    consciousness: ConsciousnessSnapshot | null
  ) {
    const now = new Date();
    const objectives = [
      {
        id: 'redeem_referral',
        description: 'Redeem a referral code and accept the gift.',
        required: 1,
        current: 1
      }
    ];

    const [existing] = await db
      .select()
      .from(playerQuestProgress)
      .where(
        and(
          eq(playerQuestProgress.playerId, playerId),
          eq(playerQuestProgress.questId, REFERRAL_QUEST_ID)
        )
      )
      .limit(1);

    if (existing) {
      await db
        .update(playerQuestProgress)
        .set({
          status: 'completed',
          objectives,
          completedAt: now,
          updatedAt: now,
          consciousnessSnapshot: (consciousness as any) ?? existing.consciousnessSnapshot
        })
        .where(eq(playerQuestProgress.id, existing.id));
    } else {
      await db.insert(playerQuestProgress).values({
        playerId,
        questId: REFERRAL_QUEST_ID,
        status: 'completed',
        objectives,
        unlockedAt: now,
        completedAt: now,
        consciousnessSnapshot: consciousness as any
      });
    }

    console.log(`[Referral] Marked referral quest completed for ${playerId} (+${rewardCredits} credits).`);
  }
}

export const referralService = new ReferralService();
