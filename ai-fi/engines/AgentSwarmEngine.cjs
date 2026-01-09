/**
 * AgentSwarmEngine.cjs
 * 
 * Orchestrates the "Agentic Mesh" of specialized personalities (Sales, Support).
 * Extends the single-agent ElizaOS bridge into a multi-agent swarm.
 */

const fs = require('fs');
const path = require('path');
const ElizaOSBridge = require('../services/ElizaOSBridge.cjs');
const AutonomousDevBridge = require('../services/autonomousDevBridge.cjs');

const CHARACTERS_DIR = path.join(__dirname, '../../eliza-os/characters');

class AgentSwarmEngine {
    constructor() {
        this.name = 'AgentSwarmEngine';
        this.agents = new Map(); // id -> { name, role, character, context }
        this.activeAgentId = 'vanguard'; // Default to Sales
    }

    /**
     * Initialize the swarm by loading character definitions
     */
    async initialize() {
        console.log('🐝 [AgentSwarmEngine] Awakening the Swarm...');

        // Ensure ElizaOS is ready
        if (!ElizaOSBridge.isInitialized) {
            await ElizaOSBridge.initialize();
        }

        const characters = ['sales', 'support'];

        for (const charName of characters) {
            try {
                const charPath = path.join(CHARACTERS_DIR, `${charName}.character.json`);
                if (fs.existsSync(charPath)) {
                    const charDef = JSON.parse(fs.readFileSync(charPath, 'utf8'));
                    this.agents.set(charName, {
                        id: charName,
                        name: charDef.name,
                        role: charName === 'sales' ? 'Growth Architect' : 'System Guardian',
                        definition: charDef,
                        context: [] // Conversation history
                    });
                    console.log(`✨ [AgentSwarmEngine] Spawned Agent: ${charDef.name} (${charName})`);
                }
            } catch (e) {
                console.warn(`[AgentSwarmEngine] Failed to spawn ${charName}:`, e.message);
            }
        }
    }

    /**
     * Route a user message to the active agent
     */
    async processMessage(userId, text) {
        const agent = this.agents.get(this.activeAgentId);
        if (!agent) return { error: 'No active agent' };

        console.log(`🗣️ [AgentSwarmEngine] User -> ${agent.name}: "${text}"`);

        // 1. Check for switching intent
        const switchMatch = this._checkSwitchIntent(text);
        if (switchMatch) {
            this.activeAgentId = switchMatch;
            const newAgent = this.agents.get(switchMatch);
            return {
                text: `Transferring you to ${newAgent.name}. One moment.`,
                agent: 'System',
                switchedTo: newAgent.name
            };
        }

        // 2. Identify Intent: DEV vs CHAT
        const isDevIntent = /(change|update|fix|modify|create|add|make|set|refactor|optimize)\s+.*(code|ui|dashboard|background|color|button|text|feature|widget|canvas)/i.test(text);

        if (isDevIntent) {
            console.log('👷 [AgentSwarmEngine] Dev Intent Detected. Engaging Autocoder...');

            // Broadcast to Neural Mesh
            try {
                const NeuralMeshBridge = require('../services/NeuralMeshBridge.cjs');
                NeuralMeshBridge.broadcast('NEURAL_COMMAND', `Jarvis Loop: Engaging Autocoder for "${text}"`);
            } catch (e) { }

            const devResult = await AutonomousDevBridge.generateFeature(text, {
                agent: agent.name,
                source: 'voice_command'
            });

            const replyText = devResult.success
                ? `I've queued that development task for you. ${devResult.message}`
                : `I encountered an issue engaging the Autocoder: ${devResult.error}`;

            return {
                text: replyText,
                agent: agent.name,
                role: agent.role,
                isDev: true
            };
        }

        // 3. Generate Chat Response (using ElizaOS Bridge)
        const systemPrompt = `You are ${agent.name}. Your role is ${agent.role}.\n\nBio:\n${agent.definition.bio.join('\n')}\n\nStyle:\n${agent.definition.style.all.join(', ')}`;

        const response = await ElizaOSBridge.generateCode(text, {
            system: systemPrompt,
            history: agent.context
        });

        const replyText = response.result?.code || response.result?.result || response.result || "I am processing that request.";

        // Update context
        agent.context.push({ role: 'user', content: text });
        agent.context.push({ role: 'assistant', content: replyText });

        return {
            text: replyText,
            agent: agent.name,
            role: agent.role
        };
    }

    _checkSwitchIntent(text) {
        const lower = text.toLowerCase();
        if (lower.includes('sales') || lower.includes('vanguard')) return 'sales';
        if (lower.includes('support') || lower.includes('aegis') || lower.includes('help')) return 'support';
        return null;
    }

    getActiveAgent() {
        return this.agents.get(this.activeAgentId);
    }
}

module.exports = new AgentSwarmEngine();
