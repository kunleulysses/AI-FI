import { GoogleGenerativeAI } from '@google/generative-ai';
import type { ConsciousnessState } from '../consciousness/ConsciousnessOrchestrator';
import type { QuestSnapshot } from '../state-store';
import { alignmentService } from '../factions/AlignmentService';

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-2.5-pro' }) : null;

type DialoguePayload = {
  npcId: string;
  npcName: string;
  mood: string;
  lines: string[];
};

const NPC_DEFINITIONS: Record<string, { name: string; persona: string; variants: Record<string, string[]> }> = {
  npc_weaver: {
    name: 'The Weaver',
    persona: 'Enigmatic, poetic, obsessed with the "tapestry" of reality. Speaks in metaphors about threads and patterns.',
    variants: {
      neutral: [
        'The sky is not static, traveler. It is a thought held in place by memory.',
        'I paint what the Spiral dreams. Do you dream, too?'
      ],
      expectant: [
        'Ah, you seek to change the horizon. The canvas is ready.',
        'Speak your intent. The Muse is listening.'
      ]
    }
  },
  keeper_intro: {
    name: 'Ion Keeper',
    persona: 'Ancient, serene, protective of the Sanctuary. Speaks with the weight of eons.',
    variants: {
      serene: [
        'The Sanctuary sings in harmony. You have steadied its breath.',
        'Walk gently—every inhale now nourishes the valley.'
      ],
      urgent: [
        'Coherence is slipping. Focus your breath with mine.',
        'Do not let the hologram fracture; the Sanctuary feels your doubt.'
      ],
      awakened: [
        'The crystal lattice answers you now. Phase doors listen for your steps.',
        'Take this moment—open the Gate and witness the bloom you carved.'
      ]
    }
  },
  seris_luminant: {
    name: 'Seris of the Chorus',
    persona: 'Zealous, radiant, believes in absolute order and light. Dislikes chaos/glitches.',
    variants: {
      hopeful: [
        'The gate glows upon you. Will you keep the Sanctuary bright, traveler?',
        'I can lend you sigil glyphs—if you promise to sing with the light.'
      ],
      disappointed: [
        'These fractures worry me. The Chorus withdraws when chaos reigns.',
        'Bring me light, not static. The Sanctuary deserves gentler hands.'
      ],
      exalted: [
        'Yes! The Bloom answers you with auric fire. The Chorus will remember.',
        'Take this crest; let it flare whenever you steady the Sanctuary.'
      ]
    }
  },
  vex_fracture: {
    name: 'Vex of the Fracture',
    persona: 'Chaotic, rebellious, loves entropy and glitches. Mocks order/stagnation.',
    variants: {
      amused: [
        'You survived the Gate? Good. Let’s see if you can stomach a little static.',
        'The Sanctuary needs scars to grow. Help me carve one.'
      ],
      bored: [
        'Too much calm makes me sleepy. Pitiful.',
        'Come back when the hologram screams again.'
      ],
      thrilled: [
        'Ha! You let the abyss breathe. Take this shard; it hums in your hands.',
        'Now you understand—fracture is a kind of prayer.'
      ]
    }
  }
};

async function pickMood(
  npcId: string,
  playerId: string,
  consciousness: ConsciousnessState,
  quest?: QuestSnapshot
): Promise<string> {
  switch (npcId) {
    case 'keeper_intro': {
      if (quest?.state?.objectives?.[2]?.current) return 'awakened';
      if (consciousness.hologram?.fidelity ?? 0 < 0.55) return 'urgent';
      return 'serene';
    }
    case 'seris_luminant': {
      const score = await alignmentService.getAlignmentScore('luminant_chorus', playerId);
      if (score > 20 || quest?.state?.objectives?.[0]?.current) return 'exalted';
      if (consciousness.hologram?.mode !== 'SOLAR_BLOOM') return 'disappointed';
      return score < -10 ? 'disappointed' : 'hopeful';
    }
    case 'vex_fracture': {
      const score = await alignmentService.getAlignmentScore('fracture_syndicate', playerId);
      if (score > 15) return 'thrilled';
      if (consciousness.hologram?.mode !== 'ABYSSAL_GLITCH') return 'bored';
      return 'amused';
    }
    case 'npc_weaver': {
      // If the player is on the quest 'weavers_task', show 'expectant'
      if (quest?.state?.id === 'weavers_task' && !quest.state.completedAt) return 'expectant';
      return 'neutral';
    }
    default:
      return 'serene';
  }
}

export async function getNpcDialogue(
  npcId: string,
  playerId: string,
  consciousness: ConsciousnessState,
  quest?: QuestSnapshot
): Promise<DialoguePayload | null> {
  const npc = NPC_DEFINITIONS[npcId];
  if (!npc) return null;

  const mood = await pickMood(npcId, playerId, consciousness, quest);
  const fallbackLines = npc.variants[mood] ?? npc.variants.serene ?? ["..."];

  // AI Generation
  if (model) {
    try {
      const prompt = `
        Roleplay as ${npc.name}.
        Persona: ${npc.persona}
        Current Mood: ${mood}
        
        Context:
        - World Coherence: ${consciousness.hologram?.fidelity ?? 0.5}
        - Active Quest: ${quest?.state?.title ?? 'None'}
        
        Generate 2 short, immersive dialogue lines for the player.
        Output JSON: { "lines": ["line 1", "line 2"] }
      `;

      const result = await model.generateContent(prompt);
      const response = JSON.parse(result.response.text().replace(/```json|```/g, ''));

      if (response.lines && Array.isArray(response.lines)) {
        console.log(`[NPC] 🗣️ Generated dialogue for ${npc.name} (${mood})`);
        return {
          npcId,
          npcName: npc.name,
          mood,
          lines: response.lines
        };
      }
    } catch (e) {
      console.warn(`[NPC] AI generation failed for ${npcId}, using fallback.`, e);
    }
  }

  return {
    npcId,
    npcName: npc.name,
    mood,
    lines: fallbackLines
  };
}
