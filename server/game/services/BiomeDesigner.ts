import { createNoise2D } from 'simplex-noise';

export type BiomeProfile = {
    id: string;
    name: string;
    fogColor: number;
    groundColor: number;
    roughness: number;
    heightScale: number;
    assetRules: { assetId: string; density: number }[];
};

const BIOMES: Record<string, BiomeProfile> = {
    'neon_desert': {
        id: 'neon_desert',
        name: 'Neon Desert',
        fogColor: 0xff00ff,
        groundColor: 0x2a0a2a,
        roughness: 0.9,
        heightScale: 1.5,
        assetRules: [
            { assetId: 'cyber_monolith', density: 0.02 },
            { assetId: 'crystal_spire', density: 0.01 }
        ]
    },
    'misty_forest': {
        id: 'misty_forest',
        name: 'Misty Forest',
        fogColor: 0x00ffaa,
        groundColor: 0x0a2a1a,
        roughness: 0.6,
        heightScale: 3.0,
        assetRules: [
            { assetId: 'ruins_arch', density: 0.05 }
        ]
    },
    'void_plains': {
        id: 'void_plains',
        name: 'Void Plains',
        fogColor: 0x000000,
        groundColor: 0x111111,
        roughness: 0.2,
        heightScale: 0.5,
        assetRules: []
    }
};

export class BiomeDesigner {
    private noise2D: (x: number, y: number) => number;

    constructor() {
        this.noise2D = createNoise2D();
    }

    getBiomeForChunk(x: number, z: number): BiomeProfile {
        // Use low-frequency noise to determine biome regions
        // Scale coordinates so biomes are large (e.g. spans multiple chunks)
        const scale = 0.1;
        const value = this.noise2D(x * scale, z * scale);

        if (value < -0.3) return BIOMES['neon_desert'];
        if (value > 0.3) return BIOMES['misty_forest'];
        return BIOMES['void_plains'];
    }
}

export const biomeDesigner = new BiomeDesigner();
