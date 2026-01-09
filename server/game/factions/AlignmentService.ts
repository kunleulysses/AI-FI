import { db } from '../../db';
import { playerCurrentAlignment } from '@shared/schema';
import { eq, and } from 'drizzle-orm';
import type { CurrentId } from './currents';
import { DEFAULT_PLAYER_ID } from '../constants';

export class AlignmentService {
  async adjustAlignment(currentId: CurrentId, delta: number, playerId = DEFAULT_PLAYER_ID) {
    const [existing] = await db
      .select()
      .from(playerCurrentAlignment)
      .where(
        and(
          eq(playerCurrentAlignment.playerId, playerId),
          eq(playerCurrentAlignment.currentId, currentId)
        )
      )
      .limit(1);

    const nextScore = Math.max(-100, Math.min(100, (existing?.score ?? 0) + delta));

    if (existing) {
      await db
        .update(playerCurrentAlignment)
        .set({ score: nextScore, updatedAt: new Date() })
        .where(eq(playerCurrentAlignment.id, existing.id));
    } else {
      await db.insert(playerCurrentAlignment).values({
        playerId,
        currentId,
        score: nextScore
      });
    }
  }

  async getAlignments(playerId = DEFAULT_PLAYER_ID) {
    return await db
      .select()
      .from(playerCurrentAlignment)
      .where(eq(playerCurrentAlignment.playerId, playerId));
  }

  async getAlignmentScore(currentId: CurrentId, playerId = DEFAULT_PLAYER_ID): Promise<number> {
    const [existing] = await db
      .select()
      .from(playerCurrentAlignment)
      .where(
        and(
          eq(playerCurrentAlignment.playerId, playerId),
          eq(playerCurrentAlignment.currentId, currentId)
        )
      )
      .limit(1);
    return existing?.score ?? 0;
  }
}

export const alignmentService = new AlignmentService();
