import express from 'express';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { gameStateStore } from './state-store';
const DEFAULT_PORT = Number(process.env.GAME_PORT ?? 5001);
export async function createGameServer() {
    await gameStateStore.initialize();
    const app = express();
    app.use(express.json());
    const httpServer = createServer(app);
    const wss = new WebSocketServer({ server: httpServer });
    const sockets = new Set();
    const broadcast = (event) => {
        const data = JSON.stringify(event);
        sockets.forEach((socket) => {
            if (socket.readyState === WebSocket.OPEN) {
                socket.send(data);
            }
        });
    };
    wss.on('connection', (socket) => {
        const playerId = `player_${Math.random().toString(36).substr(2, 9)}`;
        sockets.add(socket);
        console.log(`[GameServer] Player joined: ${playerId}`);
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
                        payload: { ...payload.payload, id: playerId }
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
        });
    });
    // Mock Sigil DNA Emission (every 10s)
    setInterval(() => {
        const dnaPayload = {
            sequence: Array(8).fill(0).map(() => 'ATCG'[Math.floor(Math.random() * 4)]).join(''),
            resonance: Math.random()
        };
        broadcast({ type: 'sigil:dna', payload: dnaPayload });
    }, 10000);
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
