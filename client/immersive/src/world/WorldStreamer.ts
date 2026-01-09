import * as THREE from 'three';
import { TerrainChunk } from './TerrainChunk';

export class WorldStreamer {
    private scene: THREE.Scene;
    private chunks: Map<string, TerrainChunk> = new Map();
    private chunkSize: number = 64;
    private renderDistance: number = 2; // Radius in chunks
    private playerChunk: { x: number, z: number } = { x: 0, z: 0 };

    constructor(scene: THREE.Scene) {
        this.scene = scene;
    }

    update(playerPosition: THREE.Vector3) {
        // Calculate current chunk coordinates
        // Offset by half size because PlaneGeometry is centered
        const currentChunkX = Math.round(playerPosition.x / this.chunkSize);
        const currentChunkZ = Math.round(playerPosition.z / this.chunkSize);

        if (currentChunkX !== this.playerChunk.x || currentChunkZ !== this.playerChunk.z) {
            this.playerChunk = { x: currentChunkX, z: currentChunkZ };
            this.updateChunks();
        }

        // Update LOD for all visible chunks
        for (const chunk of this.chunks.values()) {
            chunk.updateLOD(playerPosition);
        }

        // Update biome blending for all visible chunks
        this.updateBiomeBlending();
    }

    private updateBiomeBlending() {
        for (const [key, chunk] of this.chunks) {
            // Get biomes of neighboring chunks
            const neighborBiomes = new Map<string, any>();
            const [x, z] = key.split(',').map(Number);

            // Check all 8 neighbors
            for (let dx = -1; dx <= 1; dx++) {
                for (let dz = -1; dz <= 1; dz++) {
                    if (dx === 0 && dz === 0) continue;
                    const neighborKey = `${x + dx},${z + dz}`;
                    const neighbor = this.chunks.get(neighborKey);
                    if (neighbor && (neighbor as any).baseBiome) { // Assuming TerrainChunk has a baseBiome property
                        neighborBiomes.set(neighborKey, (neighbor as any).baseBiome);
                    }
                }
            }

            if (neighborBiomes.size > 0) {
                chunk.updateBiomeBlending(neighborBiomes);
            }
        }
    }

    private updateChunks() {
        const activeKeys = new Set<string>();

        // 1. Identify chunks that should be visible
        for (let x = -this.renderDistance; x <= this.renderDistance; x++) {
            for (let z = -this.renderDistance; z <= this.renderDistance; z++) {
                const chunkX = this.playerChunk.x + x;
                const chunkZ = this.playerChunk.z + z;
                const key = `${chunkX},${chunkZ}`;
                activeKeys.add(key);

                if (!this.chunks.has(key)) {
                    this.createChunk(chunkX, chunkZ);
                }
            }
        }

        // 2. Remove chunks that are out of range
        for (const [key, chunk] of this.chunks) {
            if (!activeKeys.has(key)) {
                chunk.dispose(this.scene);
                this.chunks.delete(key);
            }
        }
    }

    private async createChunk(x: number, z: number) {
        // Check if chunk was previously discovered
        try {
            const checkResponse = await fetch(`/api/world/chunk/${x}/${z}/saved`);
            if (checkResponse.ok) {
                const checkData = await checkResponse.json();

                if (checkData.exists) {
                    // Load existing chunk
                    const savedChunk = checkData.chunk;
                    const chunk = new TerrainChunk(x, z, this.chunkSize, this.scene);
                    this.chunks.set(`${x},${z}`, chunk);

                    // Apply saved biome
                    await chunk.applyBiome(savedChunk.biomeData);
                    console.log(`[WorldStreamer] 📦 Loaded saved chunk ${x},${z}`);
                    return;
                }
            }
        } catch (error) {
            console.warn(`[WorldStreamer] Failed to check saved chunk`, error);
        }

        // Create new chunk
        const chunk = new TerrainChunk(x, z, this.chunkSize, this.scene);
        this.chunks.set(`${x},${z}`, chunk);

        // Fetch biome data and save to database
        try {
            const response = await fetch(`/api/world/chunk/${x}/${z}`);
            if (response.ok) {
                const data = await response.json();
                await chunk.applyBiome(data.biome);

                // Save chunk to database
                await fetch('/api/world/chunk/save', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        chunkX: x,
                        chunkZ: z,
                        biomeId: data.biome.id,
                        biomeData: data.biome,
                        spawnedAssets: [] // Will be populated with actual asset positions
                    })
                });

                console.log(`[WorldStreamer] 🌱 Created and saved new chunk ${x},${z}`);
            }
        } catch (error) {
            console.warn(`[WorldStreamer] Failed to fetch/save chunk data for ${x},${z}`, error);
        }
    }
}
