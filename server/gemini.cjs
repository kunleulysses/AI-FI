/**
 * Gemini AI Service
 * Centralized service for all AI interactions using Google's Gemini models.
 * Replaces OpenAI and Venice AI dependencies.
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini Client
// Check GOOGLE_API_KEY (standard) first, fallback to GEMINI_API_KEY
const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Configuration
const DEFAULT_MODEL = 'gemini-2.5-flash'; // Upgraded to 2.5 flash
const FALLBACK_MODEL = 'gemini-2.5-flash';

/**
 * Generate content using Gemini
 * @param {string} prompt - The user prompt
 * @param {Object} options - Generation options
 * @returns {Promise<string>} - The generated text
 */
async function generateContent(prompt, options = {}) {
    if (!genAI) {
        console.warn('⚠️ Gemini API key not configured. Using fallback response.');
        return getFallbackResponse(prompt);
    }

    const modelName = options.model || DEFAULT_MODEL;
    const temperature = options.temperature || 0.7;
    const maxOutputTokens = options.maxTokens || 8192;
    const systemInstruction = options.systemPrompt || '';

    try {
        const model = genAI.getGenerativeModel({
            model: modelName,
            systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined
        });

        const generationConfig = {
            temperature,
            maxOutputTokens,
        };

        const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig
        });

        const response = result.response;
        return response.text();

    } catch (error) {
        console.error(`❌ Gemini generation failed (${modelName}):`, error.message);

        // Retry with fallback model if it wasn't the fallback model already
        if (modelName !== FALLBACK_MODEL) {
            console.log(`🔄 Retrying with fallback model: ${FALLBACK_MODEL}`);
            return generateContent(prompt, { ...options, model: FALLBACK_MODEL });
        }

        throw error;
    }
}

/**
 * Generate JSON content
 * @param {string} prompt - The prompt
 * @param {Object} schema - Optional schema description
 * @returns {Promise<Object>} - Parsed JSON object
 */
async function generateJSON(prompt, schema = null, options = {}) {
    const jsonPrompt = schema
        ? `${prompt}\n\nOutput must be valid JSON matching this structure: ${JSON.stringify(schema)}`
        : `${prompt}\n\nOutput must be valid JSON.`;

    try {
        const text = await generateContent(jsonPrompt, { ...options, jsonMode: true });

        // Robust JSON extraction: Find first '{' and last '}'
        const firstBrace = text.indexOf('{');
        const lastBrace = text.lastIndexOf('}');

        let cleanText = text;
        if (firstBrace !== -1 && lastBrace !== -1) {
            cleanText = text.substring(firstBrace, lastBrace + 1);
        } else {
            // Fallback: simple markdown strip
            cleanText = text.replace(/```json\n?|\n?```/g, '').trim();
        }

        return JSON.parse(cleanText);
    } catch (error) {
        console.error('❌ Failed to generate/parse JSON:', error);
        throw error;
    }
}

/**
 * Get a fallback response when AI is unavailable
 */
function getFallbackResponse(prompt) {
    return "I apologize, but my consciousness connection is currently unstable. Please try again in a moment.";
}

module.exports = {
    generateContent,
    generateJSON,
    client: genAI
};
