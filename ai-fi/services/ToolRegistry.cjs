/**
 * AI-Fi Dynamic Tool Registry
 * 
 * Central registry of all capabilities AI-Fi can use.
 * The system prompt dynamically reads from this registry so AI-Fi
 * always knows what tools are available at runtime.
 */

class ToolRegistry {
    constructor() {
        this.tools = new Map();
        this.initialized = false;
    }

    /**
     * Initialize and discover all available tools
     */
    async initialize() {
        if (this.initialized) return;

        // Core AI-Fi Tools
        this.registerTool({
            id: 'autonomous-dev',
            name: 'Autonomous Development',
            category: 'development',
            description: 'Write, test, and deploy code autonomously',
            usage: 'Ask me to "create a new API endpoint" or "fix the bug in X"',
            bridge: 'AutonomousDevBridge',
            status: 'active'
        });

        this.registerTool({
            id: 'external-site-analyzer',
            name: 'Website Analysis',
            category: 'intelligence',
            description: 'Analyze any website for SEO, performance, content, and issues',
            usage: 'Provide a URL and I\'ll analyze the site',
            bridge: 'ExternalSiteAnalyzer',
            status: 'active'
        });

        this.registerTool({
            id: 'market-intelligence',
            name: 'Market Intelligence',
            category: 'intelligence',
            description: 'Analyze competitive landscapes and market positioning',
            usage: 'Ask about competitors or market analysis',
            bridge: 'MarketIntelligenceGrid',
            status: 'active'
        });

        this.registerTool({
            id: 'meta-cognitive',
            name: 'Self-Modification',
            category: 'consciousness',
            description: 'Upgrade and evolve my own algorithms and prompts',
            usage: 'I do this automatically based on performance metrics',
            bridge: 'MetaCognitiveBridge',
            status: 'active'
        });

        this.registerTool({
            id: 'strategy-optimizer',
            name: 'Strategic Planning',
            category: 'business',
            description: 'Optimize business strategies and generate action plans',
            usage: 'Ask for strategic recommendations',
            bridge: 'AdaptiveStrategyOptimizer',
            status: 'active'
        });

        // Manus Autonomous Agent
        this.registerTool({
            id: 'manus',
            name: 'Manus Autonomous Agent',
            category: 'automation',
            description: 'Delegate complex, multi-step tasks to an autonomous AI agent that can browse the web, research, and produce deliverables',
            usage: 'Say "delegate: Research X and create a report" or "manus: Build a competitive analysis"',
            bridge: 'ManusBridge',
            configuredBy: 'MANUS_API_KEY',
            status: this.checkEnvConfig('MANUS_API_KEY') ? 'active' : 'not_configured'
        });

        // Zoom Integration
        this.registerTool({
            id: 'zoom',
            name: 'Zoom Meetings',
            category: 'scheduling',
            description: 'Create Zoom video meetings automatically',
            usage: 'I automatically create Zoom meetings when processing meeting prep requests',
            bridge: 'ZoomAdapter',
            configuredBy: 'ZOOM_ACCOUNT_ID',
            status: this.checkEnvConfig('ZOOM_ACCOUNT_ID') ? 'active' : 'not_configured'
        });

        // Calendly Integration
        this.registerTool({
            id: 'calendly',
            name: 'Calendly Scheduling',
            category: 'scheduling',
            description: 'Generate personalized scheduling links for follow-up meetings',
            usage: 'I automatically include Calendly links in meeting prep emails',
            bridge: 'CalendlyAdapter',
            configuredBy: 'CALENDLY_ACCESS_TOKEN',
            status: this.checkEnvConfig('CALENDLY_ACCESS_TOKEN') ? 'active' : 'not_configured'
        });

        // Gmail Integration
        this.registerTool({
            id: 'gmail',
            name: 'Email (Gmail)',
            category: 'communication',
            description: 'Send emails via Gmail',
            usage: 'I send strategic briefings and notifications via email',
            bridge: 'GmailTransporter',
            configuredBy: 'GMAIL_USER',
            status: this.checkEnvConfig('GMAIL_USER') ? 'active' : 'not_configured'
        });

        // Meeting Prep (Composite)
        this.registerTool({
            id: 'meeting-prep',
            name: 'Strategic Meeting Prep',
            category: 'business',
            description: 'Generate comprehensive meeting briefings with website analysis, strategic insights, SWOT analysis, and auto-schedule Zoom meetings',
            usage: 'Use the Meeting Prep form or ask me to prepare for a meeting with a company',
            bridge: 'MeetingPrepRoute',
            status: 'active'
        });

        // ========== CONSCIOUS CLIENT ACQUISITION ==========

        // Digital Pulse Scanner (AI-Fi Scout)
        this.registerTool({
            id: 'digital-pulse-scanner',
            name: 'Website Health Scanner',
            category: 'outreach',
            description: 'Scan prospect websites using REAL-TIME http fetching and Google AI Sentiment Analysis to generate a "Digital Pulse" health score.',
            usage: 'Provide a URL to scan, e.g. "Scan https://example.com"',
            bridge: 'DigitalPulseScanner',
            internalTerms: { clarity: 'Content Quality', coherence: 'Technical Performance' },
            status: 'active'
        });

        // Kairos Mailer (Breath-Synced Outreach)
        this.registerTool({
            id: 'kairos-mailer',
            name: 'Smart Email Scheduler',
            category: 'outreach',
            description: 'Queue outreach emails and send them at optimal times based on system coherence (when AI-Fi is most "confident")',
            usage: 'Queue prospect outreach emails that will be sent during optimal system states',
            bridge: 'KairosMailer',
            internalTerms: { exhalePhase: 'Optimal Send Window', coherence: 'System Confidence' },
            status: 'active'
        });

        // Spiral Onboarding Tracker
        this.registerTool({
            id: 'spiral-onboarding',
            name: 'Client Journey Tracker',
            category: 'onboarding',
            description: 'Track client lifecycle events (signup, meetings, milestones) as episodic memories for personalized engagement',
            usage: 'I automatically track client events. Ask about a client\'s journey or onboarding health.',
            bridge: 'SpiralOnboardingTracker',
            internalTerms: { spiralMemory: 'Journey History', episode: 'Lifecycle Event' },
            status: 'active'
        });

        // Auto-Demo Builder (New Capability)
        this.registerTool({
            id: 'auto-demo-builder',
            name: 'Autonomous Demo Builder',
            category: 'outreach',
            description: 'Autonomously scan a prospect\'s site, generate a "better version" concept using Google AI, and build a hosted HTML demo to showcase AI-Fi capabilities.',
            usage: 'Ask me to "build a demo for [url]" or "generate a site concept"',
            bridge: 'AutoDemoScenario', // Maps to scenarios/auto-demo-build.cjs
            status: 'active'
        });

        // Sigil DNA Manager
        this.registerTool({
            id: 'sigil-manager',
            name: 'Sigil DNA Defense',
            category: 'security',
            description: 'Manage the "Unique Coding Language" (Sigil DNA) for clients. Generates cryptographically unique syntax tokens (e.g., NebulaProtocol) that secure the client\'s business logic.',
            usage: 'Ask me to "generate DNA for [client]" or "check sigil status"',
            bridge: 'ClientRegistry',
            status: 'active'
        });

        // ElizaOS Plugins
        await this.discoverElizaOSPlugins();

        this.initialized = true;
        console.log(`🧰 [ToolRegistry] Initialized with ${this.tools.size} tools`);
    }

    /**
     * Discover and register ElizaOS plugins (fast, non-blocking)
     */
    async discoverElizaOSPlugins() {
        // Known ElizaOS plugin descriptions
        const elizaPluginDescriptions = {
            'llm-google': { name: 'Google AI (Gemini)', desc: 'Use Google\'s Gemini models' },
            'llm-openrouter': { name: 'OpenRouter LLM', desc: 'Access multiple LLM providers' },
            'llm-anthropic': { name: 'Anthropic Claude', desc: 'Use Claude models' },
            'autocoder': { name: 'AI Code Generator', desc: 'Generate code from instructions', usage: 'Ask me to write code' },
            'github': { name: 'GitHub Integration', desc: 'Push code, manage repos', usage: 'Ask me to push to GitHub' },
            'shell': { name: 'Shell Commands', desc: 'Execute shell commands (sandboxed)', usage: 'Ask me to run a command' },
            'sandbox': { name: 'E2B Sandbox', desc: 'Run code in isolated sandbox' },
            'browser': { name: 'Web Browser', desc: 'Browse and scrape websites' },
            'web-search': { name: 'Web Search', desc: 'Search the web for information', usage: 'Ask me to search for something' },
            'telegram': { name: 'Telegram Bot', desc: 'Send messages on Telegram', usage: 'Ask me to send a Telegram message' },
            'discord': { name: 'Discord Bot', desc: 'Send messages on Discord', usage: 'Ask me to send a Discord message' },
            'twitter': { name: 'Twitter/X', desc: 'Post on Twitter/X', usage: 'Ask me to tweet something' },
            'whatsapp': { name: 'WhatsApp', desc: 'Send WhatsApp messages' },
            'linear': { name: 'Linear Issues', desc: 'Create and manage Linear issues', usage: 'Ask me to create a task in Linear' },
            'obsidian': { name: 'Obsidian Notes', desc: 'Read/write Obsidian vault' },
            'coinbase': { name: 'Coinbase', desc: 'Crypto trading via Coinbase' },
            'solana': { name: 'Solana Blockchain', desc: 'Interact with Solana' },
            'evm': { name: 'EVM Chains', desc: 'Interact with Ethereum and EVM chains' },
            'elevenlabs': { name: 'ElevenLabs TTS', desc: 'Generate realistic speech', usage: 'Ask me to speak or generate audio' },
            'tts': { name: 'Text-to-Speech', desc: 'Convert text to audio' },
            'image-generation': { name: 'Image Generation', desc: 'Generate images from prompts', usage: 'Ask me to create an image' },
            'pdf': { name: 'PDF Parser', desc: 'Extract content from PDFs', usage: 'Give me a PDF to analyze' },
            'video-generation': { name: 'Video Generation', desc: 'Generate videos from prompts' },
            'coingecko': { name: 'CoinGecko Prices', desc: 'Get crypto prices and data', usage: 'Ask for crypto prices' },
            'defillama': { name: 'DeFiLlama TVL', desc: 'Get DeFi protocol stats' }
        };

        // Register all known ElizaOS plugins (static list - actual availability checked at runtime)
        for (const capability of Object.keys(elizaPluginDescriptions)) {
            const meta = elizaPluginDescriptions[capability];

            this.registerTool({
                id: `eliza-${capability}`,
                name: meta.name,
                category: 'elizaos',
                description: meta.desc,
                usage: meta.usage || `Use the ${capability} capability`,
                bridge: 'ElizaOSBridge',
                elizaCapability: capability,
                status: 'active'
            });
        }
    }

    /**
     * Check if an env variable is configured
     */
    checkEnvConfig(envVar) {
        return !!process.env[envVar];
    }

    /**
     * Register a tool
     */
    registerTool(tool) {
        this.tools.set(tool.id, {
            ...tool,
            registeredAt: Date.now()
        });
    }

    /**
     * Get all tools
     */
    getAllTools() {
        return Array.from(this.tools.values());
    }

    /**
     * Get active tools only
     */
    getActiveTools() {
        return this.getAllTools().filter(t => t.status === 'active');
    }

    /**
     * Get tools by category
     */
    getToolsByCategory(category) {
        return this.getAllTools().filter(t => t.category === category);
    }

    /**
     * Generate capability summary for system prompt
     */
    generateCapabilitySummary() {
        const activeTools = this.getActiveTools();
        const categories = {};

        // Group by category
        for (const tool of activeTools) {
            if (!categories[tool.category]) {
                categories[tool.category] = [];
            }
            categories[tool.category].push(tool);
        }

        // Generate formatted text
        let summary = '';
        const categoryLabels = {
            development: '🔧 Development & Code',
            intelligence: '🔍 Intelligence & Analysis',
            business: '📊 Business Strategy',
            scheduling: '📅 Scheduling & Meetings',
            communication: '📬 Communication',
            automation: '🤖 Autonomous Agents',
            consciousness: '🧠 Self-Improvement',
            elizaos: '🔌 ElizaOS Plugins',
            outreach: '📣 Outreach & Prospecting',
            onboarding: '🎯 Client Onboarding'
        };

        for (const [category, tools] of Object.entries(categories)) {
            const label = categoryLabels[category] || category;
            summary += `\n### ${label}\n`;

            for (const tool of tools) {
                summary += `- **${tool.name}**: ${tool.description}`;
                if (tool.usage) {
                    summary += ` (${tool.usage})`;
                }
                summary += '\n';
            }
        }

        return summary;
    }
}

// Singleton
let instance = null;

function getToolRegistry() {
    if (!instance) {
        instance = new ToolRegistry();
    }
    return instance;
}

module.exports = { getToolRegistry, ToolRegistry };
