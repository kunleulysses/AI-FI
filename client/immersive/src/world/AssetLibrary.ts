import * as THREE from 'three';
// import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

type AssetManifest = {
    id: string;
    url: string;
    type: 'prop' | 'structure' | 'character';
    tags: string[];
};

// Mock Manifest - In production this would come from S3/DB
const ASSET_MANIFEST: AssetManifest[] = [
    { id: 'ruins_arch', url: '/assets/models/ruins_arch.glb', type: 'structure', tags: ['ancient', 'ruins', 'stone'] },
    { id: 'crystal_spire', url: '/assets/models/crystal_spire.glb', type: 'structure', tags: ['mystic', 'crystal', 'magic'] },
    { id: 'cyber_monolith', url: '/assets/models/cyber_monolith.glb', type: 'prop', tags: ['scifi', 'tech', 'dark'] }
];

export class AssetLibrary {
    private cache: Map<string, THREE.Group> = new Map();

    constructor() {
        // this.loader = new GLTFLoader(); // Unused for now
    }

    async loadAsset(id: string): Promise<THREE.Group | null> {
        if (this.cache.has(id)) {
            return this.cache.get(id)!.clone();
        }

        const asset = ASSET_MANIFEST.find(a => a.id === id);
        if (!asset) {
            console.warn(`[AssetLibrary] Asset not found: ${id}`);
            return null;
        }

        try {
            // For now, since we don't have real GLBs, we'll return a placeholder
            // In a real implementation, this would be:
            // const gltf = await this.loader.loadAsync(asset.url);
            // this.cache.set(id, gltf.scene);
            // return gltf.scene.clone();

            console.log(`[AssetLibrary] Loading placeholder for: ${id}`);
            return this.createPlaceholder(asset);
        } catch (error) {
            console.error(`[AssetLibrary] Failed to load ${id}:`, error);
            return null;
        }
    }

    private createPlaceholder(asset: AssetManifest): THREE.Group {
        const group = new THREE.Group();
        let geometry: THREE.BufferGeometry;
        let material: THREE.Material;

        if (asset.type === 'structure') {
            geometry = new THREE.BoxGeometry(2, 4, 2);
            material = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.8 });
        } else {
            geometry = new THREE.OctahedronGeometry(1);
            material = new THREE.MeshStandardMaterial({ color: 0x00ffff, wireframe: true });
        }

        const mesh = new THREE.Mesh(geometry, material);
        group.add(mesh);

        // Add label
        // (Text sprite logic omitted for brevity)

        this.cache.set(asset.id, group);
        return group.clone();
    }

    getAssetsByTag(tag: string): AssetManifest[] {
        return ASSET_MANIFEST.filter(a => a.tags.includes(tag));
    }
}

export const assetLibrary = new AssetLibrary();
