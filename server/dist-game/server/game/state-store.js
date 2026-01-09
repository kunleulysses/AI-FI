import { db } from '../db';
import { gameWorldStates } from '@shared/schema';
import { eq } from 'drizzle-orm';
const DEFAULT_STATE = {
    quests: {},
    world: {
        topologyId: 'genesis_valley',
        cycle: 1,
        memory: {
            id: 'spiral_001',
            timestamp: Date.now(),
            coherence: 0.6,
            echoes: ['Cycle 1 initiated: Genesis Valley awakens']
        },
        globalFlags: {},
        consciousness: {
            hologram: null,
            sigilDNA: null,
            spiralMemory: null,
            kairos: {
                breath: 0,
                phase: 'inhale',
                coherence: 0.6
            }
        }
    }
};
export class GameStateStore {
    constructor() {
        this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        this.initialized = false;
    }
    async initialize() {
        if (this.initialized)
            return;
        try {
            const [record] = await db
                .select()
                .from(gameWorldStates)
                .where(eq(gameWorldStates.key, 'global'))
                .limit(1);
            if (record) {
                this.state = this.validateState(record.data);
                this.state.world.memory.timestamp = Date.now();
            }
            else {
                await this.persist();
            }
        }
        catch (error) {
            console.warn('[GameStateStore] Failed to load state from DB:', error);
        }
        this.initialized = true;
    }
    getWorldState() {
        return this.state.world;
    }
    updateWorldState(partial) {
        this.state.world = { ...this.state.world, ...partial };
        if (partial.memory) {
            this.state.world.memory = { ...this.state.world.memory, ...partial.memory };
        }
        if (partial.consciousness) {
            this.state.world.consciousness = {
                ...this.state.world.consciousness,
                ...partial.consciousness,
                kairos: {
                    ...this.state.world.consciousness.kairos,
                    ...partial.consciousness.kairos
                }
            };
        }
        this.persist();
    }
    updateConsciousnessState(consciousness) {
        this.state.world.consciousness = {
            ...this.state.world.consciousness,
            ...consciousness,
            kairos: {
                ...this.state.world.consciousness.kairos,
                ...(consciousness.kairos ?? {})
            }
        };
        this.persist();
    }
    getQuest(questId) {
        return this.state.quests[questId];
    }
    getQuestSummaries() {
        return Object.values(this.state.quests);
    }
    async saveQuestProgress(payload) {
        const existing = this.state.quests[payload.questId] ??
            {
                questId: payload.questId,
                state: payload.state,
                timestamp: payload.timestamp,
                history: []
            };
        existing.state = payload.state;
        existing.timestamp = payload.timestamp;
        existing.history.push({
            timestamp: payload.timestamp,
            state: payload.state
        });
        if (existing.history.length > 32) {
            existing.history.shift();
        }
        this.state.quests[payload.questId] = existing;
        this.applyQuestResonance(payload);
        await this.persist();
        return existing;
    }
    applyQuestResonance(payload) {
        const { state } = payload;
        const totalRequired = state.objectives.reduce((sum, obj) => sum + (obj.required ?? 0), 0) || 1;
        const currentProgress = state.objectives.reduce((sum, obj) => sum + Math.min(obj.current ?? 0, obj.required ?? 0), 0);
        const ratio = Math.min(1, Math.max(0, currentProgress / totalRequired));
        const world = this.state.world;
        world.cycle += 1;
        world.memory.timestamp = payload.timestamp;
        world.memory.coherence = parseFloat((0.35 + ratio * 0.6).toFixed(3));
        world.memory.id = `spiral_${world.cycle.toString().padStart(3, '0')}`;
        const percent = Math.round(ratio * 100);
        const echo = `Cycle ${world.cycle}: ${state.title} ${percent}% aligned`;
        world.memory.echoes.push(echo);
        if (world.memory.echoes.length > 12) {
            world.memory.echoes.splice(0, world.memory.echoes.length - 12);
        }
        world.globalFlags[state.id] = ratio >= 1;
    }
    validateState(raw) {
        if (!raw || typeof raw !== 'object')
            return JSON.parse(JSON.stringify(DEFAULT_STATE));
        if (!raw.world || typeof raw.world !== 'object') {
            raw.world = JSON.parse(JSON.stringify(DEFAULT_STATE.world));
        }
        if (!raw.world.consciousness) {
            raw.world.consciousness = JSON.parse(JSON.stringify(DEFAULT_STATE.world.consciousness));
        }
        if (!Array.isArray(raw.world.memory?.echoes)) {
            raw.world.memory.echoes = [];
        }
        if (!raw.quests || typeof raw.quests !== 'object') {
            raw.quests = {};
        }
        return raw;
    }
    async persist() {
        try {
            await db
                .insert(gameWorldStates)
                .values({
                key: 'global',
                data: this.state,
                updatedAt: new Date()
            })
                .onConflictDoUpdate({
                target: gameWorldStates.key,
                set: {
                    data: this.state,
                    updatedAt: new Date()
                }
            });
        }
        catch (error) {
            console.error('[GameStateStore] Failed to persist state:', error);
        }
    }
}
export const gameStateStore = new GameStateStore();
