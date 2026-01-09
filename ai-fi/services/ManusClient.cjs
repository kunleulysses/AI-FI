/**
 * ManusClient.cjs - PRODUCTION GRADE
 * 
 * Full Integration for Manus AI API (Deep Research Agent)
 * 
 * CAPABILITIES:
 * - Tasks: Create, Get, Update, Delete (Autonomous research)
 * - Projects: Create, List (Organize tasks with instructions)
 * - Files: Upload, List, Get, Delete
 * - Webhooks: Create, Delete
 * - Multi-turn conversations
 * - OpenAI-compatible responses
 * 
 * Documentation: https://open.manus.im/docs
 * 
 * Required: MANUS_API_KEY
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

class ManusClient {
    constructor() {
        this.apiKey = process.env.MANUS_API_KEY;
        this.baseUrl = 'https://api.manus.ai/v1';

        if (!this.apiKey) {
            console.error('❌ [ManusClient] MANUS_API_KEY not configured');
        }
    }

    // ═══════════════════════════════════════════════════════════════
    // TASKS - Autonomous Research
    // ═══════════════════════════════════════════════════════════════

    /**
     * Create a new task (autonomous research)
     * @param {string} prompt - The research instruction
     * @param {object} options - Task options
     * @param {string} options.agentProfile - 'manus-1.5' (quality) or 'manus-1.5-lite' (speed)
     * @param {string} options.taskMode - 'chat', 'adaptive', or 'agent'
     * @param {string} options.projectId - Optional project to associate
     * @param {boolean} options.hideInTaskList - Hide from webapp
     * @param {boolean} options.createShareableLink - Create public link
     * @param {array} options.attachments - File attachments
     * @param {array} options.connectors - Connector IDs (gmail, notion, etc.)
     */
    async createTask(prompt, options = {}) {
        const payload = {
            prompt,
            agentProfile: options.agentProfile || 'manus-1.5',
            task_mode: options.taskMode || 'agent'
        };

        if (options.projectId) payload.project_id = options.projectId;
        if (options.hideInTaskList) payload.hide_in_task_list = true;
        if (options.createShareableLink) payload.create_shareable_link = true;
        if (options.attachments) payload.attachments = options.attachments;
        if (options.connectors) payload.connectors = options.connectors;
        if (options.taskId) payload.task_id = options.taskId; // For multi-turn
        if (options.locale) payload.locale = options.locale;

        console.log(`[ManusClient] Creating task: "${prompt.substring(0, 50)}..."`);

        const response = await this.request('POST', '/tasks', payload);
        console.log(`[ManusClient] ✓ Task created: ${response.task_id}`);

        return response;
    }

    /**
     * Continue an existing task (multi-turn conversation)
     */
    async continueTask(taskId, prompt, options = {}) {
        return await this.createTask(prompt, { ...options, taskId });
    }

    /**
     * Get task details
     */
    async getTask(taskId) {
        return await this.request('GET', `/tasks/${taskId}`);
    }

    /**
     * Get all tasks
     */
    async getTasks(options = {}) {
        const params = {};
        if (options.limit) params.limit = options.limit;
        if (options.offset) params.offset = options.offset;
        if (options.projectId) params.project_id = options.projectId;

        const queryString = Object.keys(params).length
            ? '?' + new URLSearchParams(params).toString()
            : '';

        return await this.request('GET', `/tasks${queryString}`);
    }

    /**
     * Update a task
     */
    async updateTask(taskId, updates) {
        return await this.request('PUT', `/tasks/${taskId}`, updates);
    }

    /**
     * Delete a task
     */
    async deleteTask(taskId) {
        return await this.request('DELETE', `/tasks/${taskId}`);
    }

    // ═══════════════════════════════════════════════════════════════
    // PROJECTS - Organize Tasks
    // ═══════════════════════════════════════════════════════════════

    /**
     * Create a project with default instructions
     */
    async createProject(name, instruction) {
        return await this.request('POST', '/projects', { name, instruction });
    }

    /**
     * List all projects
     */
    async listProjects() {
        return await this.request('GET', '/projects');
    }

    // ═══════════════════════════════════════════════════════════════
    // FILES - Upload & Manage
    // ═══════════════════════════════════════════════════════════════

    /**
     * Upload a file
     */
    async createFile(filename, content, mimeType = 'text/plain') {
        const base64Content = Buffer.from(content).toString('base64');
        return await this.request('POST', '/files', {
            filename,
            content: base64Content,
            mime_type: mimeType
        });
    }

    /**
     * List all files
     */
    async listFiles() {
        return await this.request('GET', '/files');
    }

    /**
     * Get file details
     */
    async getFile(fileId) {
        return await this.request('GET', `/files/${fileId}`);
    }

    /**
     * Delete a file
     */
    async deleteFile(fileId) {
        return await this.request('DELETE', `/files/${fileId}`);
    }

    // ═══════════════════════════════════════════════════════════════
    // WEBHOOKS - Real-time Notifications
    // ═══════════════════════════════════════════════════════════════

    /**
     * Create a webhook for task events
     */
    async createWebhook(url, events = ['task.completed']) {
        return await this.request('POST', '/webhooks', { url, events });
    }

    /**
     * Delete a webhook
     */
    async deleteWebhook(webhookId) {
        return await this.request('DELETE', `/webhooks/${webhookId}`);
    }

    // ═══════════════════════════════════════════════════════════════
    // AI-FI SPECIALIZED METHODS
    // ═══════════════════════════════════════════════════════════════

    /**
     * Deep research on a trading symbol
     */
    async researchSymbol(symbol) {
        const prompt = `
Perform deep research on ${symbol}:

1. **Recent News**: What are the latest developments (last 7 days)?
2. **Institutional Activity**: Any insider buying/selling or 13F filings?
3. **Technical Setup**: Key support/resistance levels
4. **Sentiment Analysis**: Social media and news sentiment score (1-10)
5. **Risk Factors**: Any red flags or headwinds?

Provide a final CONVICTION SCORE (1-10) with brief justification.
Format as JSON with keys: news, institutional, technical, sentiment, risks, conviction, justification
`;

        console.log(`[ManusClient] 🔬 Deep research on ${symbol}...`);
        return await this.createTask(prompt, { agentProfile: 'manus-1.5' });
    }

    /**
     * Analyze a company fundamentally
     */
    async analyzeCompany(symbol) {
        const prompt = `
Perform fundamental analysis on ${symbol}:

1. **Business Model**: How does this company make money?
2. **Competitive Moat**: What's their sustainable advantage?
3. **Financial Health**: Revenue growth, margins, debt levels
4. **Valuation**: P/E, P/S, PEG ratios vs industry
5. **Management Quality**: Recent executive moves, insider ownership
6. **Growth Catalysts**: Upcoming events, product launches, partnerships

Provide investment thesis and fair value estimate.
`;
        return await this.createTask(prompt, { agentProfile: 'manus-1.5' });
    }

    /**
     * Research a market trend or theme
     */
    async researchTrend(topic) {
        const prompt = `
Research this market trend: "${topic}"

Cover:
1. What's driving this trend?
2. Which companies/assets benefit most?
3. What are the risks/headwinds?
4. Timeline: Is this early, mid, or late stage?
5. Trading opportunities (both long and short)

Provide specific actionable ideas with risk/reward analysis.
`;
        return await this.createTask(prompt, { agentProfile: 'manus-1.5' });
    }

    /**
     * Get current market sentiment analysis
     */
    async getMarketSentiment() {
        const prompt = `
Analyze current market sentiment:

1. Fear/Greed indicators
2. Put/Call ratios
3. VIX analysis
4. Sector rotation patterns
5. Smart money vs retail positioning
6. News sentiment summary

Provide overall market sentiment score (1-10, 1=extreme fear, 10=extreme greed)
`;
        return await this.createTask(prompt, { agentProfile: 'manus-1.5-lite' });
    }

    // ═══════════════════════════════════════════════════════════════
    // REQUEST HANDLER
    // ═══════════════════════════════════════════════════════════════

    async request(method, endpoint, body = null) {
        if (!this.apiKey) throw new Error('MANUS_API_KEY required');

        const url = `${this.baseUrl}${endpoint}`;
        const options = {
            method,
            headers: {
                'API_KEY': this.apiKey,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        };

        if (body && method !== 'GET') {
            options.body = JSON.stringify(body);
        }

        try {
            console.log(`[ManusClient] ${method} ${endpoint}`);
            const response = await fetch(url, options);
            const text = await response.text();

            if (!response.ok) {
                throw new Error(`Manus API Error ${response.status}: ${text}`);
            }

            return text ? JSON.parse(text) : {};
        } catch (error) {
            console.error(`❌ [ManusClient] Request failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Test connection
     */
    async testConnection() {
        console.log('\n[ManusClient] ═══════════════════════════════════════');
        console.log('[ManusClient] TESTING CONNECTION');
        console.log('[ManusClient] ═══════════════════════════════════════');
        console.log(`  API Key: ${this.apiKey ? '✓ Set' : '✗ Missing'}`);

        try {
            // Create a simple test task
            const result = await this.createTask('Respond with exactly: CONNECTED', {
                agentProfile: 'manus-1.5-lite',
                hideInTaskList: true
            });

            console.log(`  🔬 Task Created: ✓`);
            console.log(`  📋 Task ID: ${result.task_id}`);
            console.log(`  🔗 URL: ${result.task_url}`);

            console.log('[ManusClient] ═══════════════════════════════════════\n');
            return { success: true, taskId: result.task_id };
        } catch (e) {
            console.error(`  ❌ Error: ${e.message}`);
            console.log('[ManusClient] ═══════════════════════════════════════\n');
            return { success: false, error: e.message };
        }
    }
}

module.exports = new ManusClient();
