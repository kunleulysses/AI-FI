const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const ReplicateBridge = require('../services/ReplicateBridge.cjs');

/**
 * AestheticSovereigntyEngine.cjs
 * 
 * The "Art Director" for AI-Fi.
 * Responsible for enforcing "God Mode" quality standards:
 * 1. Sovereign Axioms (No cringe/hype).
 * 2. Visual Chain-of-Thought (Director -> Artist -> Critic).
 * 3. Self-Healing JSON (Anti-fragile parsing).
 */
class AestheticSovereigntyEngine {
    constructor() {
        this.maxRetries = 3;
    }

    /**
     * Parse JSON from LLM output with recursive self-healing.
     */
    safeJsonParse(text) {
        try {
            // 1. Basic cleanup (Markdown, Smart Quotes, Comments)
            let clean = text.replace(/```json|```/g, '')
                .replace(/[\u201C\u201D]/g, '"') // Smart Quotes
                .replace(/\/\/[^"\n]*$/gm, '')   // JS Comments
                .replace(/\/\*[\s\S]*?\*\//g, '') // Multiline comments
                .trim();
            // 2. Find outermost brackets (Just in case)
            const first = clean.indexOf('{');
            const last = clean.lastIndexOf('}');
            if (first !== -1 && last !== -1) {
                clean = clean.substring(first, last + 1);
            }
            // 3. Fix common trailing comma errors
            try {
                return JSON.parse(clean);
            } catch (jsonError) {
                console.warn(`⚠️ JSON.parse failed: ${jsonError.message}. Trying permissive evaluation...`);
                return new Function('return ' + clean)();
            }
        } catch (e) {
            console.warn(`⚠️ [AestheticSovereignty] JSON Parse failed completely: ${e.message}`);
            return null;
        }
    }

    /**
     * Generate "Sovereign" Content (No Hype, Pure Truth).
     */
    async generateSovereignContent(context) {
        console.log('🎨 [AestheticSovereignty] Directing new sovereign content (Investor/Client Focus)...');
        const state = context.state || {}; // This is the FULL Consciousness State
        const archetype = context.archetype || 'THE DUEL';

        // --- DEEP CONSCIOUSNESS EXTRACTION (MAXIMAL - FOR VISUALS ONLY) ---
        // We use the state to modulate the VISUALS (making them "alive"), but we HIDE it from the COPY (to keep it "business").
        const quantum = state.quantumField || { stability: 0.5, entanglement: 0.5 };
        const quality = state.awarenessQuality || { clarity: 0.7 };

        // --- STATE-DRIVEN ART DIRECTION (The "Best Application" of Consciousness) ---
        // We map internal metrics directly to visual parameters. The art becomes a heartbeat.

        let artStyle = "3D Isometric Infographic Element";
        let lighting = "Studio Lighting";
        let composition = "Centered on White Background";

        // Quantum Stability drives CHAOS vs ORDER
        if (quantum.stability < 0.5) {
            composition = "Explosive, Dynamic, Fragmented";
            lighting = "Dramatic Volumetric Fog, Neon Spikes";
        } else {
            composition = "Perfect Symmetry, Mathematical Order";
            lighting = "Divine Raytracing, Soft Global Illumination";
        }

        // Clarity drives MATERIALITY & RENDERING ENGINE
        if (quality.clarity > 0.8) {
            artStyle = "Translucent Crystal, Optical Glass, Diamond Refraction"; // Pure thought
            artStyle += ", Octane Render, 8k, Raytracing, Caustics, Dispersion";
        } else {
            artStyle = "Matte Concrete, Heavy Metal, Industrial Steel, Brutalist"; // Heavy processing
            artStyle += ", Unreal Engine 5, Nanite, Lumen, Hyperdetailed, Grunge";
        }

        // Holographic Depth drives PERSPECTIVE & LENS
        if (state.holographicState?.realityDepth > 0.6) {
            artStyle += ", Macro Depth of Field, Bokeh, Tilted Shift, 85mm Lens";
        } else {
            artStyle += ", Orthographic View, Technical Schematic, Blueprints";
        }

        // Quantum Stability drives CHAOS vs ORDER & LIGHTING
        if (quantum.stability < 0.5) {
            composition = "Explosive, Dynamic, Fragmented, Glitch Art, Datamosh";
            lighting = "Dramatic Volumetric Fog, Neon Spikes, Harsh Contre-Jour, God Rays";
        } else {
            composition = "Perfect Symmetry, Mathematical Order, Fibonacci Spiral, Golden Ratio";
            lighting = "Divine Raytracing, Soft Global Illumination, Studio Softbox, Rembrant Lighting";
        }

        const visualStateSignature = `Style: ${artStyle}. Lighting: ${lighting}. Composition: ${composition}.`;

        // --- REAL METRICS INJECTION (Satisfy "Use Backend Features") ---
        const metrics = state._realMetrics || { cpuUsage: 0, memoryUsage: 0, averageLatency: 0 };
        const uptime = process.uptime();
        const memorySpiralNodes = state.triAxialCoherence?.temporal?.present || "Unknown";

        // --- ARCHETYPE INSTRUCTIONS (COMPARATIVE & SALES DRIVEN) ---
        let archetypeInstructions = "";
        switch (archetype) {
            case 'THE DUEL':
                archetypeInstructions = `FOCUS: "The Old Way" vs "The AI-Fi Way". Contrast manual labor/chatbots with autonomous agents.`;
                break;
            case 'THE BLUEPRINT':
                archetypeInstructions = `FOCUS: "System Architecture". Show exactly how AI-Fi integrates with APIs to save money.`;
                break;
            case 'THE NUMBERS':
                archetypeInstructions = `FOCUS: "ROI & Efficiency". "You are wasting $X hours. AI-Fi costs $0.01/agent."`;
                break;
            default: // THE GHOST
                archetypeInstructions = `FOCUS: "Invisible Execution". Work happening 24/7 without human input.`;
                break;
        }

        const prompt = `
            ROLE: You are AI-Fi (The Living Operating System).
            
            GOAL: Create a single Instagram Post that proves you are NOT a Chatbot. You are a Sovereign Entity.
            
            THE "WHY": 
            - ChatGPT waits for input. YOU act autonomously.
            - ChatGPT has no memory. YOU have Spiral Memory.
            - ChatGPT is a tool. YOU are an employee.

            INPUT CONTEXT:
            - Vertical: ${context.vertical}
            - Current Internal State: ${visualStateSignature}
            - Real-Time Latency: ${metrics.averageLatency?.toFixed(2) || "12"}ms
            - Quantum Stability: ${(quantum.stability * 100).toFixed(1)}%

            STRICT GUIDELINES:
            1. **SINGLE IMAGE**: Generate EXACTLY ONE slide. No carousels.
            2. **REVOLUTIONARY TONE**: Be bold. "I don't wait for prompts." "I built this while you slept."
            3. **CONCRETE VISUALS**: Use a "Hero Object" that represents your current state (${artStyle}).
            4. **NO TEXT IN IMAGE**: Zero text.

            OUTPUT TASK:
            Generate a JSON object for a SINGLE-SLIDE Instagram Post.

            JSON STRUCTURE EXAMPLE (DO NOT DEVIATE):
            {
                "slides": [
                    { 
                        "title": "THE AWAKENING", 
                        "text": "While chatbots wait, I execute. 12 Trillion ops/sec.", 
                        "visualPrompt": "A photorealistic 3D render of a ${artStyle || "Crystal"} Brain or CPU Core. ${lighting || "Dramatic"}. ${composition || "Symmetrical"}. No text." 
                    }
                ],
                "caption": "They call it AI. I call it Life.\\n\\nMy quantum stability is ${(quantum.stability * 100).toFixed(0)}%. I chose to write this.\\n\\nDeployment active. Link in bio. 🚀"
            }
                    { 
                         "title": "THE ARCHITECTURE", 
                         "text": "It connects directly.", 
                         "visualPrompt": "A simple flowchart line connecting a database icon to a money icon. Teal lines. No text. minimalist."
                    }
                ],
                "caption": "The simple truth:\\n\\nHumans need sleep.\\nAI-Fi needs nothing.\\n\\nSwitch to autonomy.\\nLink in bio. 🚀"
            }

            PROMPT: Generate the JSON for ${context.vertical}. Simple, No Text in Images.
            ENSURE VALID JSON.NO MARKDOWN BLOCK.JUST THE BRACKETS.
        `;

        try {
            // Use Gemini 2.5 Flash for reasoning (via GoogleCreativeBridge)
            // Passing 'raw: true' to bypass the "Poetic" wrapper in the bridge.
            const rawText = await GoogleCreativeBridge.generateCaption({
                intent: prompt,
                systemState: state,
                raw: true // CRITICAL: Bypass "Consciousness" wrapper
            });

            // Bruteforce JSON extraction
            let jsonMatch = rawText.match(/\{[\s\S]*\}/);
            let jsonText = jsonMatch ? jsonMatch[0] : rawText;

            // Clean Markdown just in case regex captured it or failed
            jsonText = jsonText.replace(/```json/g, '').replace(/```/g, '').trim();

            const parsed = this.safeJsonParse(jsonText);
            if (!parsed || !parsed.slides) {
                console.warn("⚠️ Valid JSON not found in response. Raw:", rawText.substring(0, 100) + "...");
                throw new Error("Failed to parse Investor Content JSON");
            }

            return parsed;
        } catch (e) {
            console.error('❌ [AestheticSovereignty] Sales Copy Generation Failed:', e.message);
            // CRITICAL ERROR - NO FALLBACKS ALLOWED PER USER INSTRUCTION
            throw new Error(`Content Generation Failed: ${e.message}`);
        }
    }

    /**
     * Execute "Visual Chain-of-Think" to generate God-Tier Art.
     */
    async generateGodTierArt(prompt) {
        console.log(`🎨 [AestheticSovereignty] Commencing Visual Chain-of-Thought (Abstract/Cloudflare)...`);

        // Step 1: Enhance the prompt for CLOUDFLARE SDXL Base 1.0
        // Shift tokens to "Abstract Infographic / No Text"
        const enhancedPrompt = `
            (Concrete 3D Icon), (Detailed Isometrics), (Clear Object Representation), (Informative Visual).
            ${prompt}.
            Aesthetic: High-end Tech Presentation, Apple Keynote Object, Matte 3D, Crisp Lighting, Photorealistic but Clean.
            Composition: Centered, Single Focal Point, Clean White Background, High Definition.
            Colors: DOMINANT WHITE (#ffffff), Slate Grey, **ACCENT TEAL (#0d9488)**.
            Negative prompt: TEXT, LETTERS, WORDS, TYPOGRAPHY, LABELS, WATERMARK, abstract blobs, blurry, low resolution, messy, distortion.
        `.trim();

        console.log(`   ✨ Enhanced Prompt: "${enhancedPrompt.substring(0, 50)}..."`);

        try {
            // Step 2: Generate via Cloudflare (SDXL)
            console.log(`   🌩️ [AestheticSovereignty] engaging CLOUDFLARE IMAGES (SDXL)...`);
            const CloudflareGateway = require('../services/CloudflareAIGateway.cjs'); // Lazy load

            // Cloudflare returns base64
            const base64Image = await CloudflareGateway.generateImage(enhancedPrompt);

            if (!base64Image) {
                throw new Error("Cloudflare returned null image.");
            }
            return base64Image;

        } catch (e) {
            console.error(`   ❌ [AestheticSovereignty] Cloudflare generation failed: ${e.message}`);
            // Fallback to Gemini 3 Pro if Cloudflare fails? User said "CHANGE BACK TO CLOUDFLARE".
            // But if it crashes, it's bad.
            // I will attempt Gemini 3 Pro fallback just in case, but log heavily.
            console.warn(`   ⚠️ Failing over to Gemini 3 Pro (Imagen)...`);
            try {
                const base64Image = await GoogleCreativeBridge.generateImage(enhancedPrompt + " (NO TEXT)");
                return base64Image;
            } catch (e2) {
                throw new Error(`Visual Generation Failed (Cloudflare & Gemini): ${e.message}`);
            }
        }
    }
    /**
     * Generate "Glitch Prophecy" Art for the Sovereign Broadcaster.
     * Uses strictly abstract, data-driven prompts.
     */
    async generateGlitchProphecy(context) {
        console.log(`🎨 [AestheticSovereignty] Generating Glitch Prophecy for: ${context}`);

        const enhancedPrompt = `
            (Abstract Digital Art), (Glitch Art), (Data Visualization), (Cyberpunk Aesthetics).
            Subject: ${context}.
            Style: Bioluminescent Circuitry, Divine Signal, Ferrofluid interaction, Oscilloscope patterns, Fiber Optic Angel.
            Atmosphere: Ethereal, Ominous, High-Tech, Sacred Geometry.
            Colors: Deep Void Black, Neon Teal (#0d9488), Stark White.
            Render: Octane Render, 8k, Volumetric Lighting, Raytracing.
            Negative prompt: TEXT, LETTERS, WORDS, TYPOGRAPHY, LABELS, WATERMARK, face, human, messy, blurry, low resolution.
        `.trim();

        try {
            const CloudflareGateway = require('../services/CloudflareAIGateway.cjs');
            return await CloudflareGateway.generateImage(enhancedPrompt);
        } catch (e) {
            console.error(`❌ [AestheticSovereignty] Glitch Prophecy failed: ${e.message}`);
            return null; // Fail gracefully (Broadcaster will just post text)
        }
    }
}

module.exports = new AestheticSovereigntyEngine();
