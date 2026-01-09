import { consciousnessBridge } from '../ConsciousnessBridge';
import type {
  HolographicProjectionRequest,
  ConsciousnessStateSnapshot,
  HolographicProjectionSummary,
  SpiralMemoryInput,
  SpiralMemorySnapshot,
  SpiralRecallSummary,
  SigilDNAEncodingSummary
} from '../../consciousness/services/types';

type HolographicService = {
  project: (req: HolographicProjectionRequest, state: ConsciousnessStateSnapshot) => Promise<HolographicProjectionSummary>;
};

type RSMSService = {
  writeMemory: (input: SpiralMemoryInput) => Promise<SpiralMemorySnapshot>;
  recall: (input: SpiralMemoryInput) => Promise<SpiralRecallSummary[]>;
};

type SigilService = {
  encodeReality: (payload: { id: string; holographicProjection: any; consciousnessState: ConsciousnessStateSnapshot }) => Promise<SigilDNAEncodingSummary>;
};

export interface ConsciousnessCycleResult {
  projection: HolographicProjectionSummary;
  memory: SpiralMemorySnapshot;
  resonance: SpiralRecallSummary[];
  sigilDNA: SigilDNAEncodingSummary;
}

export class ConsciousnessAdapters {
  private holographic: HolographicService | null = null;
  private rsms: RSMSService | null = null;
  private sigilDNA: SigilService | null = null;

  private async ensureServices() {
    if (!this.holographic) {
      this.holographic = (await consciousnessBridge.loadModule('services/HolographicService')) as HolographicService | null;
    }
    if (!this.rsms) {
      this.rsms = (await consciousnessBridge.loadModule('services/RSMSService')) as RSMSService | null;
    }
    if (!this.sigilDNA) {
      this.sigilDNA = (await consciousnessBridge.loadModule('services/SigilDNAService')) as SigilService | null;
    }
  }

  async runCycle(request: HolographicProjectionRequest, state: ConsciousnessStateSnapshot): Promise<ConsciousnessCycleResult> {
    await this.ensureServices();

    const projection =
      (await this.holographic?.project(request, state)) ??
      ({
        success: false,
        fidelity: 0,
        realityLevel: 0,
        projectionType: request.region,
        mood: request.weather ?? 'static',
        mode: 'ABYSSAL_GLITCH',
        timestamp: Date.now(),
        enhancements: []
      } satisfies HolographicProjectionSummary);

    const memoryPayload: SpiralMemoryInput = {
      content: `Cycle ${state.breath ?? 0} :: ${projection.projectionType}`,
      type: 'world_state_snapshot',
      tags: request.objectives,
      emotion: projection.mood
    };

    const memory =
      (await this.rsms?.writeMemory(memoryPayload)) ??
      ({
        id: `memory_${Date.now()}`,
        lastRecalled: Date.now(),
        evolutionGen: 0,
        resonanceScore: 0,
        signature: {}
      } satisfies SpiralMemorySnapshot);

    const resonance = (await this.rsms?.recall({ content: memoryPayload.content, type: memoryPayload.type })) ?? [];

    const sigilDNA =
      (await this.sigilDNA?.encodeReality({
        id: `world_reality_${Date.now()}`,
        holographicProjection: projection,
        consciousnessState: state
      })) ??
      ({
        id: `encoded_reality_${Date.now()}`,
        sequence: 'ΦΨΩΛ',
        evolutionaryPotential: 0,
        healingScore: 0,
        integration: 0,
        createdAt: Date.now()
      } satisfies SigilDNAEncodingSummary);

    return { projection, memory, resonance, sigilDNA };
  }
}
