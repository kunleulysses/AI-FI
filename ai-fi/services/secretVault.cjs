/**
 * SecretVault Service
 * Securely stores and retrieves tenant credentials using AES-256-GCM encryption.
 * In production, this would wrap AWS KMS, GCP Secret Manager, or HashiCorp Vault.
 * For now, it uses a local encrypted file store.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SECRETS_FILE = path.join(__dirname, '../data/secure_vault.enc');
const MASTER_KEY = process.env.VAULT_MASTER_KEY || 'development_master_key_32_bytes__'; // Must be 32 bytes
const ALGORITHM = 'aes-256-gcm';

// Ensure data directory exists
if (!fs.existsSync(path.dirname(SECRETS_FILE))) {
    fs.mkdirSync(path.dirname(SECRETS_FILE), { recursive: true });
}

class SecretVault {
    constructor() {
        this.cache = new Map();
        this.load();
    }

    load() {
        try {
            if (fs.existsSync(SECRETS_FILE)) {
                const data = fs.readFileSync(SECRETS_FILE, 'utf8');
                const decrypted = this.decrypt(JSON.parse(data));
                this.cache = new Map(Object.entries(JSON.parse(decrypted)));
            }
        } catch (error) {
            console.error('[SecretVault] Failed to load vault:', error.message);
            // Start fresh if corrupted
            this.cache = new Map();
        }
    }

    save() {
        try {
            const plainText = JSON.stringify(Object.fromEntries(this.cache));
            const encrypted = this.encrypt(plainText);
            fs.writeFileSync(SECRETS_FILE, JSON.stringify(encrypted));
        } catch (error) {
            console.error('[SecretVault] Failed to save vault:', error.message);
        }
    }

    encrypt(text) {
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(MASTER_KEY), iv);
        let encrypted = cipher.update(text, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        const authTag = cipher.getAuthTag().toString('hex');
        return {
            iv: iv.toString('hex'),
            content: encrypted,
            tag: authTag
        };
    }

    decrypt(encryptedData) {
        const decipher = crypto.createDecipheriv(
            ALGORITHM,
            Buffer.from(MASTER_KEY),
            Buffer.from(encryptedData.iv, 'hex')
        );
        decipher.setAuthTag(Buffer.from(encryptedData.tag, 'hex'));
        let decrypted = decipher.update(encryptedData.content, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    }

    /**
     * Stores a secret for a tenant.
     * @param {string} tenantId 
     * @param {string} key - e.g., 'twilio_auth_token'
     * @param {string} value 
     */
    async store(tenantId, key, value) {
        if (!this.cache.has(tenantId)) {
            this.cache.set(tenantId, {});
        }
        const tenantSecrets = this.cache.get(tenantId);
        tenantSecrets[key] = value;
        this.cache.set(tenantId, tenantSecrets);
        this.save();
        console.log(`[SecretVault] Stored secret '${key}' for tenant ${tenantId}`);
    }

    /**
     * Retrieves a secret for a tenant.
     * @param {string} tenantId 
     * @param {string} key 
     */
    async retrieve(tenantId, key) {
        const tenantSecrets = this.cache.get(tenantId);
        if (!tenantSecrets) return null;
        return tenantSecrets[key];
    }

    /**
     * Retrieves all secrets for a tenant (internal use only).
     */
    async retrieveAll(tenantId) {
        return this.cache.get(tenantId) || {};
    }
}

module.exports = new SecretVault();
