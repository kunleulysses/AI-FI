export type CurrentId = 'luminant_chorus' | 'fracture_syndicate' | 'river_wardens';

export interface CurrentDefinition {
  id: CurrentId;
  name: string;
  description: string;
  preferredModes: string[];
  preferredCoherence: { min: number; max: number };
  sigilBias: 'high' | 'balanced' | 'low';
  associatedNpcIds: string[];
}

export const currents: Record<CurrentId, CurrentDefinition> = {
  luminant_chorus: {
    id: 'luminant_chorus',
    name: 'Luminant Chorus',
    description: 'Seekers who believe the Sanctuary must blaze with immaculate clarity.',
    preferredModes: ['SOLAR_BLOOM', 'AURORA_CRADLE'],
    preferredCoherence: { min: 0.7, max: 1 },
    sigilBias: 'high',
    associatedNpcIds: ['seris_luminant']
  },
  fracture_syndicate: {
    id: 'fracture_syndicate',
    name: 'Fracture Syndicate',
    description: 'Radicals who believe controlled entropy strengthens the Spiral.',
    preferredModes: ['ABYSSAL_GLITCH'],
    preferredCoherence: { min: 0, max: 0.55 },
    sigilBias: 'low',
    associatedNpcIds: ['vex_fracture']
  },
  river_wardens: {
    id: 'river_wardens',
    name: 'River Wardens',
    description: 'Caretakers striving to keep Kairos breath balanced and smooth.',
    preferredModes: ['CRYSTAL_STILLNESS'],
    preferredCoherence: { min: 0.4, max: 0.75 },
    sigilBias: 'balanced',
    associatedNpcIds: ['keeper_intro']
  }
};
