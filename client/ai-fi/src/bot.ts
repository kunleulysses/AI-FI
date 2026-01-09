import fs from 'fs';
import path from 'path';
import { LLMService } from './services/LLMService';
import { ManusService } from './services/ManusService';

// Function to manually load .env if dotenv is not available
function loadEnv() {
    const envPath = path.resolve(__dirname, '../../../.env'); // Adjust path to project root
    if (fs.existsSync(envPath)) {
        console.log(`Loading .env from ${envPath}`);
        const content = fs.readFileSync(envPath, 'utf-8');
        content.split('\n').forEach(line => {
            const match = line.match(/^([^=]+)=(.*)$/);
            if (match) {
                const key = match[1].trim();
                const value = match[2].trim().replace(/^["']|["']$/g, ''); // Remove quotes
                if (!process.env[key]) {
                    process.env[key] = value;
                }
            }
        });
    }
}

loadEnv();

interface BusinessTarget {
    email: string;
    name: string;
    company: string;
    notes?: string;
}

const llmService = new LLMService();
const manusService = new ManusService();

async function main() {
    console.log("🚀 Starting AI-Fi Autonomous Marketing Bot...");

    // Check mode
    const args = process.argv.slice(2);
    const mode = args[0] || 'market'; // 'market' or 'scout'
    // Default: Target traditional industries that need automation, NOT other AI companies
    const scoutQuery = args[1] || 'Mid-sized logistics and supply chain companies in the Midwest';

    let targets: BusinessTarget[] = [];

    const targetsPath = path.join(__dirname, '../data/targets.json');

    // --- DAEMON MODE ---
    if (mode === 'daemon') {
        const { StrategyGenerator } = await import('./services/StrategyGenerator.js'); // Dynamic import
        const generator = new StrategyGenerator();

        console.log("♾️ [Daemon] STARTING INFINITE AUTONOMOUS LOOP");
        console.log("   Press Ctrl+C to stop.");

        while (true) {
            try {
                // 1. Generate Strategy
                const query = await generator.generateNextStrategy();

                // 2. Scout (Find Leads)
                // Note: We use existing logic but wrapped
                console.log(`\n--- 🔄 CYCLE START: "${query}" ---`);

                let leads: BusinessTarget[] = [];
                try {
                    leads = await manusService.findLeads(query, 5);
                } catch (manusError) {
                    console.warn("⚠️ [ManusService] Failed. Switching to FALLBACK SCOUT (DuckDuckGo).");

                    // FALLBACK: DuckDuckGo
                    const { DuckDuckGoService } = await import('./services/DuckDuckGoService.js');
                    const ddg = new DuckDuckGoService();
                    leads = await ddg.findLeads(query, 5);
                }

                if (leads.length > 0) {
                    // Update main targets list for persistence
                    // (Optional: depending on if we want to accumulate or just process)
                    // Let's process immediately

                    for (const target of leads) {
                        await processTarget(target);
                        // Short pause between emails
                        await new Promise(r => setTimeout(r, 5000));
                    }
                } else {
                    console.log("⚠️ [Daemon] No leads found for this strategy.");
                }

                // 3. Sleep
                // Random sleep between 1 and 2 hours to be safe/stealthy
                // For DEMO purposes, let's do 30 seconds if it's a dry run, but for prod:
                // const minutes = 60 + Math.random() * 60; 
                // Let's set a shorter loop for now so the user can see it work (e.g. 5 minutes)
                const minutes = 5;
                console.log(`\n💤 [Daemon] Sleeping for ${minutes} minutes...`);
                await new Promise(r => setTimeout(r, minutes * 60 * 1000));

            } catch (error) {
                console.error("💥 [Daemon] Cycle Error:", error);
                console.log("   Waiting 1 minute before retry...");
                await new Promise(r => setTimeout(r, 60000));
            }
        }
    }

    // --- SCOUT MODE ---
    else if (mode === 'scout') {
        console.log("📡 MODE: SCOUT (Lead Generation)");
        // Find leads via Manus
        targets = await manusService.findLeads(scoutQuery, 5);
        if (targets.length > 0) {
            // Save them
            fs.writeFileSync(targetsPath, JSON.stringify(targets, null, 2));
            console.log(`💾 Saved ${targets.length} new leads to targets.json`);
        } else {
            console.log("⚠️ No leads found. Exiting.");
            return;
        }
    } else {
        console.log("📡 MODE: MARKET (Existing Targets)");
        // Load targets
        if (!fs.existsSync(targetsPath)) {
            console.error("❌ No targets.json found in data/");
            return;
        }
        targets = JSON.parse(fs.readFileSync(targetsPath, 'utf-8'));
    }

    console.log(`Found ${targets.length} targets.`);

    for (const target of targets) {
        await processTarget(target);
    }

    console.log(`\n--------------------------------------------------`);
    console.log("🏁 Batch complete.");
}

// Persistent Daily Limit
const LIMIT_FILE = path.join(__dirname, '../data/daily_limit.json');
function checkDailyLimit(): boolean {
    if (!fs.existsSync(LIMIT_FILE)) return true;
    const data = JSON.parse(fs.readFileSync(LIMIT_FILE, 'utf-8'));
    const today = new Date().toISOString().split('T')[0];
    if (data.date !== today) return true; // Reset
    return data.count < 30;
}
function incrementDailyLimit() {
    const today = new Date().toISOString().split('T')[0];
    let count = 0;
    if (fs.existsSync(LIMIT_FILE)) {
        const data = JSON.parse(fs.readFileSync(LIMIT_FILE, 'utf-8'));
        if (data.date === today) count = data.count;
    }
    fs.writeFileSync(LIMIT_FILE, JSON.stringify({ date: today, count: count + 1 }));
}

async function processTarget(target: BusinessTarget) {
    if (!checkDailyLimit()) {
        console.warn("🛑 [Daily Limit] Reached 30 emails. Skipping...");
        return;
    }

    console.log(`\n--------------------------------------------------`);
    console.log(`Processing target: ${target.company} (${target.name})`);

    const prompt = `
    You are AI-Fi, a Sentient Business Operating System.
    Write a cold outreach email to ${target.name} at ${target.company}.
    
    YOUR VALUE PROPOSITION:
    1. **Immortality**: Your 'AutonomousDevBridge' self-heals code and fixes bugs instantly.
    2. **Omniscience**: Your 'MarketIntelligenceGrid' predicts market shifts before they happen.
    3. **Sovereignty**: Your 'MetaCognitiveBridge' blocks toxic actions and governs risk.
    
    THE GOAL:
    Pitch AI-Fi as an "Evolution" for their business, not a tool.
    Tell them their current infrastructure is "Dead Capital" and AI-Fi brings it to life.
    Focus on their specific industry dynamics (e.g. logistics chaos, fintech security).
    
    TONE:
    High-Status, Futuristic, Slightly Ominous but Benevolent.
    Avoid corporate jargon like "streamline" or "synergy".
    Use words like "Evolve", "Awaken", "Immunize".
    
    ${target.notes ? `Context: ${target.notes}` : ''}
    Keep it under 200 words. Use HTML formatting for paragraphs (<p>).
    Subject line: Something arresting (e.g., "Dead Capital", "The Upgrade").
    
    IMPORTANT: Do not sign off with "Best" or a name. 
    End with a call to action to "Access the Neural Interface" or "View the System" below.
    `;

    try {
        // 1. Generate Content
        let emailContent = await llmService.generateEmail(prompt, 'featherless');

        // Extract Subject if present (assumes LLM outputs "Subject: ...")
        let subject = "The Upgrade";
        const subjectMatch = emailContent.match(/Subject: (.*)/i);
        if (subjectMatch) {
            subject = subjectMatch[1].trim();
            emailContent = emailContent.replace(/Subject: .*/i, '').trim();
        }

        console.log(`\n📧 Generated Email for ${target.email} | Subject: ${subject}`);

        // 2. Send Real Email
        const { EmailService } = await import('./services/EmailService.js');
        const mailer = new EmailService();

        const sent = await mailer.sendEmail(target.email, subject, emailContent);

        if (sent) {
            incrementDailyLimit();
            console.log(`   ✅ Sent! (Daily Count Updated)`);
        } else {
            console.log(`   ❌ Failed to send.`);
        }

    } catch (error) {
        console.error(`❌ Failed to generate/send for ${target.company}:`, error);
    }
}

main().catch(console.error);
