import * as THREE from 'three';

export class Ambience {
  private particles: THREE.Points;
  private time = 0;
  private material: THREE.PointsMaterial;

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.BufferGeometry();
    const count = 500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = Math.random() * 30 + 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    this.material = new THREE.PointsMaterial({
      color: 0xfff7d6,
      size: 0.6,
      transparent: true,
      opacity: 0.5,
      depthWrite: false
    });
    this.particles = new THREE.Points(geometry, this.material);
    scene.add(this.particles);
  }

  update(dt: number) {
    this.time += dt * 0.2;
    const positions = this.particles.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < positions.count; i++) {
      const y = positions.getY(i) + Math.sin(this.time + i * 0.1) * 0.01;
      positions.setY(i, y);
    }
    positions.needsUpdate = true;
  }

  setEnergy(amount: number) {
    const clamped = THREE.MathUtils.clamp(amount, 0, 1);
    this.material.opacity = 0.3 + clamped * 0.5;
    this.material.color.setHSL(0.12 + clamped * 0.15, 0.5, 0.8);
  }

  setMood(mood: string) {
    switch (mood) {
      case 'storm':
        this.material.color.set(0x6dd0ff);
        break;
      case 'dawn':
        this.material.color.set(0xffb347);
        break;
      case 'night':
        this.material.color.set(0x8c7dff);
        break;
      default:
        this.material.color.set(0xfff7d6);
    }
  }
}
