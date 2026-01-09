import * as THREE from 'three';

export class Terrain {
  mesh: THREE.Mesh;

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.PlaneGeometry(200, 200, 120, 120);
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Terrain.getHeightAt(x, y));
    }
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      color: 0x283618,
      roughness: 0.9,
      metalness: 0.05,
      flatShading: true,
      side: THREE.DoubleSide
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.receiveShadow = true;
    scene.add(this.mesh);

    const gridHelper = new THREE.GridHelper(200, 50, 0x0b3b52, 0x0b3b52);
    gridHelper.position.y = 0.1;
    scene.add(gridHelper);
  }

  static getHeightAt(x: number, z: number) {
    return (
      Math.sin(x * 0.08) * 1.5 +
      Math.cos(z * 0.1) * 1.5 +
      Math.sin((x + z) * 0.05) * 0.8
    );
  }
}
