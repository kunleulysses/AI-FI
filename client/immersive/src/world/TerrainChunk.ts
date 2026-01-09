import * as THREE from 'three';

export class TerrainChunk {
    public mesh: THREE.Mesh;
    public x: number;
    public z: number;
    public size: number;
    private scene: THREE.Scene;
    private currentLOD: number = 0;
    private baseBiome: any;

    constructor(x: number, z: number, size: number, scene: THREE.Scene) {
        this.x = x;
        this.z = z;
        this.size = size;
        this.scene = scene;

        // Start with highest detail (LOD 0)
        const geometry = this.createGeometryAtLOD(0);

        const material = new THREE.MeshStandardMaterial({
            color: 0x283618,
            roughness: 0.8,
            metalness: 0.1,
            flatShading: true,
            side: THREE.DoubleSide
        });

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.rotation.x = -Math.PI / 2;
        this.mesh.position.set(this.x * this.size, 0, this.z * this.size);
        this.mesh.receiveShadow = true;

        scene.add(this.mesh);
    }

    private createGeometryAtLOD(lod: number): THREE.PlaneGeometry {
        // LOD 0: 64 segments (high detail, near player)
        // LOD 1: 32 segments (medium detail)
        // LOD 2: 16 segments (low detail, far from player)
        const segments = [64, 32, 16][lod] || 16;

        const geometry = new THREE.PlaneGeometry(this.size, this.size, segments, segments);
        const pos = geometry.attributes.position;

        const worldX = this.x * this.size;
        const worldZ = this.z * this.size;

        for (let i = 0; i < pos.count; i++) {
            const lx = pos.getX(i);
            const ly = pos.getY(i);

            const absX = worldX + lx;
            const absZ = worldZ - ly;

            const height = this.getHeightAt(absX, absZ);
            pos.setZ(i, height);
        }

        geometry.computeVertexNormals();
        return geometry;
    }

    updateLOD(playerPosition: THREE.Vector3) {
        const chunkCenter = new THREE.Vector3(
            this.x * this.size + this.size / 2,
            0,
            this.z * this.size + this.size / 2
        );
        const distance = playerPosition.distanceTo(chunkCenter);

        let targetLOD = 0;
        if (distance > 128) targetLOD = 2;
        else if (distance > 64) targetLOD = 1;

        if (targetLOD !== this.currentLOD) {
            this.currentLOD = targetLOD;
            const newGeometry = this.createGeometryAtLOD(targetLOD);
            this.mesh.geometry.dispose();
            this.mesh.geometry = newGeometry;
        }
    }

    private getHeightAt(x: number, z: number): number {
        // Simple multi-octave noise simulation using sin/cos
        // In a real AAAA implementation, we'd use SimplexNoise
        return (
            Math.sin(x * 0.05) * 2.0 +
            Math.cos(z * 0.05) * 2.0 +
            Math.sin((x + z) * 0.02) * 4.0 +
            Math.sin(x * 0.1 + z * 0.1) * 0.5
        );
    }

    dispose(scene: THREE.Scene) {
        scene.remove(this.mesh);
        this.mesh.geometry.dispose();
        (this.mesh.material as THREE.Material).dispose();

        // Clean up spawned assets
        for (const asset of this.spawnedAssets) {
            if (asset.mesh) {
                scene.remove(asset.mesh);
            } else {
                scene.remove(asset);
            }
        }
        this.spawnedAssets = [];
    }

    async applyBiome(biome: any) {
        const material = this.mesh.material as THREE.MeshStandardMaterial;

        // Store biome for blending calculations
        this.baseBiome = biome;

        material.color.setHex(biome.groundColor);
        material.roughness = biome.roughness;

        // Spawn assets based on biome rules
        if (biome.assetRules && biome.assetRules.length > 0) {
            await this.spawnBiomeAssets(biome.assetRules);
        }
    }

    private async spawnBiomeAssets(rules: { assetId: string; density: number }[]) {
        for (const rule of rules) {
            // Calculate how many assets to spawn based on density
            const chunkArea = this.size * this.size;
            const expectedCount = chunkArea * rule.density;
            const count = Math.floor(expectedCount + Math.random()); // Probabilistic rounding

            for (let i = 0; i < count; i++) {
                // Random position within chunk
                const localX = (Math.random() - 0.5) * this.size;
                const localZ = (Math.random() - 0.5) * this.size;
                const worldX = this.x * this.size + localX;
                const worldZ = this.z * this.size + localZ;
                const height = this.getHeightAt(worldX, worldZ);

                const position = new THREE.Vector3(worldX, height + 1, worldZ);

                // Special handling for resonance nodes
                if (rule.assetId === 'resonance_node') {
                    await this.spawnResonanceNode(position);
                } else {
                    // Use AssetLibrary for other assets
                    await this.spawnAsset(rule.assetId, position);
                }
            }
        }
    }

    private async spawnResonanceNode(position: THREE.Vector3) {
        const { ResonanceNode } = await import('../entities/ResonanceNode');
        const node = new ResonanceNode(this.scene, position);
        this.spawnedAssets.push(node);
    }

    private async spawnAsset(assetId: string, position: THREE.Vector3) {
        const { assetLibrary } = await import('./AssetLibrary');
        const asset = await assetLibrary.loadAsset(assetId);
        if (asset) {
            asset.position.copy(position);
            this.scene.add(asset);
            this.spawnedAssets.push(asset);
        }
    }

    private spawnedAssets: any[] = [];

    updateBiomeBlending(neighborBiomes: Map<string, any>) {
        if (!this.baseBiome) return;

        const material = this.mesh.material as THREE.MeshStandardMaterial;
        const chunkCenter = new THREE.Vector3(
            this.x * this.size + this.size / 2,
            0,
            this.z * this.size + this.size / 2
        );

        // Calculate blend weights based on distance to neighboring chunks
        let totalWeight = 1;
        let blendedColor = new THREE.Color(this.baseBiome.groundColor);
        let blendedRoughness = this.baseBiome.roughness;

        for (const [key, biome] of neighborBiomes) {
            const [nx, nz] = key.split(',').map(Number);
            const neighborCenter = new THREE.Vector3(
                nx * this.size + this.size / 2,
                0,
                nz * this.size + this.size / 2
            );

            const distance = chunkCenter.distanceTo(neighborCenter);
            const blendRadius = this.size * 1.5; // Blend within 1.5 chunk radius

            if (distance < blendRadius) {
                const weight = 1 - (distance / blendRadius);
                const neighborColor = new THREE.Color(biome.groundColor);
                blendedColor.lerp(neighborColor, weight * 0.3); // Gentle blend
                blendedRoughness = THREE.MathUtils.lerp(blendedRoughness, biome.roughness, weight * 0.3);
                totalWeight += weight;
            }
        }

        material.color.copy(blendedColor);
        material.roughness = blendedRoughness / totalWeight;
    }
}
