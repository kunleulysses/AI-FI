const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

/**
 * autonomous-hunter.cjs
 * 
 * THE HUNTER AGENT
 * 1. Scans the environment (Mock or AlphaHarvester) for prospects.
 * 2. Uses 'Digital Pulse' to analyze their web presence.
 * 3. Queues autonomous outreach via KairosMailer.
 */

const KairosMailer = require('../engines/KairosMailer.cjs');
const AlphaHarvester = require('../services/AlphaHarvester.cjs');
const ExternalSiteAnalyzer = require('../tools/external-site-analyzer.cjs');

async function hunt() {
    console.log('🦅 [Hunter] Initializing Autonomous Hunt Sequence...');
    console.log('    Objective: Identify high-value prospects and initiate contact.');

    // 1. Harvest Prospects (AI Generative Search)
    const AIFiFeatherlessClient = require('../ai-fi-featherless-client.cjs');
    const llm = new AIFiFeatherlessClient();
    await llm.initialize(null);

    console.log('🧠 [Hunter] Consulting Sovereign Mind for targets...');

    // Prompt for lead generation
    const prompt = `
        Generate a JSON list of 5 REAL, existing MID-SIZED technology companies or startups ($500k - $10MM annual revenue) that likely have web presence optimization needs.
        Avoid huge corporations like Shopify, Stripe, or Google. Focus on established but growing companies in sectors like: SaaS, FinTech, E-commerce, or Digital Agencies.
        
        Strict JSON Format:
        [
            { "domain": "example.com", "name": "Company Name" },
            ...
        ]
        
        Do not output markdown. JSON only.
    `;

    let prospects = [];
    try {
        const response = await llm.chat(prompt, {
            systemPromptOverride: "You are a Business Intelligence Scout. Output strict JSON only. No conversation."
        });

        let text = response.response;
        // Basic cleanup
        text = text.replace(/```json/g, '').replace(/```/g, '').trim();

        // Extract array if embedded
        const firstBracket = text.indexOf('[');
        const lastBracket = text.lastIndexOf(']');
        if (firstBracket !== -1 && lastBracket !== -1) {
            text = text.substring(firstBracket, lastBracket + 1);
        }

        prospects = JSON.parse(text);
        console.log(`🔭 [Hunter] AI identified ${prospects.length} potential targets.`);
    } catch (err) {
        console.error('❌ [Hunter] Failed to generate leads:', err.message);
        console.log('⚠️ [Hunter] Falling back to seed list.');
        prospects = [{ domain: 'stripe.com', name: 'Stripe' }, { domain: 'vercel.com', name: 'Vercel' }];
    }

    // Limit to 5 to respect batch rules (6 runs/day * 5 = 30)
    prospects = prospects.slice(0, 5);

    for (const p of prospects) {
        // Skip placeholders
        if (p.domain === 'example.com' || !p.domain.includes('.')) continue;

        try {
            console.log(`🕵️ [Hunter] Stalking target: ${p.domain}...`);

            // 2. Analyze (Digital Pulse)
            const pulse = await ExternalSiteAnalyzer.inspect(`https://${p.domain}`);

            if (!pulse || pulse.healthScore < 0) {
                console.log(`❌ [Hunter] Target ${p.domain} invalid or unreachable.`);
                continue;
            }

            console.log(`📊 [Hunter] Pulse Acquired: Health ${pulse.healthScore}/100. Tech: ${pulse.techStack?.join(', ')}`);

            // 3. Contact (Kairos)
            // Construct likely contact
            // In production, we might use a data enrichment service here.
            // For now, we try standard aliases or specific if AI provided.
            const contactEmail = `hello@${p.domain}`;

            console.log(`🎯 [Hunter] Locking onto ${contactEmail}...`);

            KairosMailer.queueProspectOutreach({
                email: contactEmail,
                name: p.name,
                pulse: {
                    url: `https://${p.domain}`,
                    external: pulse
                }
            });

        } catch (err) {
            console.error(`⚠️ [Hunter] Lost track of ${p.domain}: ${err.message}`);
        }
    }

    // Force Exhale to send immediately
    if (KairosMailer.queue.length > 0) {
        console.log(`⚡ [Hunter] ${KairosMailer.queue.length} targets engaged. Triggering Exhale...`);
        await KairosMailer._onExhale(1.0, { coherence: 0.95 });

        // PERSISTENT HISTORY LOGGING
        try {
            const fs = require('fs');
            const dataDir = path.join(__dirname, '../data');
            const historyPath = path.join(dataDir, 'marketing_history.json');
            let history = [];
            if (fs.existsSync(historyPath)) {
                history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
            }

            const entries = prospects.map(p => ({
                domain: p.domain,
                name: p.name,
                timestamp: new Date().toISOString(),
                status: 'engaged'
            }));

            history.unshift(...entries);
            // Keep last 500 entries
            history = history.slice(0, 500);
            fs.writeFileSync(historyPath, JSON.stringify(history, null, 2));
            console.log(`📝 [Hunter] Recorded ${entries.length} targets to marketing_history.json`);
        } catch (logErr) {
            console.error('❌ [Hunter] Failed to record history:', logErr.message);
        }
    } else {
        console.log('🌙 [Hunter] No valid targets engaged this cycle. Returning to shadow.');
    }
}

// Run if called directly
if (require.main === module) {
    hunt().then(() => process.exit(0)).catch(e => {
        console.error(e);
        process.exit(1);
    });
}

module.exports = { hunt };
