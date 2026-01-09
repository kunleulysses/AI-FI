/**
 * Digital Pulse Scanner
 * Analyzes prospect websites and generates a "Digital Pulse" score.
 * 
 * Internal: Uses Clarity/Coherence terminology
 * External: Presents as "Website Health Score" with professional language
 */

const path = require('path');
const eventBus = require('../../server/consciousness/ConsciousnessEventBus.cjs');
const { getGoogleAIServices } = require('../services/GoogleAIServices.cjs');

let ExternalSiteAnalyzer;
try {
    ExternalSiteAnalyzer = require('../../server/external-site-analyzer.cjs');
} catch (e) {
    try {
        // Fallback to tools directory if not in server root
        ExternalSiteAnalyzer = require('../tools/external-site-analyzer.cjs');
    } catch (err) {
        console.warn('[DigitalPulseScanner] ExternalSiteAnalyzer not found, using mock');
    }
}

class DigitalPulseScanner {
    constructor() {
        this.name = 'DigitalPulseScanner';
        this.analyzer = ExternalSiteAnalyzer ? ExternalSiteAnalyzer : null; // It exports a singleton instance
        this.googleAI = null;
        this.initGoogleAI();
    }

    async initGoogleAI() {
        try {
            this.googleAI = await getGoogleAIServices();
        } catch (e) {
            console.warn('[DigitalPulseScanner] Google AI not available:', e.message);
        }
    }

    /**
     * Scan a URL and compute its "Digital Pulse"
     * @param {string} url - Target website URL
     * @returns {Object} Resonance Report with Clarity/Coherence scores
     */
    async scan(url) {
        console.log(`🔍 [DigitalPulseScanner] Scanning: ${url}`);

        let rawAnalysis;
        let sentimentScore = 0;

        if (this.analyzer) {
            try {
                // Use the real analyzer
                rawAnalysis = await this.analyzer.inspect(url);

                // Enhanced Analysis with Google AI
                if (this.googleAI && rawAnalysis.extractedText) {
                    const sentiment = await this.googleAI.analyzeSentiment(rawAnalysis.extractedText.substring(0, 5000));
                    if (sentiment.success) {
                        sentimentScore = sentiment.sentiment.score;
                        rawAnalysis.sentiment = sentiment.sentiment;
                        console.log(`🧠 [DigitalPulseScanner] AI Sentiment Analysis: ${sentiment.sentiment.label} (${sentimentScore})`);
                    }
                }

            } catch (e) {
                console.error(`[DigitalPulseScanner] Analysis failed: ${e.message}`);
                rawAnalysis = this._getMockAnalysis(url);
            }
        } else {
            rawAnalysis = this._getMockAnalysis(url);
        }

        // Compute Digital Pulse (internal terms)
        const pulse = this._computePulse(rawAnalysis);

        // Generate Resonance Report
        const report = {
            url,
            scannedAt: new Date().toISOString(),

            // Internal metrics (for AI-Fi)
            internal: {
                clarity: pulse.clarity,
                coherence: pulse.coherence,
                resonanceScore: (pulse.clarity + pulse.coherence) / 2
            },

            // External metrics (for client-facing copy)
            external: {
                websiteHealthScore: Math.round(pulse.resonanceScore * 100),
                performanceGrade: this._getGrade(pulse.coherence),
                contentQualityGrade: this._getGrade(pulse.clarity),
                summary: this._generateExternalSummary(pulse)
            },

            // Raw data for debugging
            rawAnalysis
        };

        // Emit event for other systems
        eventBus.emit('scout:pulse:scanned', report);

        return report;
    }

    /**
     * Compute Clarity and Coherence from raw analysis
     */
    _computePulse(analysis) {
        // Clarity = Content quality (readability, SEO, no broken links)
        const seoScore = analysis.seo?.score || 0.5;
        const contentScore = analysis.content?.readabilityScore || 0.5;
        const errorRate = analysis.errors?.length ? Math.min(analysis.errors.length / 10, 1) : 0;
        const clarity = ((seoScore + contentScore) / 2) * (1 - errorRate * 0.5);

        // Coherence = Technical stability (performance, mobile, SSL)
        const perfScore = analysis.performance?.score || 0.5;
        const mobileScore = analysis.mobile?.friendly ? 1 : 0.5;
        const sslScore = analysis.ssl?.valid ? 1 : 0.3;
        const coherence = (perfScore * 0.5) + (mobileScore * 0.3) + (sslScore * 0.2);

        const resonanceScore = (clarity * 0.5) + (coherence * 0.5);

        return { clarity, coherence, resonanceScore };
    }

    _getGrade(score) {
        if (score >= 0.9) return 'A+';
        if (score >= 0.8) return 'A';
        if (score >= 0.7) return 'B';
        if (score >= 0.6) return 'C';
        if (score >= 0.5) return 'D';
        return 'F';
    }

    _generateExternalSummary(pulse) {
        const score = Math.round(pulse.resonanceScore * 100);
        if (score >= 85) {
            return `Your website demonstrates excellent technical performance and content quality. Minor optimizations could push it to best-in-class.`;
        } else if (score >= 70) {
            return `Your website shows solid fundamentals with room for improvement in ${pulse.clarity < pulse.coherence ? 'content clarity' : 'technical performance'}.`;
        } else if (score >= 50) {
            return `Your website has significant opportunities for improvement. We identified ${pulse.clarity < 0.6 ? 'content quality' : 'performance'} as a priority area.`;
        } else {
            return `Your website requires immediate attention. Critical issues are impacting user experience and search visibility.`;
        }
    }

    _getMockAnalysis(url) {
        // Mock analysis for testing when ExternalSiteAnalyzer unavailable
        return {
            url,
            seo: { score: 0.7 + Math.random() * 0.2 },
            content: { readabilityScore: 0.6 + Math.random() * 0.3 },
            performance: { score: 0.5 + Math.random() * 0.4 },
            mobile: { friendly: Math.random() > 0.3 },
            ssl: { valid: Math.random() > 0.2 },
            errors: Math.random() > 0.7 ? ['console error 1'] : []
        };
    }
}

// Singleton
const scanner = new DigitalPulseScanner();

// CLI execution
if (require.main === module) {
    const url = process.argv[2];
    if (!url) {
        console.log('Usage: node DigitalPulseScanner.cjs <url>');
        process.exit(1);
    }
    scanner.scan(url).then(report => {
        console.log('\n📊 RESONANCE REPORT');
        console.log('===================');
        console.log(`URL: ${report.url}`);
        console.log(`\n🔮 Internal (AI-Fi):`);
        console.log(`   Clarity: ${(report.internal.clarity * 100).toFixed(0)}%`);
        console.log(`   Coherence: ${(report.internal.coherence * 100).toFixed(0)}%`);
        console.log(`   Resonance: ${(report.internal.resonanceScore * 100).toFixed(0)}%`);
        console.log(`\n📈 External (Client-Facing):`);
        console.log(`   Health Score: ${report.external.websiteHealthScore}/100`);
        console.log(`   Performance: ${report.external.performanceGrade}`);
        console.log(`   Content: ${report.external.contentQualityGrade}`);
        console.log(`\n💬 Summary: "${report.external.summary}"`);
    }).catch(console.error);
}

module.exports = scanner;
module.exports.DigitalPulseScanner = DigitalPulseScanner;
