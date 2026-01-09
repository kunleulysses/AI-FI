/**
 * External Site Analyzer
 * Fetches and analyzes external websites for the Autonomous Solutions Architect.
 * UPDATED: Uses got-scraping for stealth & Cheerio for deep DOM analysis.
 */

const cheerio = require('cheerio');

class ExternalSiteAnalyzer {
    constructor() {
        this.timeout = 30000; // 30s timeout
    }

    /**
     * Fetch site content and headers using got-scraping.
     * @param {string} urlString 
     */
    async fetchSite(urlString) {
        try {
            // Dynamic import because got-scraping is likely ESM
            const { gotScraping } = await import('got-scraping');

            const response = await gotScraping({
                url: urlString,
                timeout: {
                    request: this.timeout
                },
                headerGeneratorOptions: {
                    browsers: [
                        { name: 'chrome', minVersion: 110 },
                        { name: 'firefox', minVersion: 110 },
                        { name: 'safari', minVersion: 16 }
                    ],
                    devices: ['desktop'],
                    locales: ['en-US'],
                    operatingSystems: ['windows', 'macos', 'linux']
                }
            });

            return {
                url: urlString,
                statusCode: response.statusCode,
                headers: response.headers,
                content: response.body, // content is body in got
                contentLength: response.body.length
            };

        } catch (err) {
            throw new Error(`Fetch failed for ${urlString}: ${err.message}`);
        }
    }

    /**
     * Analyze the fetched content for common issues and marketing stack.
     * @param {Object} siteData 
     */
    analyze(siteData) {
        const issues = [];
        const content = siteData.content.toLowerCase();
        const $ = cheerio.load(siteData.content);

        // 1. Check Status Code
        if (siteData.statusCode >= 400) {
            issues.push({
                type: 'http_error',
                severity: 'high',
                description: `Server returned status ${siteData.statusCode}`
            });
        }

        // 2. Check for common error texts
        const errorPatterns = [
            'internal server error',
            'uncaught exception',
            'stack trace',
            'syntax error',
            'database connection failed',
            'timeout',
            'undefined is not a function'
        ];

        for (const pattern of errorPatterns) {
            if (content.includes(pattern)) {
                issues.push({
                    type: 'visible_error',
                    severity: 'critical',
                    description: `Found error text: "${pattern}"`
                });
            }
        }

        // 3. Marketing Stack & Technology Detection (Expanded)
        const marketingStack = [];
        const scripts = $('script').map((i, el) => $(el).html() + $(el).attr('src')).get().join(' ').toLowerCase();
        const links = $('link').map((i, el) => $(el).attr('href')).get().join(' ').toLowerCase();
        const bodyHtml = siteData.content.toLowerCase();

        // Analytics & Tracking
        if (scripts.includes('gtag') || scripts.includes('google-analytics') || scripts.includes('googletagmanager')) marketingStack.push('Google Analytics');
        if (scripts.includes('fbevents.js') || scripts.includes('fbq(')) marketingStack.push('Facebook Pixel');
        if (scripts.includes('tiktok') || scripts.includes('ttq.load')) marketingStack.push('TikTok Pixel');
        if (scripts.includes('snap.licdn') || scripts.includes('linkedin.com/px')) marketingStack.push('LinkedIn Insight Tag');
        if (scripts.includes('pinterest') || scripts.includes('pintrk')) marketingStack.push('Pinterest Tag');
        if (scripts.includes('hotjar')) marketingStack.push('Hotjar Heatmaps');
        if (scripts.includes('clarity.ms') || scripts.includes('clarity(')) marketingStack.push('Microsoft Clarity');
        if (scripts.includes('segment.com') || scripts.includes('analytics.js')) marketingStack.push('Segment');
        if (scripts.includes('mixpanel')) marketingStack.push('Mixpanel');
        if (scripts.includes('heap') && scripts.includes('analytics')) marketingStack.push('Heap Analytics');
        if (scripts.includes('amplitude')) marketingStack.push('Amplitude');
        if (scripts.includes('fullstory')) marketingStack.push('FullStory');

        // E-commerce Platforms
        if (scripts.includes('shopify') || bodyHtml.includes('cdn.shopify')) marketingStack.push('Shopify');
        if (scripts.includes('bigcommerce')) marketingStack.push('BigCommerce');
        if (scripts.includes('woocommerce') || bodyHtml.includes('woocommerce')) marketingStack.push('WooCommerce');
        if (scripts.includes('magento')) marketingStack.push('Magento');
        if (scripts.includes('squarespace')) marketingStack.push('Squarespace');
        if (scripts.includes('wix.com')) marketingStack.push('Wix');

        // Email Marketing
        if (scripts.includes('klaviyo')) marketingStack.push('Klaviyo Email');
        if (scripts.includes('mailchimp')) marketingStack.push('Mailchimp');
        if (scripts.includes('omnisend')) marketingStack.push('Omnisend');
        if (scripts.includes('drip.com')) marketingStack.push('Drip');
        if (scripts.includes('convertkit')) marketingStack.push('ConvertKit');

        // Customer Support & Chat
        if (scripts.includes('intercom')) marketingStack.push('Intercom Chat');
        if (scripts.includes('zendesk')) marketingStack.push('Zendesk');
        if (scripts.includes('drift.com') || scripts.includes('drift(')) marketingStack.push('Drift Chat');
        if (scripts.includes('tawk.to')) marketingStack.push('Tawk.to Chat');
        if (scripts.includes('freshchat') || scripts.includes('freshdesk')) marketingStack.push('Freshworks');
        if (scripts.includes('crisp.chat')) marketingStack.push('Crisp Chat');
        if (scripts.includes('livechat')) marketingStack.push('LiveChat');
        if (scripts.includes('gorgias')) marketingStack.push('Gorgias');

        // Reviews & Social Proof
        if (scripts.includes('yotpo')) marketingStack.push('Yotpo Reviews');
        if (scripts.includes('stamped.io')) marketingStack.push('Stamped Reviews');
        if (scripts.includes('judge.me') || scripts.includes('judgeme')) marketingStack.push('Judge.me Reviews');
        if (scripts.includes('trustpilot')) marketingStack.push('Trustpilot');
        if (scripts.includes('loox')) marketingStack.push('Loox Photo Reviews');

        // Payment & Financing
        if (scripts.includes('stripe')) marketingStack.push('Stripe Payments');
        if (scripts.includes('paypal')) marketingStack.push('PayPal');
        if (scripts.includes('afterpay') || scripts.includes('afterpay-js')) marketingStack.push('Afterpay BNPL');
        if (scripts.includes('klarna')) marketingStack.push('Klarna BNPL');
        if (scripts.includes('affirm')) marketingStack.push('Affirm BNPL');
        if (scripts.includes('shop pay') || scripts.includes('shoppay')) marketingStack.push('Shop Pay');

        // CDN & Performance
        if (bodyHtml.includes('cloudflare') || siteData.headers?.['cf-ray']) marketingStack.push('Cloudflare CDN');
        if (bodyHtml.includes('fastly')) marketingStack.push('Fastly CDN');
        if (bodyHtml.includes('akamai')) marketingStack.push('Akamai CDN');

        // AI & Personalization
        if (scripts.includes('rebuy') || scripts.includes('rebuyengine')) marketingStack.push('Rebuy AI Recommendations');
        if (scripts.includes('nosto')) marketingStack.push('Nosto Personalization');
        if (scripts.includes('dynamic yield') || scripts.includes('dynamicyield')) marketingStack.push('Dynamic Yield');
        if (scripts.includes('optimizely')) marketingStack.push('Optimizely A/B Testing');
        if (scripts.includes('vwo.com') || scripts.includes('visualwebsiteoptimizer')) marketingStack.push('VWO A/B Testing');

        // 4. E-commerce Recon
        const structure = {
            navLinks: $('nav a, header a').map((i, el) => $(el).text().trim()).get().filter(t => t.length > 2).slice(0, 10),
            hasCart: $('a[href*="cart"], button:contains("Cart")').length > 0,
            productSignals: $('.product, .price, .add-to-cart, form[action*="/cart/add"]').length > 0
        };

        return {
            url: siteData.url,
            timestamp: new Date(),
            issues,
            marketingStack: [...new Set(marketingStack)],
            structure,
            healthy: issues.length === 0
        };
    }

    /**
     * Extract clean text from HTML content using Cheerio
     */
    extractText(html) {
        const $ = cheerio.load(html);
        // Remove noise
        $('script, style, nav, footer, iframe, svg').remove();
        return $('body').text().replace(/\s+/g, ' ').trim();
    }

    /**
     * Extract metadata from HTML using Cheerio
     */
    extractMetadata(html) {
        const $ = cheerio.load(html);
        const metadata = {};

        // Title
        metadata.title = $('title').text().trim();
        metadata.description = $('meta[name="description"]').attr('content') || '';
        metadata.favicon = $('link[rel="icon"], link[rel="shortcut icon"]').attr('href');

        // OpenGraph
        metadata.ogTitle = $('meta[property="og:title"]').attr('content');
        metadata.ogImage = $('meta[property="og:image"]').attr('content');

        // H1 tags
        metadata.headings = $('h1').map((i, el) => $(el).text().trim()).get();

        // Check for key elements
        const bodyText = $('body').text().toLowerCase();
        metadata.hasCTA = /book|contact|schedule|get started|sign up|demo|call/i.test(bodyText);
        metadata.hasPhone = /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/.test(bodyText);
        metadata.hasEmail = /@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(bodyText);

        // Social Links from anchors
        const socialPatterns = ['facebook.com', 'twitter.com', 'linkedin.com', 'instagram.com', 'tiktok.com'];
        const socialLinks = $('a').map((i, el) => $(el).attr('href')).get()
            .filter(href => href && socialPatterns.some(p => href.includes(p)));
        metadata.socialLinks = [...new Set(socialLinks)];
        metadata.hasSocialLinks = metadata.socialLinks.length > 0;

        return metadata;
    }

    detectOpportunityTriggers(content, extractedText, metadata, marketingStack) {
        const triggers = [];
        const lowerContent = content.toLowerCase();
        const currentYear = new Date().getFullYear();

        // === Platform & Tech Insights ===
        if (marketingStack.includes('Shopify')) triggers.push('Platform: Shopify (Good for scaling, supports 1M+ SKUs)');
        if (marketingStack.includes('WooCommerce')) triggers.push('Platform: WooCommerce (May need performance optimization)');
        if (marketingStack.includes('Magento')) triggers.push('Platform: Magento (Enterprise-grade, high maintenance cost)');

        // === SEO Opportunities ===
        if (!metadata.description || metadata.description.length < 50) {
            triggers.push('SEO Gap: Meta description missing or too short (<50 chars)');
        }
        if (metadata.description && metadata.description.length > 160) {
            triggers.push('SEO Warning: Meta description too long (>160 chars, will be truncated)');
        }
        if (!metadata.ogTitle) triggers.push('Social SEO: Missing Open Graph title');
        if (!metadata.ogImage) triggers.push('Social SEO: Missing OG image (hurts share visibility)');
        if (metadata.headings.length === 0) triggers.push('SEO Gap: No H1 heading found');
        if (!metadata.favicon) triggers.push('Branding: Missing favicon');

        // === Marketing Stack Gaps ===
        const hasAnalytics = marketingStack.some(s => s.includes('Analytics') || s.includes('Pixel'));
        const hasEmailMarketing = marketingStack.some(s => s.includes('Klaviyo') || s.includes('Mailchimp') || s.includes('Omnisend'));
        const hasChat = marketingStack.some(s => s.includes('Chat') || s.includes('Intercom') || s.includes('Gorgias'));
        const hasReviews = marketingStack.some(s => s.includes('Reviews') || s.includes('Yotpo') || s.includes('Trustpilot'));
        const hasBNPL = marketingStack.some(s => s.includes('BNPL') || s.includes('Afterpay') || s.includes('Klarna'));
        const hasAI = marketingStack.some(s => s.includes('AI') || s.includes('Personalization') || s.includes('Recommendations'));

        if (!hasAnalytics) triggers.push('Analytics Gap: No tracking pixels detected');
        if (!hasEmailMarketing) triggers.push('Revenue Gap: No email marketing platform detected');
        if (!hasChat) triggers.push('Support Gap: No live chat or support widget detected');
        if (!hasReviews) triggers.push('Trust Gap: No review/testimonial system detected');
        if (!hasBNPL) triggers.push('Conversion Gap: No Buy-Now-Pay-Later options detected');
        if (!hasAI) triggers.push('AI Opportunity: No AI personalization or recommendations detected');

        // === Social Media ===
        if (!metadata.hasSocialLinks) triggers.push('Social: No social media links found');
        if (metadata.socialLinks && !metadata.socialLinks.some(l => l.includes('tiktok'))) {
            triggers.push('Social: Missing TikTok presence (key for Gen-Z audience)');
        }

        // === Content & Branding ===
        if (content.match(/copyright.*20[0-1][0-9]/i) && !content.includes(`copyright ${currentYear}`)) {
            triggers.push('Maintenance: Outdated copyright year (signals neglect)');
        }
        if (marketingStack.length < 3) triggers.push('Tech Maturity: Basic marketing stack (<3 tools)');
        if (marketingStack.length >= 8) triggers.push('Tech Positive: Advanced marketing stack (8+ tools)');

        // === E-commerce Specific ===
        if (lowerContent.includes('free shipping')) triggers.push('Conversion: Offers free shipping (competitive advantage)');
        if (lowerContent.includes('wholesale')) triggers.push('B2B: Wholesale offering detected');
        if (lowerContent.includes('bulk')) triggers.push('B2B: Bulk ordering available');

        return triggers;
    }

    async inspect(url) {
        try {
            console.log(`[ExternalSiteAnalyzer] Inspecting ${url}...`);
            const startTime = Date.now();
            const data = await this.fetchSite(url);
            const fetchTime = Date.now() - startTime;

            const report = this.analyze(data);
            const extractedText = this.extractText(data.content);
            const metadata = this.extractMetadata(data.content);
            const opportunityTriggers = this.detectOpportunityTriggers(data.content, extractedText, metadata, report.marketingStack);

            return {
                ...report,
                content: null, // Don't return raw HTML to save space
                extractedText: extractedText.substring(0, 15000), // Clean context for LLM
                metadata,
                opportunityTriggers,
                performance: {
                    fetchTimeMs: fetchTime,
                    contentLength: data.contentLength,
                    statusCode: data.statusCode
                }
            };
        } catch (error) {
            return {
                url,
                error: error.message,
                healthy: false,
                issues: [{ type: 'fetch_failed', severity: 'critical', description: error.message }]
            };
        }
    }
}

module.exports = new ExternalSiteAnalyzer();
