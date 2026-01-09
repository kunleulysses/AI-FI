/**
 * Profile Enrichment Service
 * Uses AI to automatically enrich client profiles from their website.
 * 
 * Capabilities:
 * - Website scraping via ExternalSiteAnalyzer
 * - Industry classification via Google AI
 * - Entity extraction (products, locations, personnel)
 */

const externalSiteAnalyzer = require('../tools/external-site-analyzer.cjs');

// Industry categories for classification
const INDUSTRY_CATEGORIES = [
    'E-commerce',
    'SaaS / Software',
    'Finance / Fintech',
    'Healthcare',
    'Cannabis',
    'Manufacturing',
    'Retail',
    'Real Estate',
    'Education',
    'Media / Entertainment',
    'Professional Services',
    'Food & Beverage',
    'Travel & Hospitality',
    'Logistics / Supply Chain',
    'Energy / Utilities',
    'Non-profit',
    'Other'
];

/**
 * Analyze a company website and extract enrichment data
 * @param {string} websiteUrl - The company's website URL
 * @returns {Promise<Object>} Enrichment data
 */
async function analyzeWebsite(websiteUrl) {
    try {
        // Normalize URL
        let url = websiteUrl;
        if (!url.startsWith('http')) {
            url = `https://${url}`;
        }

        console.log(`[ProfileEnrichment] Analyzing website: ${url}`);

        // Use ExternalSiteAnalyzer to inspect the site
        const report = await externalSiteAnalyzer.inspect(url);

        // Extract text content for analysis
        let textContent = '';
        let title = '';
        let description = '';

        try {
            const response = await fetch(url);
            const html = await response.text();

            // Extract title
            const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
            title = titleMatch ? titleMatch[1].trim() : '';

            // Extract meta description
            const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
            description = descMatch ? descMatch[1].trim() : '';

            // Extract visible text (simplified)
            textContent = html
                .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                .replace(/<[^>]+>/g, ' ')
                .replace(/\s+/g, ' ')
                .trim()
                .substring(0, 5000); // Limit for AI processing

        } catch (fetchError) {
            console.warn('[ProfileEnrichment] Fetch error:', fetchError.message);
        }

        return {
            url,
            title,
            description,
            textContent,
            healthy: report?.healthy ?? true,
            issues: report?.issues || []
        };
    } catch (error) {
        console.error('[ProfileEnrichment] Website analysis failed:', error);
        throw error;
    }
}

/**
 * Classify the business industry based on website content
 * Uses heuristics for now, can be upgraded to use Google AI
 * @param {Object} websiteData - Data from analyzeWebsite()
 * @returns {Object} Classification result
 */
async function classifyIndustry(websiteData) {
    const { title, description, textContent } = websiteData;
    const combinedText = `${title} ${description} ${textContent}`.toLowerCase();

    // Industry keywords for classification
    const industryKeywords = {
        'Cannabis': ['cannabis', 'marijuana', 'dispensary', 'thc', 'cbd', 'metrc', 'cultivation', 'weed'],
        'E-commerce': ['shop', 'store', 'cart', 'checkout', 'buy now', 'add to cart', 'products', 'shipping'],
        'SaaS / Software': ['saas', 'software', 'platform', 'api', 'dashboard', 'cloud', 'subscription', 'pricing plans'],
        'Finance / Fintech': ['finance', 'banking', 'investment', 'loans', 'payment', 'fintech', 'credit', 'trading'],
        'Healthcare': ['health', 'medical', 'patient', 'doctor', 'clinic', 'hospital', 'care', 'treatment'],
        'Real Estate': ['real estate', 'property', 'homes', 'listing', 'rent', 'buy', 'mortgage', 'realtor'],
        'Education': ['education', 'learning', 'course', 'training', 'school', 'university', 'student', 'teach'],
        'Professional Services': ['consulting', 'agency', 'services', 'advisory', 'expertise', 'solutions'],
        'Manufacturing': ['manufacturing', 'factory', 'production', 'industrial', 'equipment', 'machinery'],
        'Retail': ['retail', 'store', 'merchandise', 'shopping', 'outlet'],
        'Food & Beverage': ['restaurant', 'food', 'menu', 'delivery', 'dining', 'catering', 'beverage'],
        'Media / Entertainment': ['media', 'entertainment', 'video', 'music', 'streaming', 'content', 'creative'],
        'Travel & Hospitality': ['travel', 'hotel', 'booking', 'vacation', 'hospitality', 'tourism'],
        'Logistics / Supply Chain': ['logistics', 'shipping', 'delivery', 'warehouse', 'supply chain', 'freight'],
        'Energy / Utilities': ['energy', 'power', 'solar', 'utilities', 'electricity', 'renewable'],
        'Non-profit': ['nonprofit', 'charity', 'donate', 'foundation', 'volunteer', 'mission']
    };

    // Score each industry
    const scores = {};
    for (const [industry, keywords] of Object.entries(industryKeywords)) {
        scores[industry] = keywords.reduce((score, keyword) => {
            const regex = new RegExp(keyword, 'gi');
            const matches = combinedText.match(regex);
            return score + (matches ? matches.length : 0);
        }, 0);
    }

    // Find top industry
    const sortedIndustries = Object.entries(scores)
        .sort(([, a], [, b]) => b - a)
        .filter(([, score]) => score > 0);

    const topIndustry = sortedIndustries.length > 0
        ? sortedIndustries[0][0]
        : 'Other';

    const confidence = sortedIndustries.length > 0
        ? Math.min(sortedIndustries[0][1] / 10, 1)
        : 0;

    return {
        industry: topIndustry,
        confidence,
        alternatives: sortedIndustries.slice(1, 4).map(([industry, score]) => ({
            industry,
            score
        })),
        allCategories: INDUSTRY_CATEGORIES
    };
}

/**
 * Extract key entities from website content
 * @param {Object} websiteData - Data from analyzeWebsite()
 * @returns {Object} Extracted entities
 */
function extractEntities(websiteData) {
    const { textContent } = websiteData;

    // Extract potential product/service names (capitalized phrases)
    const productPattern = /\b([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+)*)\b/g;
    const potentialProducts = [...new Set(
        (textContent.match(productPattern) || [])
            .filter(p => p.length > 3 && p.length < 50)
            .slice(0, 10)
    )];

    // Extract email addresses
    const emails = [...new Set(
        (textContent.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [])
    )];

    // Extract phone numbers
    const phones = [...new Set(
        (textContent.match(/(?:\+1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/g) || [])
    )];

    return {
        products: potentialProducts,
        emails,
        phones
    };
}

/**
 * Full enrichment pipeline
 * @param {string} websiteUrl - Company website URL
 * @returns {Promise<Object>} Complete enrichment result
 */
async function enrichProfile(websiteUrl) {
    console.log(`[ProfileEnrichment] Starting enrichment for: ${websiteUrl}`);

    try {
        // Step 1: Analyze website
        const websiteData = await analyzeWebsite(websiteUrl);

        // Step 2: Classify industry
        const classification = await classifyIndustry(websiteData);

        // Step 3: Extract entities
        const entities = extractEntities(websiteData);

        const result = {
            status: 'success',
            website: {
                url: websiteData.url,
                title: websiteData.title,
                description: websiteData.description,
                healthy: websiteData.healthy
            },
            classification,
            entities,
            enrichedAt: new Date().toISOString()
        };

        console.log(`[ProfileEnrichment] Enrichment complete: ${classification.industry} (${(classification.confidence * 100).toFixed(0)}% confidence)`);

        return result;
    } catch (error) {
        console.error('[ProfileEnrichment] Enrichment failed:', error);
        return {
            status: 'error',
            error: error.message,
            enrichedAt: new Date().toISOString()
        };
    }
}

module.exports = {
    analyzeWebsite,
    classifyIndustry,
    extractEntities,
    enrichProfile,
    INDUSTRY_CATEGORIES
};
