import { gameStateStore } from '../state-store';
import { db } from '../../db';
import { playerQuestProgress, playerCurrentAlignment } from '@shared/schema';
import { eq, desc } from 'drizzle-orm';
import type { ConsciousnessSnapshot } from '../types/ConsciousnessSnapshot';

export interface WorldTelemetry {
    consciousness: ConsciousnessSnapshot;
    globalFlags: Record<string, boolean>;
    activeBiomes: {
        regionId: string;
        activityLevel: number; // 0-1
        dominantAlignment: string | null;
    }[];
    recentEvents: {
        type: string;
        count: number;
    }[];
    actStage: string;
}

export class WorldTelemetryService {

    async getTelemetry(): Promise<WorldTelemetry> {
        const world = gameStateStore.getWorldState();

        // In a real implementation, we would query player location logs to determine active biomes.
        // For now, we'll simulate activity based on quest progress.
        const activeBiomes = await this.calculateBiomeActivity();

        // Get recent significant events (e.g. quest completions in last hour)
        const recentEvents = await this.getRecentEvents();

        return {
            consciousness: world.consciousness,
            globalFlags: world.globalFlags,
            activeBiomes,
            recentEvents,
            actStage: world.actStage || 'PROLOGUE'
        };
    }

    private async calculateBiomeActivity() {
        // Mock implementation: Sanctuary is always active
        return [
            {
                regionId: 'sanctuary_hub',
                activityLevel: 0.8,
                dominantAlignment: 'luminant_chorus'
            },
            {
                regionId: 'east_grove',
                activityLevel: 0.3,
                dominantAlignment: null
            }
        ];
    }

    private async getRecentEvents() {
        // Count recent quest completions
        const completions = await db
            .select()
            .from(playerQuestProgress)
            .where(eq(playerQuestProgress.status, 'completed'))
            .limit(50);

        return [
            { type: 'quest_completion', count: completions.length }
        ];
    }
}

export const worldTelemetryService = new WorldTelemetryService();
