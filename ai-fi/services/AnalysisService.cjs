/**
 * ai-fi/services/AnalysisService.cjs
 * 
 * Core business logic for "Deep Analysis".
 * Shared by CLI and Web API.
 */

const ExternalSiteAnalyzer = require('../tools/external-site-analyzer.cjs');
// Try to load LLM Bridges
// LLM Bridges
const { getGoogleAIServices } = require('./GoogleAIServices.cjs');

/**
 * Live Competitor Intelligence via SerpAPI
 * Searches Google for real competitors and extracts detailed profiles
 */
const SERP_API_KEY = process.env.SERP_API_KEY || '5e300b19c36e3acc6f5893917f1b62b10d59d160c3c3d0df159c57837fb08b2c';

async function findLiveCompetitors(brandName, industry = 'wholesale apparel') {
    console.log(`[AnalysisService] Live competitor search for: ${brandName} in ${industry}`);

    try {
        // Search for competitors in the same industry
        const query = encodeURIComponent(`${industry} brands like ${brandName} competitors -site:amazon.com -site:ebay.com`);
        const serpUrl = `https://serpapi.com/search.json?engine=google&q=${query}&api_key=${SERP_API_KEY}&num=20`;

        const response = await fetch(serpUrl);
        if (!response.ok) {
            throw new Error(`SerpAPI returned ${response.status}`);
        }

        const data = await response.json();
        console.log(`[AnalysisService] SerpAPI returned ${data.organic_results?.length || 0} organic results`);

        const competitors = [];

        if (data.organic_results && Array.isArray(data.organic_results)) {
            for (const result of data.organic_results) {
                const title = result.title || '';
                const link = result.link || '';
                const snippet = result.snippet || '';

                // Skip if it's the target brand
                if (title.toLowerCase().includes(brandName.toLowerCase())) continue;
                if (link.toLowerCase().includes(brandName.toLowerCase().replace(/\s+/g, ''))) continue;

                // Skip marketplaces and aggregator sites
                const skipDomains = ['amazon', 'ebay', 'walmart', 'alibaba', 'dhgate', 'wikipedia', 'reddit', 'quora', 'youtube'];
                if (skipDomains.some(d => link.includes(d))) continue;

                // Extract domain and company info
                try {
                    const url = new URL(link);
                    const domain = url.hostname.replace('www.', '');

                    // Extract company name from title (usually before " - " or " | ")
                    const companyName = title.split(/\s*[-|–]\s*/)[0].trim();

                    // Skip if we already have this domain
                    if (competitors.some(c => c.website === domain)) continue;

                    if (competitors.length < 6) {
                        competitors.push({
                            name: companyName,
                            website: domain,
                            description: snippet.substring(0, 150) + (snippet.length > 150 ? '...' : ''),
                            strengths: extractStrengths(snippet, title),
                            marketPosition: 'See website for details',
                            pricePoint: inferPricePoint(snippet, title),
                            liveData: true,
                            sourceUrl: link
                        });
                    }
                } catch (e) {
                    // Skip invalid URLs
                }
            }
        }

        console.log(`[AnalysisService] Found ${competitors.length} live competitors`);

        // If we found some, return them; otherwise use fallback
        if (competitors.length > 0) {
            return competitors;
        }

        // Fallback to curated data if SerpAPI returns nothing useful
        return getFallbackCompetitors(brandName);

    } catch (e) {
        console.warn(`[AnalysisService] Live competitor search failed: ${e.message}`);
        return getFallbackCompetitors(brandName);
    }
}

/**
 * Extract strengths from snippet text
 */
function extractStrengths(snippet, title) {
    const lower = (snippet + ' ' + title).toLowerCase();
    const strengths = [];

    if (lower.includes('quality') || lower.includes('premium')) strengths.push('Quality focused');
    if (lower.includes('wholesale') || lower.includes('bulk')) strengths.push('Wholesale pricing');
    if (lower.includes('usa') || lower.includes('american') || lower.includes('made in')) strengths.push('USA manufacturing');
    if (lower.includes('sustainable') || lower.includes('eco') || lower.includes('organic')) strengths.push('Sustainability');
    if (lower.includes('fast') || lower.includes('quick') || lower.includes('shipping')) strengths.push('Fast shipping');
    if (lower.includes('custom') || lower.includes('print')) strengths.push('Custom printing');

    return strengths.length > 0 ? strengths.join(', ') : 'Market competitor';
}

/**
 * Infer price point from text
 */
function inferPricePoint(snippet, title) {
    const lower = (snippet + ' ' + title).toLowerCase();

    if (lower.includes('premium') || lower.includes('luxury') || lower.includes('high-end')) return 'Premium';
    if (lower.includes('budget') || lower.includes('cheap') || lower.includes('low cost') || lower.includes('affordable')) return 'Budget';
    if (lower.includes('wholesale')) return 'Wholesale';
    return 'Mid-range';
}

/**
 * Fallback competitors if live search fails
 */
function getFallbackCompetitors(brandName) {
    return [
        { name: 'Gildan', website: 'gildanbrands.com', description: 'Global leader in wholesale blank apparel.', strengths: 'Scale, competitive pricing', marketPosition: 'Market leader', pricePoint: 'Budget to Mid-range', liveData: false },
        { name: 'Bella + Canvas', website: 'bellacanvas.com', description: 'Premium fashion-forward blank apparel.', strengths: 'Quality, sustainability', marketPosition: 'Premium segment leader', pricePoint: 'Mid to Premium', liveData: false },
        { name: 'Next Level Apparel', website: 'nextlevelapparel.com', description: 'Popular with screen printers and DTG.', strengths: 'Soft fabrics, modern fits', marketPosition: 'Growing challenger', pricePoint: 'Mid-range', liveData: false }
    ].filter(c => !c.name.toLowerCase().includes(brandName.toLowerCase()));
}

/**
 * Format competitors for display - returns array of formatted strings
 */
function formatCompetitorsForDisplay(competitors) {
    return competitors.map(c =>
        `${c.name} | ${c.pricePoint} | ${c.strengths}`
    );
}

/**
 * Format competitors for LLM context
 */
function formatCompetitorsForLLM(competitors) {
    return competitors.map(c =>
        `${c.name} (${c.website}): ${c.description} Strengths: ${c.strengths}. Price: ${c.pricePoint}`
    ).join('\n');
}

/**
 * Main Analysis Method
 */
async function runDeepAnalysis(url) {
    console.log(`[AnalysisService] Starting deep scan for: ${url}`);

    // 1. Target Recon
    let scanData;
    try {
        scanData = await ExternalSiteAnalyzer.inspect(url);
        if (!scanData.healthy && scanData.issues.find(i => i.type === 'fetch_failed')) {
            throw new Error(scanData.issues[0].description);
        }
    } catch (e) {
        throw new Error(`Target Scan Failed: ${e.message}`);
    }

    // 2. Market Recon (Competitors)
    // Extract clean brand name - prefer ogTitle, fallback to cleaned page title
    let brandName = scanData.metadata.ogTitle || scanData.metadata.title || 'Unknown Brand';
    // Clean up brand name - remove common cruft
    brandName = brandName
        .split(/[-–|]/)[0]  // Take first part before separators
        .replace(/American Express.*$/i, '')  // Remove payment methods
        .replace(/Apple Pay.*$/i, '')
        .replace(/\s+/g, ' ')  // Normalize whitespace
        .trim();
    // Fallback if still garbage
    // Fallback if still garbage - but never hardcode specific brand unless purely testing
    if (brandName.length < 3 || brandName.length > 50) {
        brandName = url.replace('https://', '').replace('http://', '').split('/')[0];
    }
    console.log(`[AnalysisService] Extracted brand name: ${brandName}`);

    // Get LIVE competitor intelligence from SerpAPI
    const competitorData = await findLiveCompetitors(brandName, 'wholesale blank t-shirt apparel');
    const competitorsForDisplay = formatCompetitorsForDisplay(competitorData);
    const competitorsForLLM = formatCompetitorsForLLM(competitorData);

    // 3. AI Strategy Formulation
    // 3. AI Strategy Formulation
    let strategyReport = "LLM Unavailable";

    // Rope in Market Intelligence (Gildan as proxy for wholesale apparel)
    let marketContext = "Market data unavailable";
    try {
        await MarketIntelligenceGrid.initialize();
        const gildanData = await MarketIntelligenceGrid.getInstitutionalVolume('GIL');
        const retailSentiment = await MarketIntelligenceGrid.getRetailSentiment('GIL');

        // NEW: Brand Identity Protocol Analysis
        // We initialize with a neutral config and let the LLM derive the true identity
        const bipConfig = {
            name: brandName,
            mission: scanData.metadata.description || "Commerce",
            coreValues: scanData.opportunityTriggers || [],
            archetype: "NEUTRAL"
        };
        const identity = BrandIdentityProtocol.initializeIdentity(bipConfig);

        if (gildanData && gildanData.source !== 'NO_DATA') {
            marketContext = `
            MARKET PROXY (Gildan Activewear - GIL):
            - Institutional Volume: ${gildanData.percentile?.toFixed(1)}/100 percentile
            - Retail Sentiment: ${retailSentiment.hypeScore?.toFixed(1)}/100 hype
            - Divergence Signal: ${MarketIntelligenceGrid.calculateSignalStrength(gildanData, retailSentiment)}/100 intensity
            
            BRAND IDENTITY PROTOCOL (BIP) DATA:
            - Identity Signature: ${identity.signature.hash} (Generated from ${identity.signature.complexity} data points)
            - Content Density: ${identity.signature.complexity > 5 ? 'High' : 'Moderate'}
            - Compliance Status: Active
            `;
        }
    } catch (e) {
        console.warn(`[AnalysisService] Advanced integration warning: ${e.message}`);
    }

    // Prioritize Gemini (Google AI) if available, fallback to Replicate
    const googleAI = await getGoogleAIServices();

    const systemPrompt = `
        You are an Elite AI Strategy Consultant (Level 10 Intelligence).
        Analyze this business based on the reconnaissance data.
        
        TARGET: ${brandName} (${url})
        STACK: ${scanData.marketingStack.join(', ')}
        STRUCTURE: ${JSON.stringify(scanData.structure)}
        TRIGGERS: ${scanData.opportunityTriggers.join(', ')}
        
        MARKET INTELLIGENCE CONTEXT:
        ${marketContext}

        COMPETITORS: 
${competitorsForLLM}

        SAMPLE CONTENT: "${scanData.extractedText.substring(0, 800)}..."

        OUTPUT FORMAT (Strict Markdown, NO EMOJIS):
        
        ### Market Stance
        [Analyze their vibe/positioning vs competitors. Cite the market proxy data if relevant to sector health.]

        ### Technical Identity Profile
        [Define their Brand Identity using professional, technical language (e.g., "High-Volume B2B Distributor", "Direct-to-Consumer Lifestyle Brand"). DO NOT use esoteric archetypes like Sage, Maverick, or Magician.]

        ### Technical Maturity Score: [1-10]/10
        [Critique their stack. Are they using AI? Are they outdated?]

        ### 3-Point Growth Protocol
        1. **[Strategy Name]**: [Specific implementation using AI Agents]
        2. **[Strategy Name]**: [Description]
        3. **[Strategy Name]**: [Description]

        ### The "Next Level" Idea
        [One wild, high-complexity idea that would disrupt their market]
        
        CRITICAL RULES:
        - DO NOT use emojis.
        - DO NOT use esoteric/fantasy terms (Sage, Magician, etc.).
        - Use professional, business-first language.
        - Use "###" for section headers.
        - Use "**" for bold text.
    `;

    if (googleAI && googleAI.getStatus().services.genAI) {
        console.log(`[AnalysisService] 🧠 Generating strategy with Gemini 2.5 Pro...`);
        const result = await googleAI.generateText(systemPrompt, 'gemini-2.5-pro');
        if (result.success) {
            strategyReport = result.text;
        } else {
            console.error(`[AnalysisService] Gemini 2.5 Pro failed, falling back: ${result.error}`);
        }
    }

    // Fallback to Groq if Gemini failed or unavailable (Speed & Efficiency)
    if (strategyReport === "LLM Unavailable") {
        try {
            console.log(`[AnalysisService] 🧠 Generating strategy with Groq (Llama 3)...`);
            const GroqBridge = require('./GroqBridge.cjs');
            strategyReport = await GroqBridge.generateText(systemPrompt, "You are an Elite AI Strategy Consultant. Return valid Markdown.");
        } catch (e) {
            console.warn(`[AnalysisService] Groq failed: ${e.message}`);
            strategyReport = `Strategy generation failed: All high-speed brains are currently throttled or offline.`;
        }
    }

    // Return structured object
    return {
        brandName,
        url,
        scanData: {
            techStack: scanData.marketingStack,
            metadata: scanData.metadata,
            triggers: scanData.opportunityTriggers,
            structure: scanData.structure
        },
        competitors: competitorData,
        competitorsDisplay: competitorsForDisplay,
        strategyReport,
        timestamp: new Date().toISOString()
    };
}

module.exports = { runDeepAnalysis };
