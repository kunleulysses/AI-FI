import * as THREE from 'three';

export class Door {
    public readonly mesh: THREE.Group;
    private doorMesh: THREE.Mesh;
    private isOpen = false;
    private locked = false;
    private lockedMessage = 'The gate hums shut.';

    constructor(scene: THREE.Scene, position: THREE.Vector3) {
        this.mesh = new THREE.Group();
        this.mesh.position.copy(position);

        // Frame
        const frameGeo = new THREE.BoxGeometry(2.2, 3.2, 0.4);
        const frameMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.position.y = 1.6;
        frame.castShadow = true;
        frame.receiveShadow = true;
        this.mesh.add(frame);

        // Door Panel
        const doorGeo = new THREE.BoxGeometry(2, 3, 0.2);
        const doorMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
        this.doorMesh = new THREE.Mesh(doorGeo, doorMat);
        this.doorMesh.position.set(0, 1.5, 0);
        this.doorMesh.castShadow = true;
        this.doorMesh.receiveShadow = true;

        // Pivot point for the door
        const pivot = new THREE.Group();
        pivot.position.set(1, 0, 0); // Hinge on the right
        this.doorMesh.position.x = -1; // Offset door relative to pivot
        pivot.add(this.doorMesh);
        pivot.position.set(1, 0, 0.1); // Position pivot in frame

        this.mesh.add(pivot);
        this.doorMesh = pivot as unknown as THREE.Mesh; // Hack to treat pivot as the animatable object

        scene.add(this.mesh);
    }

    toggle() {
        if (this.locked) {
            return;
        }
        this.isOpen = !this.isOpen;
        // Simple animation (instant for now, or lerp in update if we had one)
        if (this.isOpen) {
            this.doorMesh.rotation.y = Math.PI / 2;
        } else {
            this.doorMesh.rotation.y = 0;
        }
    }

    get prompt(): string {
        if (this.locked) {
            return this.lockedMessage;
        }
        return this.isOpen ? 'Close Door [E]' : 'Open Door [E]';
    }

    setLocked(state: boolean, message?: string) {
        this.locked = state;
        if (message) this.lockedMessage = message;
        if (state) {
            this.isOpen = false;
            this.doorMesh.rotation.y = 0;
        }
    }

    isLocked() {
        return this.locked;
    }
}
