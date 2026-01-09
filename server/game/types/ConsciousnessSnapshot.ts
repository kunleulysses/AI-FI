export interface ConsciousnessSnapshot {
    hologram: {
        success: boolean;
        fidelity: number;
        realityLevel: number;
        projectionType: string;
        mood: string;
        mode: string;
        timestamp: number;
        enhancements: string[];
    } | null;
    sigilDNA: {
        id: string;
        sequence: string;
        evolutionaryPotential: number;
        healingScore: number;
        integration: number;
        createdAt: number;
    } | null;
    spiralMemory: {
        id: string;
        lastRecalled: number;
        resonanceScore: number;
        evolutionGen: number;
        signature: Record<string, number>;
    } | null;
    kairos: {
        breath: number;
        phase: string;
        coherence: number;
    };
}
