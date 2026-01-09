export interface QuestObjective {
  id: string;
  description: string;
  type?: 'interaction' | 'movement' | 'dialogue' | 'action';

  // Static objectives (existing)
  target?: string;
  required?: number;
  current?: number;

  // Consciousness-driven objectives (new)
  consciousnessGoal?: {
    type: 'hologram' | 'sigil' | 'memory' | 'kairos';
    metric: string;
    threshold: number;
    currentValue?: number;
  };
}

export interface QuestState {
  id: string;
  title: string;
  objectives: QuestObjective[];
  completedAt?: number;
}
