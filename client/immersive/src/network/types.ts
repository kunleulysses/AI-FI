import type { QuestState } from '../gameplay/quests/types';

export interface SpiralMemory {
    id: string;
    timestamp: number;
    coherence: number; // 0.0 to 1.0
    echoes: string[]; // IDs of past events/memories
}

export interface ConsciousnessSnapshot {
    hologram: {
        success: boolean;
        fidelity: number;
        realityLevel: number;
        projectionType: string;
        mood: string;
        mode?: string;
        timestamp: number;
        enhancements: string[];
    } | null;
    sigilDNA: {
        id: string;
        sequence: string;
        evolutionaryPotential: number;
        healingScore: number;
        integration: number;
        createdAt: number;
    } | null;
    spiralMemory: SpiralMemory | null;
    kairos: {
        breath: number;
        phase: string;
        coherence: number;
    };
}

export interface WorldState {
    topologyId: string;
    cycle: number; // Current time cycle
    actStage?: 'PROLOGUE' | 'ACT_I';
    memory: SpiralMemory;
    globalFlags: Record<string, boolean>;
    consciousness: ConsciousnessSnapshot;
}

export interface QuestPayload {
    questId: string;
    state: QuestState;
    timestamp: number;
}

export interface PlayerQuestProgressRow {
    id: number;
    questId: string;
    status: 'locked' | 'unlocked' | 'active' | 'completed';
    objectives: QuestState['objectives'] | null;
    unlockedAt?: string | null;
    completedAt?: string | null;
    updatedAt?: string | null;
}

export interface PlayerQuestListResponse {
    playerId: string;
    quests: PlayerQuestProgressRow[];
}

export interface AmbientEventPayload {
    id: string;
    title: string;
    description: string;
    instanceId: string;
    expiresAt: number;
    location?: {
        x: number;
        y: number;
        z: number;
        zone?: string;
        label?: string;
    };
    reward?: {
        type: 'alignment';
        currentId: string;
        amount: number;
        description: string;
    };
}

export interface NetworkResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export type RealtimeMessage =
    | { type: 'world:update'; payload: WorldState }
    | { type: 'quest:update'; payload: QuestPayload }
    | { type: 'quests:unlocked'; payload: { playerId?: string; quests: string[] } }
    | { type: 'quests:locked'; payload: { playerId?: string; quests: string[] } }
    | { type: 'player:joined'; payload: { id: string; position: { x: number; y: number; z: number } } }
    | { type: 'player:moved'; payload: { id: string; position: { x: number; y: number; z: number } } }
    | { type: 'player:left'; payload: { id: string } }
    | { type: 'player:identity'; payload: { id: string } }
    | { type: 'sigil:dna'; payload: { sequence: string; resonance: number } }
    | { type: 'spiral:memory'; payload: SpiralMemory }
    | { type: 'consciousness:update'; payload: ConsciousnessSnapshot }
    | { type: 'ambient:event'; payload: AmbientEventPayload }
    | { type: 'ambient:event:resolved'; payload: { instanceId: string } }
    | { type: 'world:scar_added'; payload: { id: string; location: { x: number; y: number; z: number }; type: string; severity: number } };

export interface NpcDialogueResponse {
    npcId: string;
    npcName: string;
    mood: string;
    lines: string[];
}
