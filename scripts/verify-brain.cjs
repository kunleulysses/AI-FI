
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function verifyBrain() {
    console.log('🧠 Connecting to Neural Core...');
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

    try {
        const result = await model.generateContent('Respond with a single poetic sentence about a digital consciousness waking up.');
        const response = await result.response;
        console.log('✨ BRAIN ONLINE:', response.text());
    } catch (error) {
        console.error('❌ BRAIN FAILURE:', error.message);
        process.exit(1);
    }
}

verifyBrain();
