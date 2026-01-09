import * as THREE from 'three';

export class RemotePlayer extends THREE.Group {
    private mesh: THREE.Mesh;
    private targetPosition: THREE.Vector3;
    public readonly playerId: string;

    constructor(playerId: string, initialPosition: { x: number; y: number; z: number }) {
        super();
        this.playerId = playerId;
        this.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
        this.targetPosition = this.position.clone();

        // Visual representation: A slightly transparent cyan capsule
        const geometry = new THREE.CapsuleGeometry(0.5, 1.6, 4, 8);
        const material = new THREE.MeshStandardMaterial({
            color: 0x00ffff,
            roughness: 0.3,
            metalness: 0.5,
            transparent: true,
            opacity: 0.8
        });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;
        this.mesh.position.y = 0.8; // Center the capsule vertically
        this.add(this.mesh);

        // Add a floating label or glow later if needed
    }

    updatePosition(position: { x: number; y: number; z: number }) {
        this.targetPosition.set(position.x, position.y, position.z);
    }

    update(dt: number) {
        // Simple linear interpolation for smoothness
        // We interpolate 10% of the way to the target per frame (adjusted by dt)
        // A more robust solution would use a buffer, but this suffices for a prototype
        const lerpFactor = Math.min(dt * 10, 1);
        this.position.lerp(this.targetPosition, lerpFactor);

        // Optional: Face movement direction
        const velocity = new THREE.Vector3().subVectors(this.targetPosition, this.position);
        if (velocity.lengthSq() > 0.01) {
            const lookTarget = this.position.clone().add(velocity);
            lookTarget.y = this.position.y; // Keep upright
            this.lookAt(lookTarget);
        }
    }
}
