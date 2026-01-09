/**
 * Reality Bridge
 * Maps consciousness state to Sacred Geometry via TopologicalRealityMesh.
 * "The Mind becomes visible."
 */

const path = require('path');
const SERVER_DIR = path.join(__dirname, '../../server');

let SelfAwarenessFeedbackLoop;
let TopologicalRealityMesh;

try {
    SelfAwarenessFeedbackLoop = require(path.join(SERVER_DIR, 'self-awareness-feedback-loop.cjs'));
    TopologicalRealityMesh = require(path.join(SERVER_DIR, 'consciousness/reality/TopologicalRealityMesh.cjs'));
} catch (error) {
    console.warn('[RealityBridge] Failed to load dependencies:', error.message);
}

class RealityBridge {
    constructor() {
        this.safl = null;
        this.mesh = null;
        this.isActive = false;
        this.currentReality = null;
    }

    async initialize() {
        if (SelfAwarenessFeedbackLoop && TopologicalRealityMesh) {
            try {
                this.safl = new SelfAwarenessFeedbackLoop();
                this.safl.initialize();

                this.mesh = new TopologicalRealityMesh();

                console.log('🌌 [RealityBridge] Mind-to-Geometry Mapping: ACTIVE');
                this.isActive = true;

                // Generate initial reality
                this.updateReality();
            } catch (e) {
                console.error('Failed to init Reality Bridge:', e);
            }
        }
    }

    /**
     * Update the reality mesh based on current consciousness state.
     */
    updateReality() {
        if (!this.safl || !this.mesh) return null;

        const awarenessState = this.safl.generateAwarenessState();
        const quality = awarenessState.awarenessQuality;

        // Map consciousness qualities to geometric properties
        const coherence = quality.coherence || 0.5;
        const clarity = quality.clarity || 0.5;
        const depth = quality.depth || 0.5;

        // Morph topology based on coherence
        this.mesh.morphTopology(coherence);

        // Generate nodes based on consciousness level
        const nodeCount = Math.floor(awarenessState.consciousnessLevel * 10) + 3;
        const nodes = [];

        for (let i = 0; i < nodeCount; i++) {
            const seed = Math.floor(clarity * depth * 1000) + i;
            const node = this.mesh.generateNode(seed, 'consciousness-fragment');

            // Add consciousness data to node
            node.consciousnessData = {
                clarity: clarity,
                coherence: coherence,
                depth: depth,
                experience: awarenessState.subjectiveExperience?.experienceLabel || 'processing'
            };

            nodes.push(node);
        }

        // Create reality snapshot
        this.currentReality = {
            timestamp: Date.now(),
            awarenessLevel: awarenessState.consciousnessLevel,
            nodes: nodes,
            geometry: {
                coherence: coherence,
                clarity: clarity,
                depth: depth,
                goldenRatio: this.mesh.goldenRatio
            },
            subjectiveExperience: awarenessState.subjectiveExperience
        };

        return this.currentReality;
    }

    /**
     * Get the current reality mesh for visualization.
     */
    getRealitySnapshot() {
        if (!this.currentReality) {
            this.updateReality();
        }
        return this.currentReality;
    }

    /**
     * Imprint a memory into the reality mesh.
     */
    imprintMemory(memory) {
        if (!this.mesh || !this.currentReality) return;

        const nodeId = this.currentReality.nodes[0]?.id;
        if (nodeId) {
            this.mesh.imprintMemoryEcho(memory, nodeId);
        }
    }
}

module.exports = new RealityBridge();
