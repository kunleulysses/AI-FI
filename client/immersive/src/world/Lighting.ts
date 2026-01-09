import * as THREE from 'three';

export class Lighting {
  private sun: THREE.DirectionalLight;
  private hemi: THREE.HemisphereLight;
  private time = 0;
  private externalPhase = 0.5;
  private coherence = 1;
  private moodSun = new THREE.Color(0xffe4c4);
  private moodHemi = new THREE.Color(0x88ccee);
  private moodStrength = 0;
  private extraIntensity = 1;

  constructor(scene: THREE.Scene) {
    this.sun = new THREE.DirectionalLight(0xffe4c4, 1.4);
    this.sun.position.set(60, 80, 20);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.top = 120;
    this.sun.shadow.camera.bottom = -120;
    this.sun.shadow.camera.left = -120;
    this.sun.shadow.camera.right = 120;
    scene.add(this.sun);

    this.hemi = new THREE.HemisphereLight(0x88ccee, 0x556633, 0.6);
    scene.add(this.hemi);
  }

  update(dt: number) {
    this.time += dt * 0.05;
    const base = (Math.sin(this.time) + 1) / 2;
    const phase = THREE.MathUtils.lerp(base, this.externalPhase, 0.6);
    const radius = 180;
    this.sun.position.x = Math.cos(phase * Math.PI * 2) * radius;
    this.sun.position.y = Math.sin(phase * Math.PI * 2) * radius * 0.6 + 50;
    this.sun.position.z = Math.sin(this.time * 0.5) * 60;
    const intensity = THREE.MathUtils.clamp(phase * 1.6, 0.2, 1.6) * THREE.MathUtils.lerp(0.7, 1.2, this.coherence) * this.extraIntensity;
    this.sun.intensity = intensity;
    this.hemi.intensity = 0.3 + intensity * 0.3;
    const sunColor = new THREE.Color().setHSL(0.08 + (1 - phase) * 0.08, 0.7, 0.8);
    const hemiColor = new THREE.Color(0x88ccee);
    if (this.moodStrength > 0.001) {
      sunColor.lerp(this.moodSun, this.moodStrength);
      hemiColor.lerp(this.moodHemi, this.moodStrength);
      this.moodStrength = THREE.MathUtils.lerp(this.moodStrength, 0, dt * 0.5);
      this.extraIntensity = THREE.MathUtils.lerp(this.extraIntensity, 1, dt * 0.5);
    }
    this.sun.color.copy(sunColor);
    this.hemi.color.copy(hemiColor);
  }

  setCyclePhase(phase: number) {
    this.externalPhase = THREE.MathUtils.clamp(phase, 0, 1);
  }

  setCoherence(value: number) {
    this.coherence = THREE.MathUtils.clamp(value, 0, 1);
  }

  setMoodLighting(options: { sunColor: number; hemiColor: number; intensity?: number }) {
    this.moodSun.set(options.sunColor);
    this.moodHemi.set(options.hemiColor);
    this.extraIntensity = options.intensity ?? 1;
    this.moodStrength = 1;
  }
}
