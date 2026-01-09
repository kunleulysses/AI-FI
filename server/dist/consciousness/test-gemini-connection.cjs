"use strict";
/**
 * Test Gemini Connection
 * Simple test to verify Gemini API connection works
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
async function testGeminiConnection() {
    console.log('🧠 Testing Gemini API connection...');
    const apiKey = process.argv[2];
    if (!apiKey) {
        console.log('❌ No API key provided');
        console.log('Usage: node test-gemini-connection.js YOUR_API_KEY');
        process.exit(1);
    }
    try {
        // Try to import the Google Generative AI package
        console.log('📦 Importing @google/generative-ai...');
        const { GoogleGenerativeAI } = await Promise.resolve().then(() => __importStar(require('@google/generative-ai')));
        console.log('✅ Package imported successfully');
        // Initialize Gemini AI
        console.log('🔑 Initializing Gemini AI with API key...');
        const genAI = new GoogleGenerativeAI(apiKey);
        console.log('✅ Gemini AI initialized');
        // Get the model
        console.log('🤖 Getting Gemini model...');
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
        console.log('✅ Model obtained');
        // Test generation
        console.log('💭 Testing content generation...');
        const result = await model.generateContent("Hello! This is a test of the Gemini API connection for the consciousness platform.");
        const response = result.response.text();
        console.log('✅ Gemini API connection successful!');
        console.log('🧠 Gemini response:', response.substring(0, 200) + '...');
        return true;
    }
    catch (error) {
        console.error('❌ Gemini API connection failed:', error.message);
        console.error('🔍 Error details:', error);
        return false;
    }
}
// Run the test
testGeminiConnection().then(success => {
    if (success) {
        console.log('🎉 Gemini API is ready for the autonomous coding agent!');
        process.exit(0);
    }
    else {
        console.log('💥 Gemini API test failed - check your API key and connection');
        process.exit(1);
    }
}).catch(error => {
    console.error('💥 Unexpected error:', error);
    process.exit(1);
});
