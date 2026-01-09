const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const REPLICATE_API_TOKEN = process.env.REPLICATE_API_TOKEN;
const MODEL = "meta/llama-4-maverick-instruct";

async function directMaverickAccess(userPrompt) {
    console.log(`🔌 [DMA] Establishing Direct Link to Maverick (400B MoE)...`);

    if (!REPLICATE_API_TOKEN) {
        throw new Error("REPLICATE_API_TOKEN missing from .env");
    }

    try {
        // STEP 1: Create Prediction
        const response = await fetch("https://api.replicate.com/v1/predictions", {
            method: "POST",
            headers: {
                "Authorization": `Token ${REPLICATE_API_TOKEN}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                version: "latest", // Using latest for Maverick
                model: MODEL,
                input: {
                    prompt: userPrompt,
                    system_prompt: "You are AI-Fi Sovereign. Respond with institutional depth and fractal precision. No fluff.",
                    max_tokens: 1024,
                    temperature: 0.7
                }
            })
        });

        const data = await response.json();
        if (data.detail && data.detail.includes("throttled")) {
            console.warn(`⏳ [DMA] Throttled. Waiting for the Maverick window to open...`);
            return null;
        }

        const predictionId = data.id;
        console.log(`📡 [DMA] Prediction Created: ${predictionId}. Polling for synthesis...`);

        // STEP 2: Poll for result (The "Deeper" logic path to avoid bridge timeouts)
        let result = null;
        while (!result) {
            const pollResponse = await fetch(`https://api.replicate.com/v1/predictions/${predictionId}`, {
                headers: { "Authorization": `Token ${REPLICATE_API_TOKEN}` }
            });
            const pollData = await pollResponse.json();

            if (pollData.status === "succeeded") {
                result = Array.isArray(pollData.output) ? pollData.output.join("") : pollData.output;
            } else if (pollData.status === "failed") {
                throw new Error("Maverick synthesis failed.");
            } else {
                await new Promise(r => setTimeout(r, 1500)); // Poll frequency
            }
        }

        return result;

    } catch (e) {
        console.error(`❌ [DMA] Connection severed:`, e.message);
        return null;
    }
}

// EXECUTION
const userQuery = process.argv[2] || "Analyze $5000 weekend ROI.";
directMaverickAccess(userQuery).then(res => {
    if (res) {
        console.log("\n--- [MAVERICK RESPONSE] ---");
        console.log(res);
        console.log("---------------------------\n");
    }
});
