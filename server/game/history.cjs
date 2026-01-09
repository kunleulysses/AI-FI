const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');

class SpiralHistoryManager {
    constructor(worldManager) {
        this.world = worldManager;
        this.history = []; // Local cache of recent history
    }

    async initialize() {
        console.log('🌀 AION: Initializing Spiral History...');

        // Listen for major world events to trigger a memory save
        ConsciousnessEventBus.on('game:world:event', async (event) => {
            await this.saveWorldState(event);
        });
    }

    async saveWorldState(triggerEvent = {}) {
        if (!AgnesDenesIntegrationLayer.rsms) return;

        const state = this.world.getSummary();
        const memory = {
            type: 'AION_WORLD_STATE',
            content: JSON.stringify(state),
            timestamp: Date.now(),
            tags: ['game_history', triggerEvent.type || 'world_update'],
            metadata: triggerEvent || {},
            resonance: 1.0 // High resonance for direct world states
        };

    if (this._lastAionSave && Date.now() - this._lastAionSave < 30000) return; this._lastAionSave = Date.now();
        console.log('🌀 AION: Saving World State to Spiral Memory...');
        await AgnesDenesIntegrationLayer.rsms.storeMemory(memory);

        this.history.push({
            timestamp: memory.timestamp,
            event: triggerEvent.type || 'world_update',
            details: triggerEvent,
            snapshot: state
        });

        if (this.history.length > 200) {
            this.history.shift();
        }
    }

    async timeTravel(targetCycle) {
        console.log(`⏳ AION: Attempting Time Travel to Cycle ${targetCycle}...`);

        if (!AgnesDenesIntegrationLayer.rsms) {
            console.warn('⚠️ AION: Spiral Memory not available for Time Travel.');
            return null;
        }

        // Use Resonance Recall to find the closest memory to the target cycle
        // We construct a "probe" memory representing the target time
        const probe = {
            content: `Cycle ${targetCycle}`,
            tags: ['game_history', 'world_state']
        };

        const memories = await AgnesDenesIntegrationLayer.rsms.recallByResonance(probe, 0.8);

        if (memories && memories.length > 0) {
            const bestMatch = memories[0];
            console.log(`✅ AION: Found Timeline Resonance: ${bestMatch.id}`);
            return JSON.parse(bestMatch.content);
        } else {
            console.log('❌ AION: No resonant timeline found.');
            return null;
        }
    }

    getRecentHistory(limit = 20) {
        return this.history.slice(Math.max(0, this.history.length - limit));
    }

    async resonanceRecall(query = {}) {
        if (!AgnesDenesIntegrationLayer.rsms) return null;
        if (query.mode === 'artifact') {
            return this.recallArtifact(query);
        }
        if (query.mode === 'lineage') {
            return this.recallLineage(query);
        }

        const probe = {
            content: query.intent || query.resource || 'world_state',
            type: query.type || 'world_state',
            tags: ['game_history', 'world_state']
        };
        if (query.type) probe.tags.push(query.type);

        const memories = await AgnesDenesIntegrationLayer.rsms.recallByResonance(probe);
        if (!memories || memories.length === 0) {
            return null;
        }

        const best = memories[0].memory || memories[0];
        let snapshot = null;
        try {
            snapshot = best.data?.content ? JSON.parse(best.data.content) : JSON.parse(best.content || '{}');
        } catch (err) {
            snapshot = best.data || null;
        }

        return {
            timestamp: best.lastRecalled || best.created,
            resonance: memories[0].resonance || 0,
            snapshot,
            metadata: best.data || {}
        };
    }

    async recallArtifact(query = {}) {
        if (!AgnesDenesIntegrationLayer.rsms) return null;
        const probe = {
            content: query.artifactId || query.nodeId || query.intent || 'artifact',
            tags: ['game_history', 'artifact']
        };

        const memories = await AgnesDenesIntegrationLayer.rsms.recallByResonance(probe);
        if (!memories || memories.length === 0) return null;

        const memory = memories[0].memory || memories[0];
        const artifact = memory.content ? JSON.parse(memory.content) : memory.data || null;
        return {
            resonance: memories[0].resonance || 0,
            artifact
        };
    }

    async recallLineage(query = {}) {
        if (!AgnesDenesIntegrationLayer.rsms) return null;
        const probe = {
            content: query.lineageId || query.intent || 'lineage',
            tags: ['game_history', 'lineage']
        };
        const memories = await AgnesDenesIntegrationLayer.rsms.recallByResonance(probe);
        if (!memories || memories.length === 0) return null;

        const memory = memories[0].memory || memories[0];
        const lineage = memory.content ? JSON.parse(memory.content) : memory.data || null;
        return {
            resonance: memories[0].resonance || 0,
            lineage
        };
    }

    async getArtifactsByNodeId(nodeId) {
        if (!AgnesDenesIntegrationLayer.rsms || !nodeId) return [];

        console.log(`🔍 AION: Searching for artifacts at node ${nodeId}...`);

        const probe = {
            content: nodeId,
            tags: ['game_history', 'artifact', nodeId]
        };

        const memories = await AgnesDenesIntegrationLayer.rsms.recallByResonance(probe, 0.9); // High resonance threshold

        if (!memories || memories.length === 0) return [];

        return memories.map(m => {
            const mem = m.memory || m;
            const artifact = mem.content ? JSON.parse(mem.content) : mem.data || null;
            return {
                resonance: m.resonance || 0,
                artifact,
                timestamp: mem.timestamp || Date.now()
            };
        });
    }
}

module.exports = SpiralHistoryManager;
