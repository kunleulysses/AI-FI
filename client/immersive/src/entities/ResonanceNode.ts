import * as THREE from 'three';

export class ResonanceNode {
    public readonly mesh: THREE.Group;
    private crystal: THREE.Mesh;
    private time = 0;
    private active = true;

    constructor(scene: THREE.Scene, position: THREE.Vector3) {
        this.mesh = new THREE.Group();
        this.mesh.position.copy(position);

        // Crystal Geometry
        const geometry = new THREE.OctahedronGeometry(0.5, 0);
        const material = new THREE.MeshStandardMaterial({
            color: 0x00ffff,
            emissive: 0x0088ff,
            emissiveIntensity: 0.5,
            roughness: 0.2,
            metalness: 0.8,
            transparent: true,
            opacity: 0.9
        });

        this.crystal = new THREE.Mesh(geometry, material);
        this.mesh.add(this.crystal);

        // Inner Glow
        const glowGeo = new THREE.OctahedronGeometry(0.3, 0);
        const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
        this.mesh.add(new THREE.Mesh(glowGeo, glowMat));

        scene.add(this.mesh);
    }

    update(dt: number) {
        if (!this.active) return;
        this.time += dt;

        // Float animation
        this.crystal.position.y = Math.sin(this.time * 1.5) * 0.2;
        this.crystal.rotation.y += dt * 0.5;
        this.crystal.rotation.x = Math.sin(this.time * 0.5) * 0.1;
    }

    collect() {
        this.active = false;
        this.mesh.visible = false;
        // Could play a sound or particle effect here
    }

    reset() {
        this.active = true;
        this.mesh.visible = true;
    }
}
