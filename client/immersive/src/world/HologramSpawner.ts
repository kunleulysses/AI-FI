import * as THREE from 'three';
// import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export class HologramSpawner {
    private scene: THREE.Scene;
    private spawnedMeshes: Map<string, THREE.Object3D> = new Map();
    private interactor?: import('../gameplay/interactions/Interactor').Interactor;

    constructor(scene: THREE.Scene, interactor?: import('../gameplay/interactions/Interactor').Interactor) {
        this.scene = scene;
        this.interactor = interactor;
    }

    async spawn(id: string, assetId: string, position: THREE.Vector3 = new THREE.Vector3(0, 0, -5)) {
        if (this.spawnedMeshes.has(id)) return;

        console.log(`[HologramSpawner] 🧊 Spawning asset: ${assetId}`);

        let mesh: THREE.Object3D | null = null;

        if (assetId.startsWith('procedural://')) {
            // Handle Procedural Fallback
            const seed = parseInt(assetId.split('/').pop() || '0');
            mesh = this.createProceduralMesh(seed);
        } else {
            // Load Real Asset
            const { assetLibrary } = await import('./AssetLibrary');
            mesh = await assetLibrary.loadAsset(assetId);
        }

        if (mesh) {
            // Normalize scale
            const box = new THREE.Box3().setFromObject(mesh);
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 2.0 / maxDim; // Target 2 meters
            mesh.scale.setScalar(scale);

            mesh.position.copy(position);

            // Add holographic material effect (optional, maybe keep original materials for AAAA look?)
            // For now, let's keep the holographic look as it fits the theme, but maybe make it higher quality
            mesh.traverse((child) => {
                if ((child as THREE.Mesh).isMesh) {
                    const m = child as THREE.Mesh;
                    m.material = new THREE.MeshStandardMaterial({
                        color: 0x00ffff,
                        emissive: 0x0044aa,
                        emissiveIntensity: 0.5,
                        transparent: true,
                        opacity: 0.8,
                        wireframe: false,
                        roughness: 0.2,
                        metalness: 0.9
                    });
                }
            });

            this.scene.add(mesh);
            this.spawnedMeshes.set(id, mesh);

            // Register Interaction
            if (this.interactor && mesh.userData.interactionPrompt) {
                this.interactor.addTarget(mesh, {
                    prompt: mesh.userData.interactionPrompt,
                    onActivate: () => {
                        console.log(`[Hologram] Interacted with ${id}`);
                        import('../core/events/EventBus').then(({ eventBus }) => {
                            eventBus.emit('ambient:event', {
                                id: `interact_${id}`,
                                title: 'Artifact Resonance',
                                description: mesh.userData.interactionEffect || 'The object hums with energy.',
                                instanceId: `interact_${id}_${Date.now()}`,
                                expiresAt: Date.now() + 3000
                            });
                        });
                    }
                });
            }

            // Animate entry
            mesh.scale.setScalar(0);
            const targetScale = scale;
            let t = 0;
            const animate = () => {
                if (t >= 1) return;
                t += 0.02;
                const s = THREE.MathUtils.lerp(0, targetScale, -Math.pow(2, -10 * t) + 1); // Ease out expo
                mesh.scale.setScalar(s);
                requestAnimationFrame(animate);
            };
            animate();
        } else {
            console.warn(`[HologramSpawner] Failed to load asset ${assetId}`);
        }
    }

    clear() {
        this.spawnedMeshes.forEach((mesh) => {
            this.scene.remove(mesh);
        });
        this.spawnedMeshes.clear();
    }

    private createProceduralMesh(seed: number): THREE.Object3D {
        const group = new THREE.Group();

        // Deterministic Random based on seed
        const rng = () => {
            const x = Math.sin(seed++) * 10000;
            return x - Math.floor(x);
        };

        // Random Geometry
        const type = Math.floor(rng() * 3);
        let geometry: THREE.BufferGeometry;

        if (type === 0) geometry = new THREE.IcosahedronGeometry(1, 0);
        else if (type === 1) geometry = new THREE.OctahedronGeometry(1, 0);
        else geometry = new THREE.TetrahedronGeometry(1, 0);

        // Glowing Material
        const color = new THREE.Color().setHSL(rng(), 0.8, 0.5);
        const material = new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.5 + rng() * 0.5,
            roughness: 0.2,
            metalness: 0.8,
            wireframe: rng() > 0.8
        });

        const mesh = new THREE.Mesh(geometry, material);

        // Add inner glow/core
        const coreGeom = new THREE.IcosahedronGeometry(0.5, 1);
        const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
        const core = new THREE.Mesh(coreGeom, coreMat);
        mesh.add(core);

        // Add simple rotation animation script to userData for the update loop (if we had one)
        // For now, just static cool shape

        group.add(mesh);
        return group;
    }
}
