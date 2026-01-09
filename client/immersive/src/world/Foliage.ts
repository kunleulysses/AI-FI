import * as THREE from 'three';

export class Foliage {
  private trunks: THREE.InstancedMesh;
  private crowns: THREE.InstancedMesh;

  constructor(scene: THREE.Scene) {
    this.trunks = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.15, 0.3, 2, 5),
      new THREE.MeshStandardMaterial({ color: 0x5c3d1e, roughness: 0.9 }),
      60
    );
    this.crowns = new THREE.InstancedMesh(
      new THREE.ConeGeometry(2.5, 4, 6),
      new THREE.MeshStandardMaterial({ color: 0x1c7c3a, roughness: 0.6, flatShading: true }),
      60
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 60; i++) {
      const x = (Math.random() - 0.5) * 150;
      const z = (Math.random() - 0.5) * 150;
      const y = 1;
      dummy.position.set(x, y, z);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      dummy.updateMatrix();
      this.trunks.setMatrixAt(i, dummy.matrix);
      dummy.position.y = y + 3;
      dummy.scale.setScalar(0.6 + Math.random() * 0.4);
      dummy.updateMatrix();
      this.crowns.setMatrixAt(i, dummy.matrix);
    }
    this.crowns.castShadow = true;
    this.crowns.receiveShadow = true;
    scene.add(this.trunks);
    scene.add(this.crowns);
  }

  update(dt: number) {
    // optional wind sway
    this.crowns.rotation.y += dt * 0.02;
  }
}
