const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: '/opt/featherweight/FlappyJournal/.env' });

async function listModels() {
    console.log('API KEY:', process.env.GEMINI_API_KEY ? 'Present' : 'Missing');
    // Note: The Node.js SDK doesn't have a direct listModels method on the genAI instance easily accessible in all versions.
    // Instead we'll try to just hit the API with a known working model or try to list if possible.
    // Actually, we can use the ModelService if available, but for now let's just try to hit 'gemini-1.5-pro' and see.

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const modelsToTest = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro', 'gemini-1.0-pro'];

    for (const m of modelsToTest) {
        try {
            console.log(`Testing model: ${m}`);
            const model = genAI.getGenerativeModel({ model: m });
            const result = await model.generateContent("Test");
            console.log(`✅ ${m} SUCCESS:`, result.response.text());
            return; // Found one
        } catch (e) {
            console.log(`❌ ${m} FAILED:`, e.message.split('\n')[0]);
        }
    }
}

listModels();
