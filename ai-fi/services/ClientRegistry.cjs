/**
 * ClientRegistry.cjs
 * 
 * Manages AI-Fi client profiles with Sigil DNA fingerprints.
 * Persists client data to data/clients.json for cross-session memory.
 */

const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '../data');
const CLIENTS_FILE = path.join(DATA_DIR, 'clients.json');
const CRYPTO_PATH = path.join(__dirname, '../../server/consciousness/dna/SigilDNAField.cjs');

// Try to load the REAL Sigil DNA Field
let SigilDNAField;
try {
    SigilDNAField = require(CRYPTO_PATH);
} catch (e) {
    console.warn('[ClientRegistry] SigilDNAField not found, falling back to legacy mode.');
}

class ClientRegistry {
    constructor() {
        this.name = 'ClientRegistry';
        this.clients = new Map();
        this.isLoaded = false;
    }

    /**
     * Initialize and load existing clients
     */
    async initialize() {
        await this.ensureDataDir();
        await this.loadClients();
        console.log(`📋 [ClientRegistry] Loaded ${this.clients.size} clients`);
        return { success: true, clientCount: this.clients.size };
    }

    /**
     * Ensure data directory exists
     */
    async ensureDataDir() {
        try {
            await fs.mkdir(DATA_DIR, { recursive: true });
        } catch (e) {
            // Already exists
        }
    }

    /**
     * Load clients from disk
     */
    async loadClients() {
        try {
            const data = await fs.readFile(CLIENTS_FILE, 'utf-8');
            const parsed = JSON.parse(data);

            for (const client of parsed.clients || []) {
                this.clients.set(client.sigilDna, client);
            }
            this.isLoaded = true;
        } catch (e) {
            // No file yet, start fresh
            this.isLoaded = true;
        }
    }

    /**
     * Save clients to disk
     */
    async saveClients() {
        const data = {
            version: '1.0.0',
            lastModified: new Date().toISOString(),
            clients: Array.from(this.clients.values())
        };

        await fs.writeFile(CLIENTS_FILE, JSON.stringify(data, null, 2), 'utf-8');
        console.log(`💾 [ClientRegistry] Saved ${this.clients.size} clients`);
    }

    /**
     * Generate Sigil DNA for a client
     */
    /**
     * Generate Sigil DNA for a client
     * Uses REAL Cryptographic Geometry if available.
     */
    generateSigilDna(clientName, industry) {
        if (SigilDNAField) {
            try {
                const field = new SigilDNAField();
                const sigil = field.generateSigil(
                    { id: clientName, name: clientName },
                    `Client Identity: ${industry}`,
                    [industry, 'client'],
                    { shape: 'SPIRAL' }
                );
                // Return the Soulprint (The Real ID)
                return sigil.harmonics.soulprint;
            } catch (e) {
                console.error('[ClientRegistry] Real Sigil Gen failed:', e);
            }
        }

        // Fallback or Cosmetic Mode
        const seed = `${clientName}:${industry}:${Date.now()}`;
        return `sigil_${crypto.createHash('sha256').update(seed).digest('hex').substring(0, 32)}`;
    }

    /**
     * Register a new client
     */
    async registerClient(profile) {
        const { name, industry, location, budget, mission, products, competitors } = profile;

        if (!name || !industry) {
            throw new Error('Client name and industry are required');
        }

        // Check if client already exists by name
        for (const client of this.clients.values()) {
            if (client.name.toLowerCase() === name.toLowerCase()) {
                console.log(`📋 [ClientRegistry] Client "${name}" already exists`);
                return client;
            }
        }

        const sigilDna = this.generateSigilDna(name, industry);

        const client = {
            sigilDna,
            name,
            industry,
            location: location || 'Unknown',
            budget: budget || 0,
            mission: mission || '',
            products: products || [],
            competitors: competitors || [],
            registeredAt: new Date().toISOString(),
            lastInteraction: new Date().toISOString(),
            interactions: 0,
            recommendations: [],
            outcomes: []
        };

        this.clients.set(sigilDna, client);
        await this.saveClients();

        console.log(`✅ [ClientRegistry] Registered client: ${name} (${sigilDna})`);
        return client;
    }

    /**
     * Get client by Sigil DNA
     */
    getClient(sigilDna) {
        return this.clients.get(sigilDna) || null;
    }

    /**
     * Get client by name
     */
    getClientByName(name) {
        for (const client of this.clients.values()) {
            if (client.name.toLowerCase() === name.toLowerCase()) {
                return client;
            }
        }
        return null;
    }

    /**
     * Update client interaction
     */
    async recordInteraction(sigilDna, interactionData = {}) {
        const client = this.clients.get(sigilDna);
        if (!client) return null;

        client.interactions++;
        client.lastInteraction = new Date().toISOString();

        if (interactionData.recommendation) {
            client.recommendations.push({
                ...interactionData.recommendation,
                timestamp: new Date().toISOString()
            });
        }

        if (interactionData.outcome) {
            client.outcomes.push({
                ...interactionData.outcome,
                timestamp: new Date().toISOString()
            });
        }

        await this.saveClients();
        return client;
    }

    /**
     * Get all clients
     */
    getAllClients() {
        return Array.from(this.clients.values());
    }

    /**
     * Get registry stats
     */
    getStats() {
        return {
            totalClients: this.clients.size,
            byIndustry: this.getClientsByIndustry(),
            totalInteractions: Array.from(this.clients.values())
                .reduce((sum, c) => sum + c.interactions, 0)
        };
    }

    /**
     * Get clients grouped by industry
     */
    getClientsByIndustry() {
        const groups = {};
        for (const client of this.clients.values()) {
            const industry = client.industry || 'Other';
            if (!groups[industry]) groups[industry] = 0;
            groups[industry]++;
        }
        return groups;
    }
}

// Singleton
let instance = null;
async function getClientRegistry() {
    if (!instance) {
        instance = new ClientRegistry();
        await instance.initialize();
    }
    return instance;
}

module.exports = { ClientRegistry, getClientRegistry };
