export interface ConsciousnessStateSnapshot {
  phi: number;
  awareness: number;
  coherence: number;
  integration?: number;
  breath?: number;
  phase?: string;
}

export interface HolographicProjectionRequest {
  region: string;
  weather?: string;
  objectives?: string[];
  dimensions?: {
    spatial: number;
    temporal: number;
  };
  complexity?: number;
  seed?: number | string;
  mood?: string;
}

export interface HolographicProjectionSummary {
  success: boolean;
  fidelity: number;
  realityLevel: number;
  projectionType: string;
  mood: string;
  mode: string;
  timestamp: number;
  enhancements: string[];
  errors?: string[];
}

export interface SpiralMemoryInput {
  content: string;
  type: string;
  tags?: string[];
  emotion?: string;
}

export interface SpiralMemorySnapshot {
  id: string;
  lastRecalled: number;
  evolutionGen: number;
  resonanceScore: number;
  signature: Record<string, number>;
}

export interface SpiralRecallSummary {
  id: string;
  resonance: number;
  updatedAt: number;
}

export interface SigilDNAEncodingSummary {
  id: string;
  sequence: string;
  evolutionaryPotential: number;
  healingScore: number;
  integration: number;
  createdAt: number;
}
