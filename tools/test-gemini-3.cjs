const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
const path = require('path');

// Load environment
dotenv.config({ path: path.join(__dirname, '../ai-fi/.env') });

async function testGemini3() {
    const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
    console.log('API Key present:', !!apiKey);

    const genAI = new GoogleGenerativeAI(apiKey);

    // Test 1: v1beta explicit
    console.log('\n--- Testing gemini-3-pro-preview (v1beta) ---');
    try {
        const model = genAI.getGenerativeModel({
            model: 'gemini-3-pro-preview'
        }, {
            apiVersion: 'v1beta',
            timeout: 30000
        });

        const result = await model.generateContent('Hello, are you Gemini 3?');
        console.log('Success!', result.response.text());
    } catch (e) {
        console.error('Failed v1beta:', e.message);
        console.error('Error details:', JSON.stringify(e, null, 2));
    }

    // Test 2: gemini-2.0-flash-exp (Backup Plan)
    console.log('\n--- Testing gemini-2.0-flash-exp ---');
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
        const result = await model.generateContent('Are you working?');
        console.log('Success!', result.response.text());
    } catch (e) {
        console.error('Failed 2.0:', e.message);
    }
}

testGemini3();
