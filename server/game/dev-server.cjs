const express = require('express');
const path = require('path');
const AionGameServer = require('./index.cjs');
const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');

const app = express();
const port = 3000;

// Serve static files
const clientDir = path.resolve(__dirname, '../../client/public');
app.use('/aion', express.static(clientDir));
app.get('/', (req, res) => res.redirect('/aion/aion.html'));

// Mock API endpoints for the client
app.use(express.json());

// Initialize Game Server
const gameServer = new AionGameServer(8081);

// Proxy API calls to game server logic (since we don't have the full express app from index.cjs)
// We need to replicate the API routes from index.cjs that the client uses
app.post('/api/aion/soul', async (req, res) => {
    try {
        const { intention, traits, geometryHints } = req.body;
        const npc = await gameServer.entities.spawnNPC(intention, { traits, geometryHints });
        gameServer.broadcast({ type: 'ENTITY_SPAWNED', payload: npc });
        res.json({ status: 'ok', npc });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/aion/world', (req, res) => {
    res.json({
        status: 'ok',
        world: gameServer.world.getSummary(),
        breath: gameServer.engine.currentBreath,
        intensity: gameServer.engine.currentBreathIntensity
    });
});

app.get('/api/aion/history', (req, res) => {
    res.json({
        status: 'ok',
        history: gameServer.history.getRecentHistory(20)
    });
});

app.get('/api/aion/fragments', (req, res) => {
    res.json({
        status: 'ok',
        fragments: gameServer.fragments.list(),
        artifacts: gameServer.artifacts.list(),
        lineages: Array.from(gameServer.entities.lineages.entries()).map(([id, parents]) => ({
            id,
            parents,
            traits: gameServer.entities.entities.get(id)?.dna?.traits || []
        }))
    });
});

app.post('/api/aion/mutate', (req, res) => {
    const { target, value } = req.body;
    gameServer.physics.evolve({ type: 'parameter_tune', target, value });
    res.json({ status: 'ok' });
});

app.post('/api/aion/breed', async (req, res) => {
    try {
        const { parents, intention } = req.body;
        const result = await gameServer.entities.breedNPC(parents, intention);
        gameServer.broadcast({ type: 'ENTITY_SPAWNED', payload: result.child });
        res.json({ status: 'ok', child: result.child });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

app.post('/api/aion/fragments', (req, res) => {
    const { name, target, delta } = req.body;
    const fragment = gameServer.fragments.addFragment({ name, target, delta });
    res.json({ status: 'ok', fragment });
});

app.post('/api/aion/fragments/combine', (req, res) => {
    const { ids, apply } = req.body;
    const result = gameServer.fragments.combine(ids);
    if (apply && result.coherence?.score > 0.7) {
        const patchEvent = gameServer.fragments.applyPatch(gameServer.physics, result.patch);
        const artifact = gameServer.artifacts.spawnArtifact({ ...result, patchEvent });
        gameServer.memoryUtils.storeArtifactMemory(artifact);
        gameServer.broadcast({
            type: 'CODE_PATCH',
            payload: {
                patch: result.patch,
                coherence: result.coherence,
                artifact,
                visualMutation: patchEvent.visualMutation
            }
        });
    }
    res.json({ status: 'ok', ...result, applied: apply });
});

app.post('/api/aion/battle', (req, res) => {
    const { attackerId, opponentType } = req.body;
    const result = gameServer.battleArena.initiateBattle({ attackerId, opponentType });
    if (result.verdict === 'VICTORY') {
        const artifact = gameServer.artifacts.spawnArtifact({ patch: { gravity: 0 }, coherence: result.coherence });
        gameServer.memoryUtils.storeArtifactMemory(artifact);
        result.artifact = artifact;
    }
    gameServer.broadcast({ type: 'COHERENCE_BATTLE', payload: result });
    res.json({ status: 'ok', result });
});

app.post('/api/aion/resonance', async (req, res) => {
    const payload = req.body;
    let result;
    if (payload.mode === 'artifact') {
        result = await gameServer.history.recallArtifact(payload);
        if (result && payload.spawn && result.artifact) {
            result.spawned = gameServer.artifacts.rehydrateArtifact(result.artifact);
        }
    } else if (payload.mode === 'lineage') {
        result = await gameServer.history.recallLineage(payload);
        if (result && payload.spawn && result.lineage) {
            result.spawned = await gameServer.entities.spawnNPC(
                payload.intention || 'Resonant Heir',
                { traits: result.lineage.traits || [] }
            );
        }
    } else {
        result = await gameServer.history.resonanceRecall(payload);
    }
    res.json({ status: 'ok', result });
});

// Start everything
(async () => {
    await AgnesDenesIntegrationLayer.initialize();
    await gameServer.initialize();
    gameServer.start();

    app.listen(port, () => {
        console.log(`🎮 AION Dev Server running at http://localhost:${port}/aion/aion.html`);
    });
})();
