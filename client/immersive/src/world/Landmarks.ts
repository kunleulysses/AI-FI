import * as THREE from 'three';

export class Landmarks {
  private group = new THREE.Group();
  public interactables: THREE.Mesh[] = [];

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
    this.spawnMonoliths();
    this.spawnRuin();
    this.spawnBridges();
  }

  private spawnMonoliths() {
    const geometry = new THREE.CylinderGeometry(0.8, 0.8, 6, 8);
    for (let i = 0; i < 25; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: 0x29273d,
        emissive: 0x00b2ff,
        emissiveIntensity: 0.2,
        roughness: 0.4
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.position.set((Math.random() - 0.5) * 160, 3, (Math.random() - 0.5) * 160);
      mesh.rotation.y = Math.random() * Math.PI;
      this.group.add(mesh);
      if (i % 2 === 0) {
        this.interactables.push(mesh);
      }
    }
  }

  private spawnRuin() {
    const base = new THREE.Group();
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(8, 0.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x4a4a4a, roughness: 0.8 })
    );
    floor.castShadow = floor.receiveShadow = true;
    base.add(floor);
    for (let i = 0; i < 6; i++) {
      const column = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.5, 4, 6),
        new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.7 })
      );
      const angle = (i / 6) * Math.PI * 2;
      column.position.set(Math.cos(angle) * 3, 2, Math.sin(angle) * 3);
      column.castShadow = column.receiveShadow = true;
      base.add(column);
    }
    base.position.set(20, 0.2, -40);
    this.group.add(base);
  }

  private spawnBridges() {
    const geometry = new THREE.BoxGeometry(0.4, 0.3, 4);
    const material = new THREE.MeshStandardMaterial({ color: 0x2f2f2f });
    for (let i = 0; i < 15; i++) {
      const arch = new THREE.Mesh(geometry, material);
      arch.castShadow = arch.receiveShadow = true;
      arch.position.set((Math.random() - 0.5) * 120, 0.2, (Math.random() - 0.5) * 120);
      arch.rotation.y = Math.random() * Math.PI;
      this.group.add(arch);
    }
  }

  update(dt: number) {
    this.group.children.forEach((child, index) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.rotation.y += dt * 0.05 * ((index % 2) ? -1 : 1);
    });
  }
}
