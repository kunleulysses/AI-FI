import express, { Request, Response } from 'express';
import { createServer, Server } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { randomUUID } from 'crypto';
import {
  gameStateStore,
  type QuestPayload,
  type QuestSnapshot,
  type QuestStatePayload,
  type QuestObjectiveProgress
} from './state-store';
import cors from 'cors';
import { db } from '../db';
import { questDefinitions, playerQuestProgress, regionVisualProfiles, artAssets } from '@shared/schema';
import { eq, desc, and } from 'drizzle-orm';
import { worldChunks } from '@shared/worldChunks.schema';
import { initMuse, theMuse } from './muse';
import { ConsciousnessOrchestrator } from './consciousness/ConsciousnessOrchestrator';
import { ensureConsciousnessSchema } from './consciousness/ensureConsciousnessSchema';
import { getNpcDialogue } from './npc/NPCDialogueService';
import { ensureCurrentsSchema } from './factions/ensureCurrentsSchema';
import { DEFAULT_PLAYER_ID } from './constants';
import { questUnlockService } from './services/QuestUnlockService';
import { reactiveGeometryService } from './services/ReactiveGeometryService';
import { biomeDesigner } from './services/BiomeDesigner';
import type { PlayerLocation, TriggeredAmbientEvent } from './events/AmbientEventEngine';
import type { CurrentId } from './factions/currents';
import { alignmentService } from './factions/AlignmentService';
import { ensureReferralSchema } from './services/ensureReferralSchema';
import { referralService, REFERRAL_QUEST_ID } from './services/ReferralService';

type BroadcastEvent = {
  type: string;
  payload: unknown;
};

type PlayerLocationRecord = {
  x: number;
  y: number;
  z: number;
  zone: PlayerLocation['zone'];
};

type ActiveAmbientEvent = {
  instanceId: string;
  eventId: string;
  title: string;
  expiresAt: number;
  location?: {
    x: number;
    y: number;
    z: number;
    zone?: string;
    label?: string;
  };
  reward?: {
    type: 'alignment';
    currentId: CurrentId;
    amount: number;
    description: string;
  };
  claimed: boolean;
};

const DEFAULT_PORT = Number(process.env.GAME_PORT ?? 5001);

export async function createGameServer() {
  await gameStateStore.initialize();

  // Ensure consciousness schema exists (runtime migration)
  await ensureConsciousnessSchema();
  await ensureCurrentsSchema();

  // Ensure quest-consciousness schema exists
  const { ensureQuestConsciousnessSchema } = await import('./services/ensureQuestConsciousnessSchema');
  await ensureQuestConsciousnessSchema();

  // Ensure art pipeline schema exists
  const { ensureArtPipelineSchema } = await import('./services/ensureArtPipelineSchema');
  await ensureArtPipelineSchema();

  const { ensureWorldChunksSchema } = await import('./services/ensureWorldChunksSchema');
  await ensureWorldChunksSchema();

  // Run economy migration
  const { ensureEconomySchema } = await import('./services/ensureEconomySchema');
  await ensureEconomySchema();

  // Referral schema + defaults
  await ensureReferralSchema();
  await referralService.seedDefaults();

  // Initialize Consciousness Bridge
  const { consciousnessBridge } = await import('./ConsciousnessBridge');
  await consciousnessBridge.initialize();

  const app = express();
  const httpServer = createServer(app); // Renamed from 'server' to 'httpServer' to match original variable name
  const wss = new WebSocketServer({ server: httpServer }); // Using 'httpServer'
  const sockets = new Set<WebSocket>();
  const socketPlayer = new Map<WebSocket, string>();
  const socketsByPlayer = new Map<string, Set<WebSocket>>();
  const playerLocations = new Map<string, PlayerLocationRecord>();
  const activeAmbientEvents = new Map<string, ActiveAmbientEvent>();

  app.use(cors());
  app.use(express.json());

  app.post('/api/game/player/bootstrap', (_req, res) => {
    res.json({ playerId: randomUUID() });
  });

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

      const [referralQuest] = await db
        .select()
        .from(questDefinitions)
        .where(eq(questDefinitions.id, REFERRAL_QUEST_ID))
        .limit(1);
      if (!referralQuest) {
        await db.insert(questDefinitions).values({
          id: REFERRAL_QUEST_ID,
          title: 'Referral Awakening',
          description: 'Claim an invite to receive resonance credits and unlock the first current.',
          objectives: [
            { id: 'redeem_referral', description: 'Redeem a referral code', target: 'referral', required: 1, current: 0 }
          ],
          rewards: [{ type: 'credits', amount: 10, unit: 'USD', flavor: 'Founders credit' }]
        });
        console.log('[GameServer] Seeded referral awakening quest.');
      }
    } catch (err) {
      console.error('[GameServer] Failed to seed quests:', err);
    }
  }

  // Initialize
  seedQuests();

  // Seed consciousness-gated quests
  const { seedConsciousnessQuests } = await import('./services/seedConsciousnessQuests');
  seedConsciousnessQuests();

  const broadcast = (event: BroadcastEvent) => {
    const data = JSON.stringify(event);
    sockets.forEach((socket) => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(data);
      }
    });
  };

  const sendToPlayer = (playerId: string, event: BroadcastEvent) => {
    const targets = socketsByPlayer.get(playerId);
    if (!targets) return;
    const data = JSON.stringify({ ...event, playerId });
    targets.forEach((socket) => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(data);
      }
    });
  };

  const registerPlayerSocket = (playerId: string, socket: WebSocket) => {
    socketPlayer.set(socket, playerId);
    if (!socketsByPlayer.has(playerId)) {
      socketsByPlayer.set(playerId, new Set());
    }
    socketsByPlayer.get(playerId)!.add(socket);
    if (!playerLocations.has(playerId)) {
      playerLocations.set(playerId, { x: 0, y: 0, z: 0, zone: 'sanctuary_plaza' });
    }
  };

  const unregisterPlayerSocket = (socket: WebSocket) => {
    const playerId = socketPlayer.get(socket);
    socketPlayer.delete(socket);
    if (!playerId) return;
    const set = socketsByPlayer.get(playerId);
    if (set) {
      set.delete(socket);
      if (set.size === 0) {
        socketsByPlayer.delete(playerId);
        playerLocations.delete(playerId);
      }
    }
  };

  const getActivePlayerIds = () => Array.from(socketsByPlayer.keys());
  const resolvePlayerId = (req: Request): string => {
    const headerId = req.header('x-player-id');
    const queryValue = req.query.playerId;
    const queryId = Array.isArray(queryValue) ? queryValue[0] : queryValue;
    const candidate = headerId || queryId;
    if (typeof candidate === 'string' && candidate.length > 0) {
      return candidate;
    }
    return DEFAULT_PLAYER_ID;
  };

  const inferZone = (position: { z?: number }): PlayerLocation['zone'] =>
    (position.z ?? 0) < -20 ? 'outer_vale' : 'sanctuary_plaza';

  const getPlayerLocations = (): PlayerLocation[] =>
    Array.from(playerLocations.entries()).map(([playerId, record]) => ({
      playerId,
      position: { x: record.x, y: record.y, z: record.z },
      zone: record.zone
    }));

  const cleanupAmbientEvents = () => {
    const now = Date.now();
    for (const [instanceId, event] of activeAmbientEvents.entries()) {
      if (event.expiresAt < now || event.claimed) {
        activeAmbientEvents.delete(instanceId);
      }
    }
  };

  const registerAmbientEvent = (event: TriggeredAmbientEvent) => {
    activeAmbientEvents.set(event.instanceId, {
      instanceId: event.instanceId,
      eventId: event.eventId,
      title: event.payload.title,
      expiresAt: event.expiresAt,
      location: event.payload.location,
      reward:
        event.reward?.type === 'alignment'
          ? {
            type: 'alignment',
            currentId: event.reward.currentId,
            amount: event.reward.amount,
            description: event.reward.description
          }
          : undefined,
      claimed: false
    });
  };

  const loadPlayerQuestSnapshot = async (
    playerId: string,
    questId: string
  ): Promise<QuestSnapshot | undefined> => {
    const [progress] = await db
      .select()
      .from(playerQuestProgress)
      .where(and(eq(playerQuestProgress.playerId, playerId), eq(playerQuestProgress.questId, questId)))
      .limit(1);
    if (!progress) return undefined;

    const [definition] = await db
      .select()
      .from(questDefinitions)
      .where(eq(questDefinitions.id, questId))
      .limit(1);

    const objectives = (progress.objectives as QuestObjectiveProgress[]) ?? [];
    const state: QuestStatePayload = {
      id: questId,
      title: definition?.title ?? questId,
      objectives,
      status: progress.status as QuestStatePayload['status'],
      startedAt: progress.unlockedAt ? progress.unlockedAt.getTime() : undefined,
      completedAt: progress.completedAt ? progress.completedAt.getTime() : undefined
    };

    return {
      questId,
      state,
      timestamp: progress.updatedAt ? progress.updatedAt.getTime() : Date.now(),
      history: []
    };
  };

  const persistPlayerQuestProgress = async (
    playerId: string,
    payload: QuestPayload,
    consciousnessSnapshot: any
  ) => {
    const now = new Date();
    const status =
      payload.state.status ??
      (payload.state.completedAt !== undefined && payload.state.completedAt !== null ? 'completed' : 'active');
    const completionDate =
      payload.state.completedAt !== undefined && payload.state.completedAt !== null
        ? new Date(payload.state.completedAt)
        : status === 'completed'
          ? now
          : null;

    const startedAt =
      payload.state.startedAt !== undefined && payload.state.startedAt !== null
        ? new Date(payload.state.startedAt)
        : now;

    const objectives = (payload.state.objectives as QuestObjectiveProgress[]) ?? [];

    const [existing] = await db
      .select()
      .from(playerQuestProgress)
      .where(and(eq(playerQuestProgress.playerId, playerId), eq(playerQuestProgress.questId, payload.questId)))
      .limit(1);

    if (existing) {
      await db
        .update(playerQuestProgress)
        .set({
          status,
          objectives,
          completedAt: completionDate ?? existing.completedAt,
          updatedAt: now
        })
        .where(eq(playerQuestProgress.id, existing.id));
    } else {
      await db.insert(playerQuestProgress).values({
        playerId,
        questId: payload.questId,
        status,
        objectives,
        unlockedAt: startedAt,
        completedAt: completionDate ?? undefined,
        consciousnessSnapshot
      });
    }
  };

  app.post('/api/game/referral/redeem', async (req: Request, res: Response) => {
    try {
      const { code } = req.body ?? {};
      const playerId = resolvePlayerId(req);
      const world = gameStateStore.getWorldState();
      const redemption = await referralService.redeem(code, playerId, world.consciousness);

      if (!redemption.success) {
        return res.status(400).json({ success: false, error: redemption.reason });
      }

      const questPayload: QuestPayload = {
        questId: REFERRAL_QUEST_ID,
        state: {
          id: REFERRAL_QUEST_ID,
          title: 'Referral Awakening',
          objectives: [
            {
              id: 'redeem_referral',
              description: 'Redeem a referral code',
              required: 1,
              current: 1
            }
          ],
          status: 'completed',
          startedAt: Date.now(),
          completedAt: Date.now()
        },
        timestamp: Date.now()
      };

      await gameStateStore.saveQuestProgress(questPayload);
      await persistPlayerQuestProgress(playerId, questPayload, world.consciousness);
      sendToPlayer(playerId, { type: 'quests:unlocked', payload: { quests: [REFERRAL_QUEST_ID], playerId } });
      sendToPlayer(playerId, { type: 'quest:update', payload: questPayload });

      const payload = {
        playerId,
        code: redemption.code,
        rewardCredits: redemption.rewardCredits
      };

      sendToPlayer(playerId, { type: 'referral:claimed', payload });
      broadcast({ type: 'referral:claimed', payload });

      const changed = gameStateStore.setGlobalFlag('referral_awakened', true);
      if (changed) {
        broadcast({ type: 'world:update', payload: gameStateStore.getWorldState() });
      }

      res.json({
        success: true,
        playerId,
        code: redemption.code,
        rewardCredits: redemption.rewardCredits,
        questId: REFERRAL_QUEST_ID
      });
    } catch (error) {
      console.error('[GameServer] Error redeeming referral:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  const consciousnessOrchestrator = new ConsciousnessOrchestrator(broadcast);
  consciousnessOrchestrator.setPlayerHooks(
    getActivePlayerIds,
    sendToPlayer,
    getPlayerLocations,
    registerAmbientEvent,
    cleanupAmbientEvents
  );
  consciousnessOrchestrator.start();
  const { directorService } = await import('./services/DirectorService');
  directorService.start();

  const shutdownOrchestrator = () => {
    consciousnessOrchestrator.stop();
    directorService.stop();
  };
  process.once('SIGINT', shutdownOrchestrator);
  process.once('SIGTERM', shutdownOrchestrator);

  wss.on('connection', (socket, request) => {
    const url = new URL(request.url ?? '/', 'http://localhost');
    const requestedId = url.searchParams.get('playerId');
    const playerId = requestedId && requestedId.length > 0 ? requestedId : randomUUID();
    sockets.add(socket);
    registerPlayerSocket(playerId, socket);

    console.log(`[GameServer] Player joined: ${playerId}`);

    // Inform the client of its identity
    socket.send(
      JSON.stringify({
        type: 'player:identity',
        payload: { id: playerId }
      })
    );

    // 1. Send initial world state
    socket.send(
      JSON.stringify({
        type: 'world:update',
        payload: gameStateStore.getWorldState()
      })
    );

    // 2. Broadcast player join
    broadcast({
      type: 'player:joined',
      payload: { id: playerId, position: { x: 0, y: 0, z: 0 } } // Default spawn
    });

    socket.on('message', (message) => {
      socket.on('message', async (message) => {
        try {
          const payload = JSON.parse(message.toString());
          if (payload?.type === 'player:move') {
            const position = payload.payload ?? {};
            playerLocations.set(playerId, {
              x: typeof position.x === 'number' ? position.x : 0,
              y: typeof position.y === 'number' ? position.y : 0,
              z: typeof position.z === 'number' ? position.z : 0,
              zone: inferZone(position)
            });
            // Re-broadcast with ID
            broadcast({
              type: 'player:moved',
              payload: { id: playerId, position: payload.payload }
            });
          } else if (payload?.type === 'interaction:impact') {
            const data = payload.payload;
            if (data && data.location && data.type) {
              // 1. Record the scar in the database (Persistence)
              const { reactiveGeometryService } = await import('./services/ReactiveGeometryService');
              const scar = await reactiveGeometryService.recordScar(
                data.regionId || 'global',
                data.location,
                data.type,
                data.severity || 0.5
              );

              if (scar) {
                // 2. Broadcast to ALL clients (Synchronization)
                broadcast({
                  type: 'world:scar_added',
                  payload: {
                    id: scar.id,
                    location: scar.location,
                    type: scar.type,
                    severity: scar.severity
                  }
                });
              }
            }
          }
        } catch (error) {
          console.warn('[GameServer] Failed to parse WS payload:', error);
        }
      });

      socket.on('close', () => {
        sockets.delete(socket);
        unregisterPlayerSocket(socket);
        console.log(`[GameServer] Player left: ${playerId}`);
        broadcast({ type: 'player:left', payload: { id: playerId } });
      });
    });


    app.post('/api/game/quest/save', async (req: Request, res: Response) => {
      try {
        const payload = req.body as QuestPayload;
        if (!payload?.questId || !payload?.state) {
          return res.status(400).json({ error: 'Missing questId or state' });
        }
        const playerId = resolvePlayerId(req);
        const snapshot = await gameStateStore.saveQuestProgress({
          ...payload,
          timestamp: payload.timestamp ?? Date.now()
        });
        const world = gameStateStore.getWorldState();
        await persistPlayerQuestProgress(playerId, payload, world.consciousness);
        sendToPlayer(playerId, { type: 'quest:update', payload });
        broadcast({ type: 'world:update', payload: world });
        res.json({ success: true, quest: snapshot, world });
      } catch (error) {
        console.error('[GameServer] Error saving quest:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.post('/api/game/quest/generate', async (req: Request, res: Response) => {
      try {
        const { playerId } = req.body;
        const world = gameStateStore.getWorldState();

        // Import dynamically to avoid circular deps if any
        const { NarrativeEngine } = await import('./services/NarrativeEngine');
        const questArc = await NarrativeEngine.generateQuestArc(playerId, world);

        if (questArc) {
          // Save to DB
          const questId = `generated_${Date.now()}`;
          await db.insert(questDefinitions).values({
            id: questId,
            title: questArc.title,
            description: questArc.description,
            objectives: questArc.objectives,
            rewards: questArc.rewards
          });

          res.json({ success: true, questId, questArc });
        } else {
          res.status(500).json({ success: false, error: 'Failed to generate quest' });
        }
      } catch (error) {
        console.error('[GameServer] Error generating quest:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/quest/definition/:questId', async (req: Request, res: Response) => {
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
      } catch (error) {
        console.error('[GameServer] Error fetching quest definition:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/world/state', (_req: Request, res: Response) => {
      try {
        const world = gameStateStore.getWorldState();
        world.memory.timestamp = Date.now();
        res.json(world);
      } catch (error) {
        console.error('[GameServer] Error fetching world state:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/quest/state/:questId', (req: Request, res: Response) => {
      try {
        const quest = gameStateStore.getQuest(req.params.questId);
        if (!quest) {
          return res.status(404).json({ error: 'Quest not found' });
        }
        res.json(quest);
      } catch (error) {
        console.error('[GameServer] Error fetching quest state:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/quest/list', (_req: Request, res: Response) => {
      try {
        res.json(gameStateStore.getQuestSummaries());
      } catch (error) {
        console.error('[GameServer] Error fetching quest list:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/player/quests', async (req: Request, res: Response) => {
      try {
        const playerId = resolvePlayerId(req);
        const quests = await questUnlockService.getPlayerQuests(playerId);
        res.json({ playerId, quests });
      } catch (error) {
        console.error('[GameServer] Error fetching player quests:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/player/quest/:questId', async (req: Request, res: Response) => {
      try {
        const playerId = resolvePlayerId(req);
        const questId = req.params.questId;
        const snapshot =
          (await loadPlayerQuestSnapshot(playerId, questId)) ?? gameStateStore.getQuest(questId);
        if (!snapshot) {
          return res.status(404).json({ error: 'Quest not found' });
        }
        res.json(snapshot);
      } catch (error) {
        console.error('[GameServer] Error fetching player quest snapshot:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/npc/:npcId/dialogue', async (req: Request, res: Response) => {
      try {
        const npcId = req.params.npcId;
        const world = gameStateStore.getWorldState();
        const playerId = resolvePlayerId(req);
        const questLookup: Record<string, string | undefined> = {
          keeper_intro: 'tutorial_consciousness_intro',
          seris_luminant: 'luminant_convergence',
          vex_fracture: 'fracture_ritual'
        };
        const questId = questLookup[npcId];
        const quest = questId
          ? (await loadPlayerQuestSnapshot(playerId, questId)) ?? gameStateStore.getQuest(questId)
          : undefined;
        const payload = await getNpcDialogue(npcId, playerId, world.consciousness, quest);
        if (!payload) {
          return res.status(404).json({ error: 'NPC not found' });
        }
        res.json(payload);
      } catch (error) {
        console.error('[GameServer] Error fetching dialogue:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/game/visual-profile/:regionId', async (req: Request, res: Response) => {
      try {
        const regionId = req.params.regionId;
        const [profile] = await db
          .select()
          .from(regionVisualProfiles)
          .where(eq(regionVisualProfiles.regionId, regionId));

        if (!profile) {
          return res.status(404).json({ error: 'Profile not found' });
        }

        // Fetch asset details
        const assets: Record<string, any> = {};
        if (profile.skyboxAssetId) {
          const [sky] = await db.select().from(artAssets).where(eq(artAssets.id, profile.skyboxAssetId));
          if (sky) {
            if (sky.type === 'video_skybox') assets.video_skybox = sky;
            else assets.skybox = sky;
          }
        }
        if (profile.terrainTextureId) {
          const [tex] = await db.select().from(artAssets).where(eq(artAssets.id, profile.terrainTextureId));
          if (tex) assets.texture = tex;
        }

        // Check for mesh assets (currently not in profile schema, but we can fetch active ones for the region)
        // For this iteration, we'll just check if there's a recent active mesh for the region
        const [mesh] = await db
          .select()
          .from(artAssets)
          .where(
            and(
              eq(artAssets.regionId, regionId),
              eq(artAssets.type, 'mesh'),
              eq(artAssets.status, 'active')
            )
          )
          .orderBy(desc(artAssets.createdAt))
          .limit(1);

        if (mesh) assets.mesh = mesh;

        res.json({
          regionId: profile.regionId,
          assets,
          ambientPalette: profile.ambientPalette
        });
      } catch (error) {
        console.error('[GameServer] Error fetching visual profile:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    // Chunk Generation + Persistence Endpoints
    app.get('/api/world/chunk/:x/:z', (req: Request, res: Response) => {
      try {
        const x = Number.parseInt(req.params.x, 10);
        const z = Number.parseInt(req.params.z, 10);
        if (Number.isNaN(x) || Number.isNaN(z)) {
          return res.status(400).json({ error: 'Invalid chunk coordinates' });
        }

        const baseBiome = biomeDesigner.getBiomeForChunk(x, z);
        const world = gameStateStore.getWorldState();
        const mode = world.consciousness.hologram?.mode;
        const sigilIntegration = world.consciousness.sigilDNA?.integration ?? 0;

        const biome = { ...baseBiome };

        if (mode === 'SOLAR_BLOOM') {
          biome.fogColor = 0xfff4d0;
          biome.groundColor = 0xf0c674;
          biome.assetRules = [...biome.assetRules, { assetId: 'resonance_node', density: 0.0008 }];
        } else if (mode === 'ABYSSAL_GLITCH') {
          biome.fogColor = 0x0b0018;
          biome.groundColor = 0x1a0d2a;
          biome.assetRules = [...biome.assetRules, { assetId: 'cyber_monolith', density: 0.001 }];
        } else if (mode === 'AURORA_CRADLE') {
          biome.fogColor = 0x00e1ff;
          biome.groundColor = 0x104050;
        }

        biome.roughness = Math.min(1, Math.max(0.1, biome.roughness - sigilIntegration * 0.1));

        res.json({
          chunk: { x, z },
          biome,
          influences: {
            mode,
            sigilIntegration
          }
        });
      } catch (error) {
        console.error('[GameServer] Error generating chunk biome:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/world/chunk/:x/:z/saved', async (req: Request, res: Response) => {
      try {
        const x = parseInt(req.params.x);
        const z = parseInt(req.params.z);

        const saved = await db
          .select()
          .from(worldChunks)
          .where(and(eq(worldChunks.chunkX, x), eq(worldChunks.chunkZ, z)))
          .limit(1);

        if (saved.length > 0) {
          res.json({ exists: true, chunk: saved[0] });
        } else {
          res.json({ exists: false });
        }
      } catch (error) {
        console.error('[GameServer] Error checking chunk:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.post('/api/world/chunk/save', async (req: Request, res: Response) => {
      try {
        const { chunkX, chunkZ, biomeId, biomeData, spawnedAssets } = req.body;

        await db
          .insert(worldChunks)
          .values({
            chunkX,
            chunkZ,
            biomeId,
            biomeData,
            spawnedAssets,
            lastVisited: new Date()
          })
          .onConflictDoUpdate({
            target: [worldChunks.chunkX, worldChunks.chunkZ],
            set: { lastVisited: new Date() }
          });

        res.json({ success: true });
      } catch (error) {
        console.error('[GameServer] Error saving chunk:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.post('/api/game/ambient/claim', async (req: Request, res: Response) => {
      try {
        const { eventId } = req.body ?? {};
        if (!eventId) {
          return res.status(400).json({ error: 'Missing eventId' });
        }
        const playerId = resolvePlayerId(req);
        cleanupAmbientEvents();
        const entry = activeAmbientEvents.get(eventId);
        if (!entry) {
          return res.status(404).json({ error: 'Event expired or unknown' });
        }
        if (entry.expiresAt < Date.now()) {
          activeAmbientEvents.delete(eventId);
          return res.status(410).json({ error: 'Event already faded' });
        }
        if (entry.claimed) {
          return res.status(410).json({ error: 'Event already stabilized' });
        }

        entry.claimed = true;
        activeAmbientEvents.delete(eventId);

        let rewardSummary: any = null;
        if (entry.reward?.type === 'alignment') {
          await alignmentService.adjustAlignment(entry.reward.currentId, entry.reward.amount, playerId);
          rewardSummary = {
            type: 'alignment',
            currentId: entry.reward.currentId,
            amount: entry.reward.amount,
            description: entry.reward.description
          };
        }

        broadcast({
          type: 'ambient:event:resolved',
          payload: { instanceId: eventId }
        });

        res.json({
          success: true,
          instanceId: eventId,
          title: entry.title,
          reward: rewardSummary
        });
      } catch (error) {
        console.error('[GameServer] Error claiming ambient event:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.get('/api/health', (_req: Request, res: Response) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // Initialize The Muse
    if (process.env.GEMINI_API_KEY) {
      const muse = initMuse(process.env.GEMINI_API_KEY);
      muse.startLoop(30000); // Dream every 30 seconds
    } else {
      console.warn('[GameServer] GEMINI_API_KEY missing. The Muse sleeps.');
    }

    app.get('/api/game/muse/thoughts', (_req: Request, res: Response) => {
      if (!theMuse) return res.json([]);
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

// Check if this module is being run directly (ESM equivalent of require.main === module)
import { fileURLToPath } from 'url';
  const __filename = fileURLToPath(import.meta.url);
  const isMainModule = process.argv[1] === __filename;

  if (isMainModule) {
    start().catch((error) => {
      console.error('Failed to start game backend:', error);
      process.exit(1);
    });
  }
