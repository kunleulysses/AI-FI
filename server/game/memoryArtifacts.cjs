const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');

async function storeArtifactMemory(artifact) {
    if (!AgnesDenesIntegrationLayer.rsms || !artifact) return;
    try {
        await AgnesDenesIntegrationLayer.rsms.storeMemory({
            type: 'AION_ARTIFACT',
            content: JSON.stringify(artifact),
            timestamp: artifact.spawnedAt || Date.now(),
            tags: ['game_history', 'artifact', artifact.nodeId],
            resonance: artifact.coherence || 0.8
        });
    } catch (error) {
        console.warn('Failed to store artifact memory:', error.message);
    }
}

async function storeLineageMemory(entity) {
    if (!AgnesDenesIntegrationLayer.rsms || !entity) return;
    try {
        await AgnesDenesIntegrationLayer.rsms.storeMemory({
            type: 'AION_LINEAGE',
            content: JSON.stringify({
                id: entity.id,
                parents: entity.parents || [],
                traits: entity.dna?.traits,
                geometry: entity.dna?.geometry,
                intention: entity.intention
            }),
            timestamp: Date.now(),
            tags: ['game_history', 'lineage', entity.id],
            resonance: 0.7
        });
    } catch (error) {
        console.warn('Failed to store lineage memory:', error.message);
    }
}

module.exports = { storeArtifactMemory, storeLineageMemory };
