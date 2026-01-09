const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
const path = require('path');

// Load environment
dotenv.config({ path: path.join(__dirname, '../ai-fi/.env') });

async function listModels() {
    const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error('No API key found in env');
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    console.log('Querying available models...');
    try {
        const models = await genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }).apiKey; // Hack to get client? No, listModels is on the client.
        // Wait, listModels isn't on the instance directly in some versions?
        // Actually, it's usually `genAI.getGenerativeModel`... 
        // No, documentation says `genAI.getGenerativeModel` is for inference.
        // There is no direct `listModels` in the high-level SDK `GoogleGenerativeAI` class in some older versions?
        // Let's try to hit the REST API directly to be sure.

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await response.json();

        if (data.models) {
            console.log('\n=== AVAILABLE MODELS ===');
            data.models.forEach(m => {
                if (m.name.includes('gemini') || m.name.includes('3')) {
                    console.log(`${m.name} (${m.version}) - ${m.supportedGenerationMethods.join(', ')}`);
                }
            });
        } else {
            console.log('Error:', data);
        }

    } catch (e) {
        console.error('Failed:', e);
    }
}

listModels();
