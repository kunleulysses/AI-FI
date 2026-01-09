import * as THREE from 'three';
import { eventBus } from '../core/events/EventBus';
import type { ConsciousnessSnapshot } from '../network/types';
import { SkyDome } from './SkyDome';
import { Lighting } from './Lighting';
import { Water } from './Water';
import { Ambience } from './Ambience';

type VisualPreset = {
  sky: { top: number; horizon: number; bottom: number; intensity?: number };
  lighting: { sunColor: number; hemiColor: number; intensity?: number };
  water: number;
  fog: { color: number; density: number };
  ambience: string;
};

const PRESETS: Record<string, VisualPreset> = {
  SOLAR_BLOOM: {
    sky: { top: 0xfff1c1, horizon: 0xff9a62, bottom: 0x442211, intensity: 0.9 },
    lighting: { sunColor: 0xffc178, hemiColor: 0xffd8a8, intensity: 1.2 },
    water: 0xffa06b,
    fog: { color: 0xffcfa9, density: 0.0045 },
    ambience: 'dawn'
  },
  ABYSSAL_GLITCH: {
    sky: { top: 0x223355, horizon: 0x111133, bottom: 0x05020a, intensity: 0.9 },
    lighting: { sunColor: 0x5561ff, hemiColor: 0x343266, intensity: 0.6 },
    water: 0x1c2540,
    fog: { color: 0x0b1021, density: 0.01 },
    ambience: 'night'
  },
  AURORA_CRADLE: {
    sky: { top: 0xc9ffe8, horizon: 0x7ad7ff, bottom: 0x1a0f2f, intensity: 0.85 },
    lighting: { sunColor: 0xd1f7ff, hemiColor: 0x89ffe9, intensity: 1.3 },
    water: 0x7ee8ff,
    fog: { color: 0x6ed1ff, density: 0.0035 },
    ambience: 'storm'
  },
  CRYSTAL_STILLNESS: {
    sky: { top: 0x88c8ff, horizon: 0xf2dea7, bottom: 0x1a0f2f, intensity: 0.6 },
    lighting: { sunColor: 0xf8e5c2, hemiColor: 0x9acedc, intensity: 1 },
    water: 0x3a7bd5,
    fog: { color: 0xbfd8ff, density: 0.003 },
    ambience: 'serene'
  }
};

import { HologramSpawner } from './HologramSpawner';

export class HologramFXController {
  private unsubscribe?: () => void;
  private scene: THREE.Scene;
  private sky: SkyDome;
  private lighting: Lighting;
  private water: Water;
  private ambience: Ambience;
  private spawner: HologramSpawner;

  private lastSnapshot: ConsciousnessSnapshot | null = null;

  constructor(
    scene: THREE.Scene,
    sky: SkyDome,
    lighting: Lighting,
    water: Water,
    ambience: Ambience,
    interactor?: import('../gameplay/interactions/Interactor').Interactor
  ) {
    this.scene = scene;
    this.sky = sky;
    this.lighting = lighting;
    this.water = water;
    this.ambience = ambience;
    this.spawner = new HologramSpawner(scene, interactor);

    this.unsubscribe = eventBus.on('consciousness:update', (snapshot) => {
      this.lastSnapshot = snapshot;
      this.applySnapshot(snapshot);
    });

    // Listen for art pipeline updates
    eventBus.on('visual:profile:update', (payload) => {
      console.log('[HologramFX] 🎨 Visual profile update received:', payload.regionId);
      this.loadVisualProfile(payload.regionId);
    });

    // Listen for Resonance/Focus
    eventBus.on('player:focus', ({ active, intensity }) => {
      if (active) {
        // Resonance Pulse Effect
        if (this.scene.fog instanceof THREE.FogExp2) {
          this.scene.fog.color.setHex(0xaa00ff); // Violet pulse
          this.scene.fog.density = 0.02 * intensity;
        }
        // Could also dim the sun or change sky color here
      } else {
        // Revert
        if (this.lastSnapshot) {
          this.applySnapshot(this.lastSnapshot);
        }
      }
    });

    // Initial load for hub
    this.loadVisualProfile('sanctuary_hub');
  }

  renderScar(location: { x: number; y: number; z: number }, type: string, severity: number) {
    // Visualizing the scar based on type
    const position = new THREE.Vector3(location.x, location.y, location.z);

    // Create a decal/sprite at the location
    const geometry = new THREE.PlaneGeometry(0.5 * severity, 0.5 * severity);
    let color = 0xffffff;

    switch (type) {
      case 'chrome_bleed':
        color = 0x00ffff; // Cyan/Chrome
        break;
      case 'abyssal_burn':
        color = 0x220000; // Dark Red/Black
        break;
      case 'sigil_etch':
        color = 0xffd700; // Gold
        break;
    }

    const material = new THREE.MeshBasicMaterial({
      color: color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const scarMesh = new THREE.Mesh(geometry, material);
    scarMesh.position.copy(position);

    // Orient towards camera or normal (simplified: just face up/forward for now or billboard)
    scarMesh.lookAt(new THREE.Vector3(0, 10, 0)); // Rough orientation

    this.scene.add(scarMesh);

    // Optional: Add particle burst
    this.spawnImpactParticles(position, color);
  }

  private spawnImpactParticles(position: THREE.Vector3, color: number) {
    // Simple particle burst
    const particleCount = 5;
    const geometry = new THREE.BufferGeometry();
    const positions = [];

    for (let i = 0; i < particleCount; i++) {
      positions.push(
        position.x + (Math.random() - 0.5) * 0.5,
        position.y + (Math.random() - 0.5) * 0.5,
        position.z + (Math.random() - 0.5) * 0.5
      );
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: color, size: 0.1, transparent: true });
    const points = new THREE.Points(geometry, material);
    this.scene.add(points);

    // Fade out and remove
    let opacity = 1.0;
    const animate = () => {
      opacity -= 0.02;
      material.opacity = opacity;
      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        this.scene.remove(points);
        geometry.dispose();
        material.dispose();
      }
    };
    animate();
  }
  dispose() {
    this.unsubscribe?.();
  }

  private async loadVisualProfile(regionId: string) {
    try {
      const response = await fetch(`/api/game/visual-profile/${regionId}`);
      if (!response.ok) return;

      const profile = await response.json();

      if (profile.assets?.skybox) {
        this.sky.setTexture(profile.assets.skybox.url, false);
      } else if (profile.assets?.video_skybox) {
        this.sky.setTexture(profile.assets.video_skybox.url, true);
      }

      if (profile.assets?.mesh) {
        this.spawner.spawn(profile.assets.mesh.id, profile.assets.mesh.url);
      }

      if (profile.ambientPalette) {
        // Apply palette overrides if present
        // This would blend with the procedural mood
      }

    } catch (error) {
      console.warn('[HologramFX] Failed to load visual profile:', error);
    }
  }

  private applySnapshot(snapshot: ConsciousnessSnapshot) {
    const mode = snapshot.hologram?.mode ?? 'CRYSTAL_STILLNESS';
    const preset = PRESETS[mode] ?? PRESETS.CRYSTAL_STILLNESS;

    this.sky.setMoodColors(preset.sky.top, preset.sky.horizon, preset.sky.bottom, preset.sky.intensity);
    this.lighting.setMoodLighting(preset.lighting);
    this.water.setMoodColor(preset.water);
    this.ambience.setMood(preset.ambience);

    if (!this.scene.fog) {
      this.scene.fog = new THREE.FogExp2(preset.fog.color, preset.fog.density);
    } else if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.set(preset.fog.color);
      this.scene.fog.density = THREE.MathUtils.lerp(this.scene.fog.density, preset.fog.density, 0.6);
    }
  }
}
