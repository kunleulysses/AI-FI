import { GoogleGenerativeAI } from '@google/generative-ai';
import { db } from '../../db';
import { artUpdatePlans } from '@shared/schema';
import { worldTelemetryService } from './WorldTelemetryService';

export interface ArtUpdatePlan {
  regionId: string;
  targetMode: string;
  reason: string;
  assets: {
    type: 'skybox' | 'texture' | 'sigil' | 'ui_theme' | 'video_skybox' | 'mesh';
    prompt: string;
    metadata?: Record<string, any>;
  }[];
}

export class ArtDirectorService {
  private genAI: GoogleGenerativeAI | null = null;
  private model: any;

  constructor() {
    if (process.env.GEMINI_API_KEY) {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
    } else {
      console.warn('[ArtDirector] GEMINI_API_KEY missing. Art Director is offline.');
    }
  }

  async generateUpdatePlan(regionId: string): Promise<ArtUpdatePlan | null> {
    if (!this.model) return null;

    try {
      const telemetry = await worldTelemetryService.getTelemetry();

      const prompt = `
        You are the Art Director of AION, a digital world that evolves based on consciousness.
        
        Current World Telemetry:
        - Consciousness Mode: ${telemetry.consciousness?.hologram?.mode || 'Unknown'}
        - Coherence: ${telemetry.consciousness?.spiralMemory?.resonanceScore || 0.5}
        - Act Stage: ${telemetry.actStage}
        - Active Biomes: ${JSON.stringify(telemetry.activeBiomes)}
        - Recent Events: ${JSON.stringify(telemetry.recentEvents)}
        
        Target Region: ${regionId}
        
        Task:
        Analyze the telemetry. Decide how the visual style of the '${regionId}' region should evolve to reflect this state.
        Propose a set of art assets (skybox, textures, etc.) to generate.
        
        Output JSON format:
        {
          "targetMode": "Name of the new visual mode (e.g. SOLAR_BLOOM, CRYSTAL_STILLNESS)",
          "reason": "Brief explanation of why this change is happening based on telemetry.",
          "assets": [
            {
              "type": "skybox",
              "prompt": "Detailed prompt for an equirectangular skybox image...",
              "metadata": { "style": "oil painting", "mood": "ethereal" }
            },
            {
              "type": "video_skybox",
              "prompt": "Cinematic 4k video of swirling nebula, slow motion, seamless loop...",
              "metadata": { "duration": "5s", "loop": true }
            },
            {
              "type": "mesh",
              "prompt": "A floating crystal monolith with glowing runes...",
              "metadata": { "style": "low poly", "format": "glb" }
            },
            {
              "type": "mesh",
              "prompt": "A floating crystal monolith with glowing runes...",
              "metadata": { 
                  "style": "low poly", 
                  "format": "glb",
                  "interactionPrompt": "Touch the Crystal [E]",
                  "interactionEffect": "The crystal resonates with a low hum."
              }
            },
            {
              "type": "texture",
              "prompt": "Seamless tiling texture for mossy stone...",
              "metadata": { "usage": "terrain" }
            }
          ]
        }
      `;

      const result = await this.model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      });

      const responseText = result.response.text();
      const planData = JSON.parse(responseText);

      const plan: ArtUpdatePlan = {
        regionId,
        targetMode: planData.targetMode,
        reason: planData.reason,
        assets: planData.assets
      };

      // Persist plan
      await db.insert(artUpdatePlans).values({
        regionId,
        targetMode: plan.targetMode,
        reason: plan.reason,
        plan: plan,
        status: 'pending'
      });

      console.log(`[ArtDirector] 🎨 Generated plan for ${regionId}: ${plan.targetMode}`);
      return plan;

    } catch (error) {
      console.error('[ArtDirector] Failed to generate plan:', error);
      return null;
    }
  }
}

export const artDirectorService = new ArtDirectorService();
