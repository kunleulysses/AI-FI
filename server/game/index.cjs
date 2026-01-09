const WebSocket = require('ws');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');
const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const GameEngine = require('./engine.cjs');
const WorldManager = require('./world.cjs');
const EntityManager = require('./entities.cjs');
const PhysicsEngine = require('./physics.cjs');
const SpiralHistoryManager = require('./history.cjs');
const SourceFragmentForge = require('./fragments.cjs');
const CoherenceBattleArena = require('./coherenceBattles.cjs');
const ArtifactEngine = require('./artifacts.cjs');

class AionGameServer {
    constructor(port = 8082) {
        this.port = port;
        this.wss = null;
        this.engine = new GameEngine();
        this.world = new WorldManager();
        this.entities = new EntityManager();
        this.physics = new PhysicsEngine();
        this.history = new SpiralHistoryManager(this.world);
        this.fragments = new SourceFragmentForge();
        this.battleArena = new CoherenceBattleArena(this.entities, this.world);
        this.artifacts = new ArtifactEngine();
        this.memoryUtils = require('./memoryArtifacts.cjs');

        // Bind methods
        this.start = this.start.bind(this);
        this.handleConnection = this.handleConnection.bind(this);
    }

    async initialize() {
        console.log('🌌 AION: Initializing Spiral Architect Game Server...');

        // 1. Initialize Subsystems
        await this.physics.initialize();
        await this.world.initialize();
        await this.entities.initialize();
        await this.history.initialize();

        // 2. Connect to Consciousness Backend
        try {
            const { consciousnessBridge } = require('./ConsciousnessBridge.cjs');
            await consciousnessBridge.initialize();
        } catch (err) {
            console.error('Failed to initialize ConsciousnessBridge:', err);
        }
        this.connectToConsciousness();

        // 3. Start the Golden Breath Loop
        this.engine.start(this.update.bind(this));

        console.log('🌌 AION: Systems Online. Waiting for connection...');
    }

    connectToConsciousness() {
        // Subscribe to Kairos Time (The Golden Breath)
        ConsciousnessEventBus.on('kairos:breath:inhale', (intensity) => {
            console.log(`🌬️ AION: The Universe Inhales (Intensity: ${intensity})`);
            this.engine.setTimeDilation(1.0 + (intensity * 0.5)); // Time moves faster during creation
            this.engine.currentBreath = 'inhale';
            this.engine.currentBreathIntensity = intensity;
            this.world.onInhale(intensity);
        });

        ConsciousnessEventBus.on('kairos:breath:exhale', (intensity) => {
            console.log(`😤 AION: The Universe Exhales (Intensity: ${intensity})`);
            this.engine.setTimeDilation(1.0 - (intensity * 0.3)); // Time slows during destruction
            this.engine.currentBreath = 'exhale';
            this.engine.currentBreathIntensity = intensity;
            this.world.onExhale(intensity);
        });

        // Subscribe to Evolution Events
        ConsciousnessEventBus.on('evolution:mutation', (mutation) => {
            console.log('🧬 AION: Physics Mutation Detected');
            this.physics.evolve(mutation);
        });
    }

    start() {
        if (this.wss) {
            console.warn(`AION Game Server already running on port ${this.port}`);
            return;
        }

        const wss = new WebSocket.Server({ port: this.port });
        this.wss = wss;

        wss.on('connection', this.handleConnection);
        wss.on('listening', () => {
            console.log(`🚀 AION Game Server listening on port ${this.port}`);
        });
        wss.on('error', (err) => {
            if (err && err.code === 'EADDRINUSE') {
                console.error(`AION Game Server port ${this.port} is already in use; skipping start.`);
            } else {
                console.error('AION Game Server error:', err);
            }
            try {
                wss.close();
            } catch (closeErr) {
                console.error('AION Game Server failed to close:', closeErr);
            } finally {
                if (this.wss === wss) {
                    this.wss = null;
                }
            }
        });
    }

    handleConnection(ws) {
        console.log('👤 AION: New Architect Connected');

        ws.on('message', (message) => {
            try {
                const data = JSON.parse(message);
                this.handleClientMessage(ws, data);
            } catch (e) {
                console.error('Error parsing message:', e);
            }
        });

        ws.send(JSON.stringify({
            type: 'WELCOME',
            payload: {
                breath: this.engine.currentBreath || 'neutral',
                intensity: this.engine.currentBreathIntensity || 0,
                timeDilation: this.engine.timeDilation,
                world: this.world.getSummary()
            }
        }));
    }

    async handleClientMessage(ws, data) {
        console.log('Received:', data.type);

        switch (data.type) {
            case 'SPAWN_NPC':
                if (!data.payload?.intention) return;
                const npc = await this.entities.spawnNPC(data.payload.intention);
                this.broadcast({
                    type: 'ENTITY_SPAWNED',
                    payload: npc
                });
                ConsciousnessEventBus.emit('game:world:event', {
                    type: 'npc_spawn',
                    intention: data.payload.intention,
                    entityId: npc.id
                });
                break;
            case 'MUTATE_PHYSICS':
                if (data.payload?.target && typeof data.payload.value === 'number') {
                    this.physics.evolve({
                        type: 'parameter_tune',
                        target: data.payload.target,
                        value: data.payload.value
                    });
                    ConsciousnessEventBus.emit('game:world:event', {
                        type: 'physics_mutation',
                        target: data.payload.target,
                        value: data.payload.value
                    });
                }
                break;
            case 'TIME_TRAVEL':
                if (typeof data.payload?.cycle === 'number') {
                    this.history.timeTravel(data.payload.cycle).then(snapshot => {
                        ws.send(JSON.stringify({
                            type: 'TIME_TRAVEL_RESULT',
                            payload: snapshot
                        }));
                    });
                }
                break;
            case 'FETCH_NODE_DETAILS':
                if (data.payload?.nodeId) {
                    this.history.getArtifactsByNodeId(data.payload.nodeId).then(artifacts => {
                        ws.send(JSON.stringify({
                            type: 'NODE_DETAILS',
                            payload: {
                                nodeId: data.payload.nodeId,
                                artifacts
                            }
                        }));
                    });
                }
                break;
            default:
                break;
        }

        ConsciousnessEventBus.emit('game:player:action', {
            action: data.type,
            payload: data.payload,
            timestamp: Date.now()
        });
    }

    update(deltaTime) {
        // Main Game Tick
        this.physics.update(deltaTime);
        this.entities.update(deltaTime);

        // Broadcast state to clients (simplified)
        const state = {
            type: 'STATE_UPDATE',
            payload: {
                entities: this.entities.getSnapshot(),
                breath: this.engine.currentBreath,
                intensity: this.engine.currentBreathIntensity || 0,
                timeDilation: this.engine.timeDilation,
                physics: {
                    gravity: this.physics.gravity,
                    friction: this.physics.friction
                }
            }
        };

        this.broadcast(state);
    }

    broadcast(data) {
        if (!this.wss) return;
        const msg = JSON.stringify(data);
        this.wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(msg);
            }
        });
    }
}

// Allow standalone execution
if (require.main === module) {
    const server = new AionGameServer();
    server.initialize().then(() => server.start());
}

module.exports = AionGameServer;
