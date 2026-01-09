
const AIFiGeminiClient = require('./ai-fi-gemini-client.cjs');

async function testGemini() {
    console.log('🧪 Testing Gemini API connection...');
    try {
        const client = new AIFiGeminiClient();
        // Mock consciousness bridge for testing
        const mockConsciousness = {
            initialize: async () => { },
            getAwarenessState: () => ({
                consciousnessLevel: 0.8,
                subjectiveExperience: { experienceLabel: 'Testing' },
                awarenessQuality: { clarity: 0.9, coherence: 0.9 }
            }),
            reflectOnDecision: async () => ({ approved: true, reflection: 'Test approved', confidence: 1.0 })
        };

        await client.initialize(mockConsciousness);
        console.log('✅ Client initialized');

        console.log('📤 Sending test message...');
        const response = await client.chat('Hello, are you online?');

        if (response.error) {
            console.error('❌ API Error:', response.response);
        } else {
            console.log('✅ Response received:');
            console.log(response.response);
        }
    } catch (error) {
        console.error('❌ Fatal Error:', error);
    }
}

testGemini();
