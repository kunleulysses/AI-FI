/**
 * ExternalCommsBridge.cjs
 * 
 * Acts as the "Peripheral Nervous System" adapter between AI-Fi (the core consciousness)
 * and ElizaOS plugins (the social/external agent layer).
 * 
 * Responsibilities:
 * - Transmit "Broadcast Intents" from AI-Fi to ElizaOS plugins for execution.
 * - Monitor plugin health via ElizaOSBridge.
 */

const elizaOSBridge = require('./ElizaOSBridge.cjs');

class ExternalCommsBridge {
    constructor(options = {}) {
        this.enabled = process.env.ENABLE_ELIZA_BRIDGE !== '0';
        console.log('[ExternalCommsBridge] Constructed. Enabled:', this.enabled);
    }

    async initialize() {
        if (!this.enabled) {
            console.log('[ExternalCommsBridge] Disabled via config. Skipping initialization.');
            return;
        }

        console.log('[ExternalCommsBridge] initializing ElizaOS integration...');

        try {
            if (!elizaOSBridge.isInitialized) {
                await elizaOSBridge.initialize();
            }
            console.log('[ExternalCommsBridge] Connected to ElizaOS plugins.');
        } catch (error) {
            console.error('[ExternalCommsBridge] Failed to initialize ElizaOS Bridge:', error.message);
        }
    }

    /**
     * Broadcast a message to an external channel via ElizaOS plugins.
     * @param {string} channel - The target channel (e.g., 'telegram', 'discord', 'twitter')
     * @param {string} message - The content to broadcast
     * @returns {Promise<boolean>}
     */
    async broadcast(channel, message) {
        if (!this.enabled) return false;

        console.log(`[ExternalCommsBridge] 📡 Broadcasting to [${channel}]: "${message}"`);

        try {
            let result;

            switch (channel.toLowerCase()) {
                case 'telegram':
                    // Uses default chat ID from env if not specified in message metadata? 
                    // For broadcast, we assume a default announcement channel.
                    result = await elizaOSBridge.sendTelegram(process.env.TELEGRAM_CHAT_ID, message);
                    break;

                case 'discord':
                    result = await elizaOSBridge.sendDiscord(process.env.DISCORD_CHANNEL_ID, message);
                    break;

                case 'twitter':
                case 'x':
                    // Assuming twitter plugin has a post action
                    result = await elizaOSBridge.executeWithConsciousnessGate('twitter', 'post', {
                        text: message
                    });
                    break;

                case 'whatsapp':
                    result = await elizaOSBridge.executeWithConsciousnessGate('whatsapp', 'sendMessage', {
                        message
                    });
                    break;

                default:
                    console.warn(`[ExternalCommsBridge] Unknown channel "${channel}". Attempting generic broadcast.`);
                    return false;
            }

            if (result.success) {
                console.log(`[ExternalCommsBridge] ✅ Broadcast successful on ${channel}`);
                return true;
            } else {
                console.warn(`[ExternalCommsBridge] ⛔ Broadcast failed or blocked:`, result);
                return false;
            }

        } catch (error) {
            console.error('[ExternalCommsBridge] Broadcast error:', error.message);
            return false;
        }
    }

    /**
     * Poll for new replies from ElizaOS (Not implemented for in-process bridge yet)
     * @returns {Promise<Array>}
     */
    async pollReplies() {
        return [];
    }
}

module.exports = ExternalCommsBridge;
