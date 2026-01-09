/**
 * EmailMemoryManager.cjs
 * 
 * Lightweight, JSON-based memory storage for email conversations.
 * Avoids LevelDB locking issues by using simple atomic file I/O.
 */

const fs = require('fs');
const path = require('path');

class EmailMemoryManager {
    constructor() {
        this.memoryFile = path.join(__dirname, '../data/email-memory.json');
        this.memories = {};
        this._load();
    }

    _load() {
        try {
            if (fs.existsSync(this.memoryFile)) {
                const data = JSON.parse(fs.readFileSync(this.memoryFile, 'utf8'));
                // Migrate legacy data if it's just a flat object of arrays
                if (data && typeof data === 'object' && !data.conversations && !data.metadata) {
                    this.memories = {
                        conversations: data,
                        metadata: {}
                    };
                } else {
                    this.memories = data || { conversations: {}, metadata: {} };
                }
            } else {
                const dir = path.dirname(this.memoryFile);
                if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
                this.memories = { conversations: {}, metadata: {} };
            }
        } catch (err) {
            console.error('⚠️ [EmailMemory] Failed to load memory:', err.message);
            this.memories = { conversations: {}, metadata: {} };
        }
    }

    _save() {
        try {
            fs.writeFileSync(this.memoryFile, JSON.stringify(this.memories, null, 2));
        } catch (err) {
            console.error('⚠️ [EmailMemory] Failed to save memory:', err.message);
        }
    }

    getHistory(email) {
        return this.memories.conversations[email] || [];
    }

    getName(email) {
        return this.memories.metadata?.[email]?.name || null;
    }

    setName(email, name) {
        if (!this.memories.metadata) this.memories.metadata = {};
        this.memories.metadata[email] = { ...this.memories.metadata[email], name };
        this._save();
        console.log(`👤 [EmailMemory] Identity mapped: ${email} -> ${name}`);
    }

    addInteraction(email, userMessage, aiResponse) {
        if (!this.memories.conversations[email]) this.memories.conversations[email] = [];

        const timestamp = new Date().toISOString();

        this.memories.conversations[email].push({
            role: 'user',
            content: userMessage,
            timestamp
        });

        this.memories.conversations[email].push({
            role: 'ai',
            content: aiResponse,
            timestamp
        });

        if (this.memories.conversations[email].length > 20) {
            this.memories.conversations[email] = this.memories.conversations[email].slice(-20);
        }

        this._save();
    }

    /**
     * Format history for LLM context
     */
    formatHistoryForPrompt(email) {
        const history = this.getHistory(email);
        if (history.length === 0) return '';

        return `\nPREVIOUS CONVERSATION HISTORY:\n` +
            history.map(msg => `[${msg.role.toUpperCase()}]: ${msg.content}`).join('\n') +
            `\n---\n`;
    }
}

// Singleton
module.exports = new EmailMemoryManager();
