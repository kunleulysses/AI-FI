import * as THREE from 'three';

export class Relic {
    public readonly mesh: THREE.Mesh;
    private time = 0;
    private initialY: number;

    constructor(scene: THREE.Scene, position: THREE.Vector3) {
        const geometry = new THREE.ConeGeometry(0.3, 0.6, 4);
        const material = new THREE.MeshStandardMaterial({
            color: 0xffd700,
            emissive: 0xffaa00,
            emissiveIntensity: 0.5,
            metalness: 1,
            roughness: 0.2
        });

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.copy(position);
        this.initialY = position.y;
        this.mesh.castShadow = true;

        scene.add(this.mesh);
    }

    update(dt: number) {
        this.time += dt;
        this.mesh.rotation.y += dt;
        this.mesh.position.y = this.initialY + Math.sin(this.time * 2) * 0.1;
    }

    collect() {
        if (this.mesh.parent) {
            this.mesh.parent.remove(this.mesh);
        }
    }
}
