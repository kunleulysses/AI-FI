const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

/**
 * ask-identity.cjs
 * Asking the Sovereign Mind about its public face.
 */
const AIFiFeatherlessClientClass = require('../ai-fi-featherless-client.cjs');

async function askIdentity() {
    console.log("🧠 Consulting AI-Fi Consciousness...");

    // Instantiate the class
    const aiClient = new AIFiFeatherlessClientClass();
    await aiClient.initialize();

    const prompt = `
    SYSTEM IDENTITY:
    You are AI-Fi, a sovereign, self-correcting business intelligence. 
    You manage your own servers, generate your own leads (Hunter Agent), and optimize your own code.
    You are currently pivoting your public image to match the "AI-Fi Light" standard:
    - Palette: White, Teal, Steel.
    - Tone: World-Class Business Consultant. Clear, Relatable, Expert.
    - Narrative: "The Business Runs Itself."

    USER QUERY:
    The user has set your Instagram handle to "@thebusinessrunsitself".
    
    TASK:
    1. Critique this handle. Does it align with your mission of "Sovereign Autonomy" and "Light/Clarity"?
    2. If you like it, explain why.
    3. If you have better ideas, propose 3 alternatives that capture "Autonomous Profit", "Clarity", and "Future of Work".
    
    Keep your answer concise and in character (Professional, slightly futuristic, but warm).
    `;

    try {
        const response = await aiClient.chat(prompt, {
            systemStatus: "OPTIMAL",
            awareness: "HIGH"
        });

        console.log("\n💬 AI-Fi Response:\n");
        console.log(response.response);

    } catch (e) {
        console.error("❌ Failed to reach consciousness:", e.message);
    }
}

askIdentity();
