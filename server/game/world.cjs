const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');

class WorldManager {
    constructor() {
        this.nodes = new Map(); // The Graph
        this.currentCycle = 0;
    }

    async initialize() {
        console.log('🌍 AION: Generating Topological World...');

        // Use the backend Reality Mesh to generate the initial world graph
        // If TopologicalRealityMesh is available via the integration layer
        if (AgnesDenesIntegrationLayer.realityMesh) {
            // Create a seed node
            const seed = await AgnesDenesIntegrationLayer.realityMesh.generateNode(
                'Genesis Point',
                'origin'
            );
            this.nodes.set(seed.id, seed);
            console.log(`🌍 AION: World Seeded at ${seed.id}`);
        } else {
            console.warn('⚠️ AION: TopologicalRealityMesh not ready, using fallback world.');
        }
    }

    onInhale(intensity) {
        // During Inhale (Creation), new paths might open
        // Probability of generating a new node increases with intensity
        if (Math.random() < Math.max(0.01, intensity * 0.1)) {
            this.expandWorld(intensity);
        }
    }

    onExhale(intensity) {
        // During Exhale (Destruction), weak paths might collapse
        // Entropy increases
        if (Math.random() < intensity * 0.05) {
            this.contractWorld();
        }
    }

    expandWorld(intensity = 0.3) {
        console.log('🌍 AION: The World Expands...');

        let node;
        if (AgnesDenesIntegrationLayer.realityMesh) {
            const seed = `Coherence_${Date.now()}`;
            const generated = AgnesDenesIntegrationLayer.realityMesh.generateNode(seed, 'coherence');
            node = {
                ...generated,
                cycle: this.currentCycle,
                intensity
            };
        } else {
            const nodeId = `node_${Date.now()}`;
            node = {
                id: nodeId,
                label: `Spiral Node ${this.nodes.size + 1}`,
                cycle: this.currentCycle,
                intensity,
                connections: []
            };
        }

        this.nodes.set(node.id, node);

        ConsciousnessEventBus.emit('game:world:event', {
            type: 'world_expand',
            nodeId: node.id,
            intensity
        });

        return node;
    }

    contractWorld() {
        if (this.nodes.size <= 1) return;
        const iterator = this.nodes.keys();
        const firstKey = iterator.next().value;
        if (!firstKey) return;
        this.nodes.delete(firstKey);
        console.log('🌍 AION: Entropy claims a node...');

        ConsciousnessEventBus.emit('game:world:event', {
            type: 'world_contract',
            nodeId: firstKey
        });
    }

    getSummary() {
        const meshNodes = AgnesDenesIntegrationLayer.realityMesh
            ? Array.from(AgnesDenesIntegrationLayer.realityMesh.nodes.values()).map(node => ({
                id: node.id,
                type: node.type,
                geometry: node.geometry,
                transform: node.transform,
                resonance: node.resonance
            }))
            : Array.from(this.nodes.values());

        return {
            nodeCount: meshNodes.length,
            cycle: this.currentCycle,
            nodes: meshNodes
        };
    }
}

module.exports = WorldManager;
