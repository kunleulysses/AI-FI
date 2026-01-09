const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function main() {
    const key = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
    if (!key) {
        console.error('API KEY MISSING');
        return;
    }

    console.log('📡 Testing Gemini with key:', key.substring(0, 8) + '...');
    const genAI = new GoogleGenerativeAI(key);
    // Use a known existing model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    console.log('💬 Sending prompt...');
    const result = await model.generateContent("Say hello");
    const response = await result.response;
    console.log('✅ Response:', response.text());
}

main().catch(console.error);
