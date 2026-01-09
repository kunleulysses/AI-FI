import * as THREE from 'three';
import { WorldStreamer } from './WorldStreamer';
import { SkyDome } from './SkyDome';
import { Landmarks } from './Landmarks';
import { Lighting } from './Lighting';
import { Water } from './Water';
import { Foliage } from './Foliage';
import { Ambience } from './Ambience';
import { InputManager } from '../core/Input';
import { PlayerController } from '../gameplay/player/PlayerController';
import { CameraRig } from '../gameplay/player/CameraRig';
import { Interactor } from '../gameplay/interactions/Interactor';
import { questSystem } from '../gameplay/quests/QuestSystem';
import { Npc } from '../entities/Npc';
import { Door } from '../entities/Door';
import { Relic } from '../entities/Relic';
import { KairosController } from './KairosController';
import { HologramFXController } from './HologramFXController';
import { eventBus } from '../core/events/EventBus';
import { worldState } from '../network/WorldStateService';
import { RemotePlayer } from '../gameplay/player/RemotePlayer';
import { AmbientEventMarker } from '../entities/AmbientEventMarker';
import { audioManager } from '../core/AudioManager';
import { PostProcessing } from './PostProcessing';

type ActiveAmbientMarker = {
  instanceId: string;
  marker: AmbientEventMarker;
  location: THREE.Vector3;
  expiresAt: number;
  claimed: boolean;
};

export class WorldManager {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer;
  public canvas: HTMLCanvasElement;

  private sky: SkyDome;
  private lighting: Lighting;
  private worldStreamer?: WorldStreamer;
  private water: Water;
  private foliage: Foliage;
  private landmarks: Landmarks;
  private ambience: Ambience;
  private input: InputManager;
  public player: PlayerController;
  private remotePlayers = new Map<string, RemotePlayer>();
  private cameraRig: CameraRig;
  private interactor: Interactor;
  private npcs: Npc[] = [];
  private relics: Relic[] = [];
  private resonanceNodes: import('../entities/ResonanceNode').ResonanceNode[] = [];
  private ambientMarkers: ActiveAmbientMarker[] = [];
  private postProcessing: any; // Using any to avoid circular dependency or complex type imports for now
  private kairos: KairosController;
  private selfId: string | null = null;
  private sanctuaryDoor: Door | null = null;
  private outerPortal: Door | null = null;
  private currentZone: 'sanctuary_plaza' | 'outer_vale' = 'sanctuary_plaza';

  private fxController: HologramFXController;

  constructor(container: HTMLElement) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(65, container.clientWidth / container.clientHeight, 0.1, 800);
    this.camera.position.set(0, 12, 18);

    // Progressive WebGL Initialization Strategy (Optimized for Legacy Hardware)
    const configs = [
      // 1. Try Modern (Best Quality)
      { name: 'Ultra', settings: { antialias: true, alpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false } },
      // 2. Try Standard (Balanced)
      { name: 'Standard', settings: { antialias: true, alpha: false, powerPreference: 'default' } },
      // 3. Try Legacy (2014 Mac Optimization)
      { name: 'Legacy', settings: { antialias: false, alpha: false, powerPreference: 'low-power', precision: 'mediump', failIfMajorPerformanceCaveat: false } },
      // 4. Try Safe Mode (Bare Minimum)
      { name: 'Safe Mode', settings: { antialias: false, alpha: false, precision: 'lowp', failIfMajorPerformanceCaveat: false } }
    ];

    // Ensure container has dimensions
    if (container.clientWidth === 0 || container.clientHeight === 0) {
      console.warn('[Graphics] Container has 0 dimensions. Forcing default size.');
      container.style.width = '100%';
      container.style.height = '100%';
    }

    let rendererInstance: THREE.WebGLRenderer | null = null;
    for (const config of configs) {
      try {
        console.log(`[Graphics] Attempting ${config.name} configuration...`);
        rendererInstance = new THREE.WebGLRenderer(config.settings as THREE.WebGLRendererParameters);
        console.log(`[Graphics] Success! Running in ${config.name} mode.`);
        break;
      } catch (e) {
        console.warn(`[Graphics] ${config.name} failed:`, e);
      }
    }

    if (!rendererInstance) {
      console.error('CRITICAL: All WebGL configurations failed. Falling back to Null Renderer.');

      // Initialize Null Renderer (Software Mock) to keep the OS alive
      rendererInstance = {
        domElement: document.createElement('canvas'),
        setSize: () => { },
        getSize: (target: THREE.Vector2) => target.set(window.innerWidth, window.innerHeight),
        setPixelRatio: () => { },
        getPixelRatio: () => 1,
        setViewport: () => { },
        getViewport: (target: THREE.Vector4) => target.set(0, 0, window.innerWidth, window.innerHeight),
        setScissor: () => { },
        getScissor: (target: THREE.Vector4) => target.set(0, 0, window.innerWidth, window.innerHeight),
        setScissorTest: () => { },
        getScissorTest: () => false,
        setClearColor: () => { },
        getClearColor: () => new THREE.Color(0x000000),
        getClearAlpha: () => 1,
        setClearAlpha: () => { },
        clear: () => { },
        render: () => { },
        dispose: () => { },
        shadowMap: { enabled: false, type: null },
        capabilities: { isWebGL2: false, getMaxAnisotropy: () => 1, precision: 'lowp' },
        extensions: { get: () => null },
        properties: { get: () => ({}) },
        info: { render: { calls: 0, triangles: 0, frame: 0, lines: 0, points: 0 }, memory: { geometries: 0, textures: 0 } },
        state: { reset: () => { } }
      } as any;

      // Show user-facing error (Non-blocking)
      const errorDiv = document.createElement('div');
      errorDiv.style.position = 'absolute';
      errorDiv.style.top = '20px';
      errorDiv.style.left = '50%';
      errorDiv.style.transform = 'translateX(-50%)';
      errorDiv.style.color = '#ff4444';
      errorDiv.style.background = 'rgba(10, 10, 15, 0.95)';
      errorDiv.style.padding = '20px';
      errorDiv.style.border = '1px solid #ff4444';
      errorDiv.style.fontFamily = 'monospace';
      errorDiv.style.zIndex = '9999';
      errorDiv.style.pointerEvents = 'none'; // Let clicks pass through to UI
      errorDiv.innerHTML = `
        <h3 style="margin:0">⚠️ VISUAL SYSTEM OFFLINE</h3>
        <p style="margin:5px 0 0 0; font-size: 0.9em;">WebGL Context Failed (Legacy Hardware Detected).</p>
        <p style="margin:5px 0 0 0; font-size: 0.8em; opacity: 0.7;">Audio, AI, and Consciousness Systems are still active.</p>
      `;
      document.body.appendChild(errorDiv);
    }

    this.renderer = rendererInstance!;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.canvas = this.renderer.domElement;
    container.appendChild(this.canvas);

    this.sky = new SkyDome(this.scene);
    this.lighting = new Lighting(this.scene);

    // Infinite Terrain System
    import('./WorldStreamer').then(({ WorldStreamer }) => {
      this.worldStreamer = new WorldStreamer(this.scene);
    });

    this.water = new Water(this.scene);
    this.ambience = new Ambience(this.scene);
    this.postProcessing = new PostProcessing(this.renderer, this.scene, this.camera);
    this.postProcessing.setSize(container.clientWidth, container.clientHeight);
    console.log('[WorldManager] 🎬 Cinematic Post-Processing initialized.');

    // Initialize Audio
    audioManager.load('bgm_sanctuary', { src: ['/assets/audio/bgm_sanctuary.mp3'], loop: true, volume: 0.4 });
    audioManager.load('bgm_outer_vale', { src: ['/assets/audio/bgm_outer_vale.mp3'], loop: true, volume: 0.5 });
    audioManager.load('ambience_garden', { src: ['/assets/audio/ambience_garden.mp3'], loop: true, volume: 0.3 });
    audioManager.load('ambience_wind', { src: ['/assets/audio/ambience_wind.mp3'], loop: true, volume: 0.4 });
    audioManager.load('sfx_footstep', { src: ['/assets/audio/sfx_footstep.mp3'], volume: 0.2, spatial: true });
    audioManager.load('sfx_resonance', { src: ['/assets/audio/sfx_resonance.mp3'], volume: 0.6, spatial: true });

    audioManager.playBgm('bgm_sanctuary');
    audioManager.playAmbience('ambience_garden');

    // Input & Player
    this.input = new InputManager(this.canvas);
    this.foliage = new Foliage(this.scene);
    this.landmarks = new Landmarks(this.scene);
    this.player = new PlayerController(this.scene);
    this.cameraRig = new CameraRig(this.camera, this.player);
    this.interactor = new Interactor();
    this.kairos = new KairosController(this.lighting, this.sky, this.water, this.ambience);
    this.fxController = new HologramFXController(this.scene, this.sky, this.lighting, this.water, this.ambience, this.interactor);

    this.landmarks.interactables.forEach((mesh) => {
      this.interactor.addTarget(mesh, {
        prompt: 'Inspect Resonance Pillar [E]',
        onActivate: () => questSystem.advance('monolith')
      });
    });

    const keeper = new Npc(this.scene, 'keeper_intro');
    this.npcs.push(keeper);
    this.interactor.addTarget(keeper.mesh, {
      prompt: 'Speak with the Ion Keeper [E]',
      onActivate: () => this.openNpcDialogue('keeper_intro')
    });

    const seris = new Npc(this.scene, 'seris_luminant', {
      position: new THREE.Vector3(-2, 1.3, -8),
      bodyColor: 0xffc15e,
      headColor: 0xfff8e7,
      orbitRadius: 0
    });
    this.npcs.push(seris);
    this.interactor.addTarget(seris.mesh, {
      prompt: 'Speak with Seris [E]',
      onActivate: () => this.openNpcDialogue('seris_luminant')
    });

    const vex = new Npc(this.scene, 'vex_fracture', {
      position: new THREE.Vector3(4, 1.3, -12),
      bodyColor: 0x5522aa,
      headColor: 0xf7d4ff,
      orbitRadius: 1.5
    });
    this.npcs.push(vex);
    this.interactor.addTarget(vex.mesh, {
      prompt: 'Speak with Vex [E]',
      onActivate: () => this.openNpcDialogue('vex_fracture')
    });

    // The Weaver (Art Guide)
    const weaver = new Npc(this.scene, 'npc_weaver', {
      position: new THREE.Vector3(0, 1.3, 20), // Near start
      bodyColor: 0xffffff,
      headColor: 0x00ffff,
      orbitRadius: 0
    });
    this.npcs.push(weaver);
    this.interactor.addTarget(weaver.mesh, {
      prompt: 'Speak with The Weaver [E]',
      onActivate: () => this.openNpcDialogue('npc_weaver')
    });

    // Door
    this.sanctuaryDoor = new Door(this.scene, new THREE.Vector3(5, 0, 5));
    this.sanctuaryDoor.setLocked(true, 'The Sanctuary gate is dormant.');
    const gate = this.sanctuaryDoor;
    this.interactor.addTarget(gate.mesh, {
      get prompt() { return gate.prompt; },
      onActivate: () => gate.toggle()
    });

    this.outerPortal = new Door(this.scene, new THREE.Vector3(10, 0, -6));
    this.outerPortal.setLocked(true, 'The path to the Outer Vale is sealed.');
    const portal = this.outerPortal;
    const self = this;
    this.interactor.addTarget(portal.mesh, {
      get prompt() {
        if (!portal) return 'The portal hums quietly.';
        if (portal.isLocked()) return portal.prompt;
        return self.currentZone === 'outer_vale' ? 'Return to the Sanctuary [E]' : 'Enter the Outer Vale [E]';
      },
      onActivate: () => {
        if (!portal) return;
        if (self.currentZone === 'outer_vale') {
          self.enterZone('sanctuary_plaza');
        } else if (!portal.isLocked()) {
          self.enterZone('outer_vale');
        }
      }
    });

    // Relic
    const relic = new Relic(this.scene, new THREE.Vector3(-5, 1, 5));
    this.relics.push(relic);
    this.interactor.addTarget(relic.mesh, {
      prompt: 'Collect Ancient Relic [E]',
      onActivate: () => {
        relic.collect();
        this.relics = this.relics.filter(r => r !== relic);
        this.interactor.removeTarget(relic.mesh);
      }
    });

    // Resonance Nodes (Focus Crystals)
    const nodePositions = [
      new THREE.Vector3(10, 1.5, 10),
      new THREE.Vector3(-10, 1.5, 15),
      new THREE.Vector3(0, 1.5, -20)
    ];

    import('../entities/ResonanceNode').then(({ ResonanceNode }) => {
      nodePositions.forEach(pos => {
        const node = new ResonanceNode(this.scene, pos);
        this.resonanceNodes.push(node);
        this.interactor.addTarget(node.mesh, {
          prompt: 'Absorb Resonance [E]',
          onActivate: () => {
            node.collect();
            this.player.addFocus(50);
            questSystem.advance('resonance_node');
            // Remove from interaction but keep in array to maybe respawn later?
            // For now, just remove target
            this.interactor.removeTarget(node.mesh);
          }
        });
      });
    });

    window.addEventListener('resize', () => this.onResize(container));

    // Load initial quest
    questSystem.load('tutorial');

    // Multiplayer Events
    eventBus.on('player:identity', ({ id }) => {
      this.selfId = id;
    });

    eventBus.on('quest:update', (state) => {
      if (state.id === 'tutorial' && state.completedAt) {
        if (this.sanctuaryDoor) {
          this.sanctuaryDoor.setLocked(false);
          eventBus.emit('ambient:event', {
            id: 'gate_open',
            title: 'Sanctuary Gate',
            description: 'The Sanctuary Gate unseals.',
            instanceId: `gate_open:${Date.now()}`,
            expiresAt: Date.now() + 5000
          });
        }
      }
    });

    eventBus.on('player:joined', ({ id, position }) => {
      if (id === this.selfId || this.remotePlayers.has(id)) return;
      const remote = new RemotePlayer(id, position);
      this.remotePlayers.set(id, remote);
      this.scene.add(remote);
      console.log(`[WorldManager] Remote player joined: ${id}`);
    });

    eventBus.on('player:moved', ({ id, position }) => {
      if (id === this.selfId) return;
      const remote = this.remotePlayers.get(id);
      if (remote) {
        remote.updatePosition(position);
      } else {
        const newRemote = new RemotePlayer(id, position);
        this.remotePlayers.set(id, newRemote);
        this.scene.add(newRemote);
      }
    });

    eventBus.on('player:left', ({ id }) => {
      if (id === this.selfId) return;
      const remote = this.remotePlayers.get(id);
      if (remote) {
        this.scene.remove(remote);
        this.remotePlayers.delete(id);
        console.log(`[WorldManager] Remote player left: ${id}`);
      }
    });

    eventBus.on('ambient:event', (event) => {
      if (!event.location) return;
      const existing = this.ambientMarkers.find((marker) => marker.instanceId === event.instanceId);
      if (existing) return;
      const marker = new AmbientEventMarker(this.scene, event.location);
      this.ambientMarkers.push({
        instanceId: event.instanceId,
        marker,
        location: new THREE.Vector3(event.location.x, event.location.y, event.location.z),
        expiresAt: event.expiresAt ?? Date.now() + 15000,
        claimed: false
      });
    });

    eventBus.on('ambient:event:resolved', ({ instanceId }) => {
      this.removeAmbientMarker(instanceId);
    });

    eventBus.on('world:update', (state) => {
      if (this.sanctuaryDoor) {
        const open = !!state.globalFlags.consciousGateOpen;
        this.sanctuaryDoor.setLocked(!open, open ? 'Phase Gate is open [E]' : 'The Sanctuary gate is dormant.');
      }
      if (this.outerPortal) {
        const unlocked = !!state.globalFlags.outerValeUnlocked;
        this.outerPortal.setLocked(!unlocked, unlocked ? 'Enter the Outer Vale [E]' : 'The path to the Outer Vale is sealed.');
        if (!unlocked && this.currentZone === 'outer_vale') {
          this.enterZone('sanctuary_plaza');
        }
      }
    });

    // Listen for world scars
    eventBus.on('world:scar_added', (data: { id: string, location: any, type: string, severity: number }) => {
      console.log('[WorldManager] 🩸 Scar received:', data);
      this.fxController.renderScar(data.location, data.type, data.severity);
    });

    this.input = new InputManager(this.canvas); // Pass canvas
    this.foliage = new Foliage(this.scene);
    this.landmarks = new Landmarks(this.scene);
    this.player = new PlayerController(this.scene);
    this.cameraRig = new CameraRig(this.camera, this.player);
    this.interactor = new Interactor();
    this.kairos = new KairosController(this.lighting, this.sky, this.water, this.ambience);
    this.fxController = new HologramFXController(this.scene, this.sky, this.lighting, this.water, this.ambience, this.interactor);

    this.postProcessing = new PostProcessing(this.renderer, this.scene, this.camera);
    this.postProcessing.setSize(container.clientWidth, container.clientHeight);
    console.log('[WorldManager] 🎬 Cinematic Post-Processing initialized.');
  }

  update(dt: number) {
    const input = this.input; // Use class property

    // Update Ambience & Audio
    this.updateAmbience(dt);

    this.sky.update(dt); // Removed extra argument
    this.water.update(dt);
    this.foliage.update(dt);
    this.lighting.update(dt);
    this.kairos.update(dt);
    this.postProcessing.update(dt);

    // Update Remote Players
    this.remotePlayers.forEach((remote) => remote.update(dt));

    // Update Infinite Terrain
    if (this.worldStreamer && this.player) {
      this.worldStreamer.update(this.player.object.position);
    }

    if (input) {
      const move = input.movementVector();
      this.player.update(dt, move, this.cameraRig.yaw, input);
      this.interactor.update(input, this.camera);
      this.cameraRig.update(dt, input);
    } else {
      // Fallback
    }

    // Emit camera update for UI
    import('../core/events/EventBus').then(({ eventBus }) => {
      eventBus.emit('camera:update', { yaw: this.cameraRig.yaw });
    });
  }

  getPlayerPosition(): THREE.Vector3 {
    return this.player.object.position;
  }

  render() {
    if (this.postProcessing) {
      this.postProcessing.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private updateAmbience(dt: number) {
    this.ambience.update(dt);

    // Update Audio Listener
    if (this.player && this.player.object) {
      const cam = this.scene.getObjectByName('MainCamera');
      if (cam) {
        audioManager.updateListener(cam.position, cam.quaternion);
      }
    }
  }

  private enterZone(zone: 'sanctuary_plaza' | 'outer_vale') {
    if (this.currentZone === zone) return;
    this.currentZone = zone;
    if (zone === 'outer_vale') {
      this.player.object.position.set(32, 1.5, -55);
      this.sky.setMoodColors(0x1f2f4a, 0x3d6c8b, 0x050912, 0.8);
      this.lighting.setMoodLighting({ sunColor: 0x7fe2ff, hemiColor: 0x3a79b7, intensity: 0.9 });
      this.ambience.setMood('storm');
      audioManager.playBgm('bgm_outer_vale');
      audioManager.playAmbience('ambience_wind');
    } else {
      this.player.object.position.set(0, 1.5, 10);
      this.sky.setMoodColors(0x88c8ff, 0xf2dea7, 0x1a0f2f, 0.5);
      this.lighting.setMoodLighting({ sunColor: 0xf8e5c2, hemiColor: 0x9acedc, intensity: 1 });
      this.ambience.setMood('serene');
      audioManager.playBgm('bgm_sanctuary');
      audioManager.playAmbience('ambience_garden');
    }
    eventBus.emit('zone:changed', { zone });
  }

  private removeAmbientMarker(instanceId: string) {
    const found = this.ambientMarkers.find((entry) => entry.instanceId === instanceId);
    if (!found) return;
    found.marker.dispose();
    this.ambientMarkers = this.ambientMarkers.filter((entry) => entry.instanceId !== instanceId);
  }

  private async openNpcDialogue(npcId: string) {
    try {
      const dialogue = await worldState.fetchNpcDialogue(npcId);
      if (dialogue) {
        eventBus.emit('dialogue:start', {
          npcId: dialogue.npcId,
          npcName: dialogue.npcName,
          lines: dialogue.lines,
          mood: dialogue.mood
        });
      }
    } catch (error) {
      console.warn('[WorldManager] Failed to fetch dialogue:', error);
    }
  }

  private onResize(container: HTMLElement) {
    const { clientWidth, clientHeight } = container;
    this.camera.aspect = clientWidth / clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(clientWidth, clientHeight);
    if (this.postProcessing) {
      this.postProcessing.setSize(clientWidth, clientHeight);
    }
  }

  dispose() {
    this.renderer.dispose();
    this.fxController.dispose();
    // Clean up event listeners if needed
  }
}
