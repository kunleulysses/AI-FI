import * as THREE from 'three';

type MarkerPayload = {
  x: number;
  y: number;
  z: number;
  label?: string;
};

export class AmbientEventMarker {
  private readonly scene: THREE.Scene;
  private group: THREE.Group;
  private ttl = 12; // seconds

  constructor(scene: THREE.Scene, location: MarkerPayload) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.position.set(location.x, location.y, location.z);

    const ringGeometry = new THREE.TorusGeometry(3, 0.12, 12, 48);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x7fffd4,
      transparent: true,
      opacity: 0.6
    });

    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2;
    this.group.add(ring);

    if (location.label) {
      const sprite = this.createLabel(location.label);
      sprite.position.set(0, 2, 0);
      this.group.add(sprite);
    }

    this.scene.add(this.group);
  }

  update(delta: number): boolean {
    this.ttl -= delta;
    this.group.rotation.y += delta * 0.5;
    const fade = Math.max(0, this.ttl / 12);
    this.group.children.forEach((child) => {
      if (child instanceof THREE.Mesh) {
        const mat = child.material;
        if (!Array.isArray(mat)) {
          (mat as THREE.Material & { opacity?: number }).opacity = fade;
        }
      }
      if (child instanceof THREE.Sprite) {
        (child.material as THREE.SpriteMaterial).opacity = fade;
      }
    });
    if (this.ttl <= 0) {
      this.dispose();
      return false;
    }
    return true;
  }

  dispose() {
    this.scene.remove(this.group);
    this.group.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.geometry?.dispose();
        const mat = child.material;
        if (Array.isArray(mat)) {
          mat.forEach((m) => m.dispose());
        } else {
          mat.dispose();
        }
      }
      if (child instanceof THREE.Sprite) {
        (child.material as THREE.SpriteMaterial).map?.dispose();
        (child.material as THREE.SpriteMaterial).dispose();
      }
    });
  }

  private createLabel(text: string) {
    const canvas = document.createElement('canvas');
    const size = 256;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, size / 2 - 24, size, 48);
      ctx.fillStyle = '#aefce0';
      ctx.font = '28px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, size / 2, size / 2);
    }
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(8, 3, 1);
    return sprite;
  }
}
