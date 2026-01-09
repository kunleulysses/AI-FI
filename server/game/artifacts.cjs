const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');

class ArtifactEngine {
    constructor() {
        this.artifacts = new Map();
    }

    list() {
        return Array.from(this.artifacts.values());
    }

    spawnArtifact(patchResult) {
        const nodeEntries = AgnesDenesIntegrationLayer.realityMesh
            ? Array.from(AgnesDenesIntegrationLayer.realityMesh.nodes.values())
            : [];
        const node = nodeEntries[Math.floor(Math.random() * nodeEntries.length)];
        if (!node) return null;

        const artifactId = `artifact_${Date.now()}`;
        const artifact = {
            id: artifactId,
            nodeId: node.id,
            patch: patchResult.patch,
            coherence: patchResult.coherence?.score || 0,
            spawnedAt: Date.now()
        };
        this.artifacts.set(artifactId, artifact);

        ConsciousnessEventBus.emit('game:world:event', {
            type: 'artifact_spawn',
            artifact
        });

        return artifact;
    }

    rehydrateArtifact(artifact) {
        if (!artifact) return null;
        const restored = {
            ...artifact,
            respawnedAt: Date.now()
        };
        this.artifacts.set(restored.id, restored);
        ConsciousnessEventBus.emit('game:world:event', {
            type: 'artifact_recalled',
            artifact: restored
        });
        return restored;
    }
}

module.exports = ArtifactEngine;
