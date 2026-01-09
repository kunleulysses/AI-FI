import express from 'express';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { gameStateStore } from './state-store';
import cors from 'cors';
import { db } from '../db';
import { questDefinitions } from '@shared/schema';
import { eq } from 'drizzle-orm';
import { initMuse, theMuse } from './muse';
import { ConsciousnessOrchestrator } from './consciousness/ConsciousnessOrchestrator';
const DEFAULT_PORT = Number(process.env.GAME_PORT ?? 5001);
export async function createGameServer() {
    await gameStateStore.initialize();
    // Initialize Consciousness Bridge
    const { consciousnessBridge } = await import('./ConsciousnessBridge');
    await consciousnessBridge.initialize();
    const app = express();
    const httpServer = createServer(app); // Renamed from 'server' to 'httpServer' to match original variable name
    const wss = new WebSocketServer({ server: httpServer }); // Using 'httpServer'
    const sockets = new Set();
    app.use(cors());
    app.use(express.json());
    // Seed Quests
    async function seedQuests() {
        try {
            const [existing] = await db.select().from(questDefinitions).where(eq(questDefinitions.id, 'tutorial')).limit(1);
            if (!existing) {
                await db.insert(questDefinitions).values({
                    id: 'tutorial',
                    title: 'Calibrate the Spiral Array',
                    description: 'The valley hums with ancient resonance. You must attune yourself to its frequency.',
                    objectives: [
                        { id: 'monolith', description: 'Inspect resonance monoliths scattered across the valley.', target: 'monolith', required: 3, current: 0 },
                        { id: 'npc', description: 'Converse with the Ion Keeper to receive guidance.', target: 'npc', required: 1, current: 0 }
                    ]
                });
                console.log('[GameServer] Seeded tutorial quest.');
            }
        }
        catch (err) {
            console.error('[GameServer] Failed to seed quests:', err);
        }
    }
    // Initialize
    seedQuests();
    const broadcast = (event) => {
        const data = JSON.stringify(event);
        sockets.forEach((socket) => {
            if (socket.readyState === WebSocket.OPEN) {
                socket.send(data);
            }
        });
    };
    const consciousnessOrchestrator = new ConsciousnessOrchestrator(broadcast);
    consciousnessOrchestrator.start();
    const shutdownOrchestrator = () => consciousnessOrchestrator.stop();
    process.once('SIGINT', shutdownOrchestrator);
    process.once('SIGTERM', shutdownOrchestrator);
    wss.on('connection', (socket) => {
        const playerId = `player_${Math.random().toString(36).substr(2, 9)}`;
        sockets.add(socket);
        console.log(`[GameServer] Player joined: ${playerId}`);
        // Inform the client of its identity
        socket.send(JSON.stringify({
            type: 'player:identity',
            payload: { id: playerId }
        }));
        // 1. Send initial world state
        socket.send(JSON.stringify({
            type: 'world:update',
            payload: gameStateStore.getWorldState()
        }));
        // 2. Broadcast player join
        broadcast({
            type: 'player:joined',
            payload: { id: playerId, position: { x: 0, y: 0, z: 0 } } // Default spawn
        });
        socket.on('message', (message) => {
            try {
                const payload = JSON.parse(message.toString());
                if (payload?.type === 'player:move') {
                    // Re-broadcast with ID
                    broadcast({
                        type: 'player:moved',
                        payload: { id: playerId, position: payload.payload }
                    });
                }
            }
            catch (error) {
                console.warn('[GameServer] Failed to parse WS payload:', error);
            }
        });
        socket.on('close', () => {
            sockets.delete(socket);
            console.log(`[GameServer] Player left: ${playerId}`);
            broadcast({ type: 'player:left', payload: { id: playerId } });
        });
    });
    app.post('/api/game/quest/save', async (req, res) => {
        try {
            const payload = req.body;
            if (!payload?.questId || !payload?.state) {
                return res.status(400).json({ error: 'Missing questId or state' });
            }
            const snapshot = await gameStateStore.saveQuestProgress({
                ...payload,
                timestamp: payload.timestamp ?? Date.now()
            });
            const world = gameStateStore.getWorldState();
            broadcast({ type: 'quest:update', payload });
            broadcast({ type: 'world:update', payload: world });
            res.json({ success: true, quest: snapshot, world });
        }
        catch (error) {
            console.error('[GameServer] Error saving quest:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    });
    app.get('/api/game/quest/definition/:questId', async (req, res) => {
        try {
            const questId = req.params.questId;
            const [definition] = await db
                .select()
                .from(questDefinitions)
                .where(eq(questDefinitions.id, questId))
                .limit(1);
            if (!definition) {
                return res.status(404).json({ error: 'Quest not found' });
            }
            res.json({
                id: definition.id,
                title: definition.title,
                objectives: definition.objectives ?? [],
                description: definition.description ?? ''
            });
        }
        catch (error) {
            console.error('[GameServer] Error fetching quest definition:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    });
    app.get('/api/game/world/state', (_req, res) => {
        try {
            const world = gameStateStore.getWorldState();
            world.memory.timestamp = Date.now();
            res.json(world);
        }
        catch (error) {
            console.error('[GameServer] Error fetching world state:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    });
    app.get('/api/game/quest/state/:questId', (req, res) => {
        try {
            const quest = gameStateStore.getQuest(req.params.questId);
            if (!quest) {
                return res.status(404).json({ error: 'Quest not found' });
            }
            res.json(quest);
        }
        catch (error) {
            console.error('[GameServer] Error fetching quest state:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    });
    app.get('/api/game/quest/list', (_req, res) => {
        try {
            res.json(gameStateStore.getQuestSummaries());
        }
        catch (error) {
            console.error('[GameServer] Error fetching quest list:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    });
    app.get('/api/health', (_req, res) => {
        res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });
    // Initialize The Muse
    if (process.env.GEMINI_API_KEY) {
        const muse = initMuse(process.env.GEMINI_API_KEY);
        muse.startLoop(30000); // Dream every 30 seconds
    }
    else {
        console.warn('[GameServer] GEMINI_API_KEY missing. The Muse sleeps.');
    }
    app.get('/api/game/muse/thoughts', (_req, res) => {
        if (!theMuse)
            return res.json([]);
        res.json(theMuse.getRecentThoughts());
    });
    return { app, httpServer };
}
async function start() {
    const { httpServer } = await createGameServer();
    const port = DEFAULT_PORT;
    httpServer.listen(port, () => {
        console.log(`🌀 Game backend listening on http://localhost:${port}`);
    });
}
if (require.main === module) {
    start().catch((error) => {
        console.error('Failed to start game backend:', error);
        process.exit(1);
    });
}
