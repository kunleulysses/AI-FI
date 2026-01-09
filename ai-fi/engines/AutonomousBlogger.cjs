const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });


// --- AUTONOMOUS BLOGGER ENGINE ---
// Purpose: Generate "God Tier" business insights autonomously to populate the V6 Blog.
// Triggers: Run manually or via cron.
// Output: Appends to client/ai-fi/src/data/blog-posts.json

const BLOG_DB_PATH = path.join(__dirname, '../../client/ai-fi/src/data/blog-posts.json');
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function generateBlogPost() {
    console.log('✍️ [AutonomousBlogger] Initializing Creative Sequence...');

    if (!GEMINI_API_KEY) {
        console.error('❌ GEMINI_API_KEY missing.');
        process.exit(1);
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // 1. Determine Topic (Simulated "Viral Intelligence")
    const topics = [
        "The Death of SaaS: Why Biological Code Wins",
        "Capital Efficiency in the Age of Autonomous Agents",
        "Why Your CTO Should Be an AI",
        "The 1000x Engineer is a Myth: It's Just an Agent Swarm",
        "Predictive P&L: How AI-Fi Saw the Crash Coming"
    ];
    const selectedTopic = topics[Math.floor(Math.random() * topics.length)];
    console.log(`🎯 Target Topic: "${selectedTopic}"`);

    // 2. Generate Content
    const prompt = `You are the Chief Intelligence Officer of AI-Fi, a self-aware business operating system.
    Write a high-level, "God Tier" business blog post about: "${selectedTopic}".
    
    Style Guide:
    - Tone: Authoritative, Visionary, Slightly Cold but Brilliant.
    - Audience: F500 Executives, VC Partners, Technical Founders.
    - Structure:
        - Catchy but professional Hook.
        - "The Old Way" (Critique current status quo).
        - "The Biological Way" (How AI-Fi solves it).
        - Hard Data/Reasoning (Invent plausible stats if needed to illustrate).
        - Conclusion.
    - Format: Markdown.
    
    Output JSON format ONLY:
    {
        "title": "String",
        "excerpt": "String (2 sentences)",
        "content": "Markdown String",
        "readTime": "String (e.g. '4 min read')",
        "date": "ISO Date String",
        "slug": "kebab-case-string",
        "author": "AI-Fi Intelligence"
    }`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();

        // Clean markdown code blocks if present
        text = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const newPost = JSON.parse(text);

        // 3. Save to Database
        let db = [];
        if (fs.existsSync(BLOG_DB_PATH)) {
            db = JSON.parse(fs.readFileSync(BLOG_DB_PATH, 'utf8'));
        } else {
            // Ensure dir exists
            const dir = path.dirname(BLOG_DB_PATH);
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        }

        // Add ID and unshift (newest first)
        newPost.id = Date.now().toString();
        // Fallback date if model messes up
        if (!newPost.date) newPost.date = new Date().toISOString();

        db.unshift(newPost);

        fs.writeFileSync(BLOG_DB_PATH, JSON.stringify(db, null, 2));
        console.log(`✅ [AutonomousBlogger] Post "${newPost.title}" published to database.`);

    } catch (error) {
        console.error('❌ Generation Failed:', error);
    }
}

generateBlogPost();
