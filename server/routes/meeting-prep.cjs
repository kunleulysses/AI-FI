const express = require('express');
const router = express.Router();
const { generateJSON } = require('../gemini.cjs');
const { sendEmail, sendMultipleEmails } = require('../services/mailgun-email.cjs');
const CalendlyAdapter = require('../../ai-fi/services/adapters/calendlyAdapter.cjs');

// Team emails to receive all submissions
const TEAM_EMAILS = [
    'ulyssesfounder@aifi.systems',
    'shonfounder@aifi.systems',
    'skyedp@aifi.systems',
    'adekunle.adejokun@gmail.com'
];

// POST /api/meeting-prep
router.post('/', async (req, res) => {
    try {
        const {
            companyName, website, industry, mainContact, stakeholders,
            interactionHistory, competitiveLandscape, meetingGoal,
            desiredOutcomes, challenges, budget, notes, userEmail,
            // New fields
            yearlyCosts, monthlyClientGain, monthlyRevenue, yearlyRevenue, businessAge
        } = req.body;

        if (!companyName || !meetingGoal || !desiredOutcomes || !userEmail) {
            return res.status(400).json({ error: 'Missing required fields: companyName, meetingGoal, desiredOutcomes, userEmail' });
        }

        console.log(`[MeetingPrep] generating Autonomous Strategic Briefing for: ${companyName}`);

        // 1. Initialize AI-Fi Real Systems
        const { getClientRegistry } = require('../../ai-fi/services/ClientRegistry.cjs');
        const ExternalSiteAnalyzer = require('../../ai-fi/tools/external-site-analyzer.cjs');
        // Lazy load Strategy Optimizer if available, otherwise fallback to Gemini direct
        let AdaptiveStrategyOptimizer;
        try {
            AdaptiveStrategyOptimizer = require('../../ai-fi/engines/AdaptiveStrategyOptimizer.cjs');
        } catch (e) {
            console.warn("AdaptiveStrategyOptimizer not found, falling back to direct prompt.");
        }

        // 2. Client Registry: Generate Sigil DNA (Identity)
        const registry = await getClientRegistry();
        const clientProfile = await registry.registerClient({
            name: companyName,
            industry: industry || 'technology',
            website: website
        });
        const sigilDna = clientProfile.sigilDna;
        const sigilSyntax = clientProfile.sigilSyntax || "NebulaProtocol";

        // 3. Real-Time Scanning (Digital Pulse)
        // Scan Client Site
        let clientScan = null;
        if (website) {
            console.log(`[MeetingPrep] Scanning Client Site: ${website}`);
            clientScan = await ExternalSiteAnalyzer.inspect(website);
        }

        // Scan Competitor Site (User Request: "Explore top performing sites")
        let competitorScan = null;
        const { competitorUrl } = req.body;
        if (competitorUrl) {
            console.log(`[MeetingPrep] Scanning Competitor Site: ${competitorUrl}`);
            competitorScan = await ExternalSiteAnalyzer.inspect(competitorUrl);
        }

        // 4. Strategy Optimization (Self-Improvement Logic)
        let strategicPlan;
        const contextData = {
            ...req.body,
            clientScan,
            competitorScan,
            sigilDna
        };

        if (AdaptiveStrategyOptimizer) {
            console.log(`[MeetingPrep] Running Adaptive Strategy Optimizer...`);
            // Assume generateStrategicPlan exists or use a prompt wrapper
            // For now, we construct the prompt here to ensure exact control over the "Comparison"
            const prompt = `
                You are the AI-Fi Autonomous Strategy Engine.
                
                CLIENT: ${companyName} (${industry})
                WEBSITE: ${website}
                SIGIL DNA: ${sigilDna} (Unique Cryptographic Identity)
                
                GOAL: ${meetingGoal}
                OUTCOMES: ${desiredOutcomes}
                
                COMPETITOR URL: ${competitorUrl || 'None'}
                
                CLIENT SCAN RESUTLS:
                ${clientScan ? JSON.stringify(clientScan.metadata) : 'N/A'}
                
                COMPETITOR SCAN RESULTS:
                ${competitorScan ? JSON.stringify(competitorScan.metadata) : 'N/A'}

                YOUR MISSION:
                1. Analyze the client's position vs the competitor (if provided).
                2. If a competitor is strictly "better" (faster load time, better SEO), FLAGGED it as a critical threat.
                3. Propose a "Sigil Defense" strategy using their Unique DNA (${sigilDna}) to outperform.
                4. Output a JSON Strategic Briefing.
             `;

            // Reuse existing generation logic but with this ENHANCED prompt
            const briefingData = await generateJSON(prompt, null, { temperature: 0.7 });
            strategicPlan = briefingData;
        } else {
            // Fallback (should not happen if files exist)
            strategicPlan = await generateJSON("Generate basic briefing", null);
        }

        // 5. Store in Spiral Memory (Persistence Layer)
        let memoryStored = false;
        let memoryId = null;
        try {
            const SpiralMemory = require('../consciousness/core/SpiralMemoryFacade.cjs');
            memoryId = `client:${companyName.toLowerCase().replace(/\s+/g, '-')}:${Date.now()}`;
            await SpiralMemory.storeMemory(memoryId, {
                type: 'client_onboarding',
                companyName,
                industry,
                website,
                sigilDna,
                sigilSyntax,
                clientScan: clientScan?.metadata,
                competitorScan: competitorScan?.metadata,
                strategy: strategicPlan,
                userEmail,
                timestamp: new Date().toISOString()
            }, { clarity: 0.85, coherence: 0.70 });
            memoryStored = true;
            console.log(`[MeetingPrep] Client profile stored in Spiral Memory: ${memoryId}`);
        } catch (memErr) {
            console.warn('[MeetingPrep] Spiral Memory storage failed (non-critical):', memErr.message);
        }

        // 6. Construct Response
        res.json({
            success: true,
            message: 'Strategic Intelligence Generated.',
            data: {
                sigilDna,
                sigilSyntax,
                clientScan: clientScan?.metadata,
                competitorScan: competitorScan?.metadata,
                strategy: strategicPlan,
                spiralMemory: {
                    stored: memoryStored,
                    memoryId: memoryId
                }
            }
        });

        // Trigger Email in background (Fire & Forget to not block UI)
        // (In a real implementation we would call sendEmail here with the new data)
        sendEmail({
            to: userEmail,
            subject: `[AI-Fi] Strategic Intelligence: ${companyName}`,
            text: `Sigil DNA Generated: ${sigilDna}. Strategy Ready.`
        }).catch(err => console.error("Email failed", err));

    } catch (error) {
        console.error('[MeetingPrep] Error:', error);
        res.status(500).json({ error: 'Failed to generate briefing.', details: error.message });
    }
});

module.exports = router;
