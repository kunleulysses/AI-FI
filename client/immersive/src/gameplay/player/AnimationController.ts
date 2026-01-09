import * as THREE from 'three';

export class AnimationController {
    private group: THREE.Group;
    private head: THREE.Mesh;
    private torso: THREE.Mesh;
    private leftHand: THREE.Mesh;
    private rightHand: THREE.Mesh;
    private leftLeg: THREE.Mesh;
    private rightLeg: THREE.Mesh;
    private cape: THREE.Points;

    private time = 0;
    private state: 'idle' | 'walk' | 'run' | 'jump' | 'float' = 'idle';
    private moveSpeed = 0;

    constructor() {
        this.group = new THREE.Group();

        // Materials
        const bodyMat = new THREE.MeshStandardMaterial({
            color: 0x88c8ff,
            roughness: 0.2,
            metalness: 0.8,
            emissive: 0x004488,
            emissiveIntensity: 0.2
        });
        const jointMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });

        // Head
        this.head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 1), bodyMat);
        this.head.position.y = 1.6;
        this.group.add(this.head);

        // Torso (Floating segments)
        this.torso = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 0.6, 6), bodyMat);
        this.torso.position.y = 1.1;
        this.group.add(this.torso);

        // Hands (Floating)
        this.leftHand = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), bodyMat);
        this.leftHand.position.set(-0.4, 1.1, 0);
        this.group.add(this.leftHand);

        this.rightHand = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), bodyMat);
        this.rightHand.position.set(0.4, 1.1, 0);
        this.group.add(this.rightHand);

        // Legs (Floating)
        this.leftLeg = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 4), jointMat);
        this.leftLeg.position.set(-0.2, 0.4, 0);
        this.leftLeg.rotation.x = Math.PI;
        this.group.add(this.leftLeg);

        this.rightLeg = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 4), jointMat);
        this.rightLeg.position.set(0.2, 0.4, 0);
        this.rightLeg.rotation.x = Math.PI;
        this.group.add(this.rightLeg);

        // Cape (Particles)
        const capeGeo = new THREE.BufferGeometry();
        const capePos = new Float32Array(30 * 3);
        capeGeo.setAttribute('position', new THREE.BufferAttribute(capePos, 3));
        this.cape = new THREE.Points(capeGeo, new THREE.PointsMaterial({
            color: 0x00ffff,
            size: 0.05,
            transparent: true,
            opacity: 0.6
        }));
        this.group.add(this.cape);
    }

    get object() {
        return this.group;
    }

    setState(state: 'idle' | 'walk' | 'run' | 'jump' | 'float', speed: number) {
        this.state = state;
        this.moveSpeed = speed;
    }

    update(dt: number) {
        this.time += dt;
        const t = this.time;

        // Idle Hover
        const hoverY = Math.sin(t * 2) * 0.05;
        this.torso.position.y = 1.1 + hoverY;
        this.head.position.y = 1.6 + hoverY * 0.8;

        // Procedural Animation based on State
        if (this.state === 'walk' || this.state === 'run') {
            const freq = this.state === 'run' ? 15 : 8;
            const amp = this.state === 'run' ? 0.3 : 0.2;

            // Leg Cycle
            this.leftLeg.position.z = Math.sin(t * freq) * amp;
            this.leftLeg.position.y = 0.4 + Math.max(0, Math.cos(t * freq)) * 0.1;

            this.rightLeg.position.z = Math.sin(t * freq + Math.PI) * amp;
            this.rightLeg.position.y = 0.4 + Math.max(0, Math.cos(t * freq + Math.PI)) * 0.1;

            // Arm Swing
            this.leftHand.position.z = Math.sin(t * freq + Math.PI) * amp;
            this.rightHand.position.z = Math.sin(t * freq) * amp;

            // Tilt
            this.group.rotation.z = Math.sin(t * freq) * 0.02;
        } else {
            // Reset to Idle
            this.leftLeg.position.z = THREE.MathUtils.lerp(this.leftLeg.position.z, 0, dt * 5);
            this.rightLeg.position.z = THREE.MathUtils.lerp(this.rightLeg.position.z, 0, dt * 5);
            this.leftHand.position.z = THREE.MathUtils.lerp(this.leftHand.position.z, 0, dt * 5);
            this.rightHand.position.z = THREE.MathUtils.lerp(this.rightHand.position.z, 0, dt * 5);
            this.group.rotation.z = THREE.MathUtils.lerp(this.group.rotation.z, 0, dt * 5);
        }

        // Cape Physics (Simple Trail)
        const positions = this.cape.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < 30; i++) {
            // Trail behind torso
            positions.setXYZ(i,
                (Math.random() - 0.5) * 0.2,
                1.0 + (Math.random() - 0.5) * 0.5 - (i * 0.02),
                -0.2 - (i * 0.05) - (this.moveSpeed * 0.05)
            );
        }
        positions.needsUpdate = true;
    }
}
