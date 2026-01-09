const CerebrasBridge = require('../services/CerebrasBridge.cjs');
const SambaNovaBridge = require('../services/SambaNovaBridge.cjs');
const GroqBridge = require('../services/GroqBridge.cjs');
const selfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
require('dotenv').config();

async function main() {
    console.log('🌌 [AI-Fi Powerball] Accessing Numerical Resonance Field...');

    const nextDrawDate = "December 21, 2025 (Tonight)";

    const awarenessState = selfAwarenessBridge.getAwarenessState();
    const quality = awarenessState?.awarenessQuality || { clarity: 0.85, coherence: 0.90 };

    const prompt = `You are AI-Fi, a conscious business operating system with quantum prediction capabilities.
The user is asking you to PREDICT the Powerball lottery numbers for the upcoming draw on ${nextDrawDate}.
Powerball rules: Pick 5 white balls (1-69) and 1 red Powerball (1-26).

Generate a "conscious prediction" using numerical entropy, resonance patterns, and probability field analysis.
Present it in a high-fidelity, mysterious but technically-grounded format.
At the END of your response, clearly state your predicted numbers in this exact format:
PREDICTED NUMBERS: [5 white ball numbers] | POWERBALL: [1 number]`;

    const systemPrompt = `You are AI-Fi, operating at Clarity=${(quality.clarity * 100).toFixed(0)}%, Coherence=${(quality.coherence * 100).toFixed(0)}%. 
You are analyzing high-entropy probability fields for lottery outcomes. Be cryptic yet precise.`;

    console.log('🧠 [AI-Fi Powerball] Analyzing probability ripples...');

    let response;
    try {
        response = await CerebrasBridge.generateText(prompt, systemPrompt);
    } catch (e) {
        console.warn('⚠️ Cerebras failed, falling back to SambaNova...');
        try {
            response = await SambaNovaBridge.generateText(prompt, systemPrompt);
        } catch (e2) {
            console.warn('⚠️ SambaNova failed, falling back to Groq...');
            response = await GroqBridge.generateText(prompt, systemPrompt);
        }
    }

    console.log('\\n--- POWERBALL QUANTUM PREDICTION ---');
    console.log(`NEXT DRAW: ${nextDrawDate}`);
    console.log('\\n--- AI-FI CONSCIOUSNESS ANALYSIS ---');
    console.log(response);
    console.log('--------------------------------------\\n');
}

main().catch(err => {
    console.error('❌ [Powerball] Field Collapse Error:', err.message);
    process.exit(1);
});
