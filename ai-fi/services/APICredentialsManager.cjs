/**
 * APICredentialsManager.cjs
 * 
 * Manages API credentials for external integrations.
 * Validates credentials and provides status checks.
 */

const fs = require('fs').promises;
const path = require('path');

const ENV_PATH = path.join(__dirname, '../../.env');

class APICredentialsManager {
    constructor() {
        this.name = 'APICredentialsManager';

        // Required credentials by provider
        this.requiredCredentials = {
            metrc: {
                provider: 'Metrc (California BCC)',
                envVars: ['METRC_VENDOR_API_KEY', 'METRC_USER_API_KEY', 'METRC_LICENSE_NUMBER'],
                description: 'California seed-to-sale compliance tracking',
                signupUrl: 'https://www.metrc.com/partner/',
                required: true
            },
            pos: {
                provider: 'Flowhub / Green Bits',
                envVars: ['POS_API_KEY', 'POS_LOCATION_ID', 'POS_PROVIDER'],
                description: 'Point-of-sale and inventory',
                signupUrl: 'https://flowhub.com/integrations',
                required: true
            },
            finance: {
                provider: 'QuickBooks',
                envVars: ['FINANCE_API_KEY', 'FINANCE_COMPANY_ID', 'FINANCE_PROVIDER'],
                description: 'Accounting and financial reporting',
                signupUrl: 'https://developer.intuit.com/',
                required: false
            },
            marketIntel: {
                provider: 'Headset Analytics',
                envVars: ['MARKET_INTEL_API_KEY', 'MARKET_INTEL_REGION', 'MARKET_INTEL_PROVIDER'],
                description: 'Market intelligence and competitor analysis',
                signupUrl: 'https://headset.io/api',
                required: false
            }
        };
    }

    /**
     * Check status of all API credentials
     */
    getCredentialStatus() {
        const status = {};

        for (const [key, config] of Object.entries(this.requiredCredentials)) {
            const missing = [];
            const configured = [];

            for (const envVar of config.envVars) {
                if (process.env[envVar]) {
                    configured.push(envVar);
                } else {
                    missing.push(envVar);
                }
            }

            status[key] = {
                provider: config.provider,
                description: config.description,
                required: config.required,
                configured: missing.length === 0,
                missing,
                signupUrl: config.signupUrl,
                mode: missing.length === 0 ? 'live' : 'mock'
            };
        }

        return status;
    }

    /**
     * Get missing credentials summary
     */
    getMissingCredentials() {
        const status = this.getCredentialStatus();
        const missing = [];

        for (const [key, info] of Object.entries(status)) {
            if (!info.configured) {
                missing.push({
                    integration: key,
                    provider: info.provider,
                    missing: info.missing,
                    signupUrl: info.signupUrl,
                    required: info.required
                });
            }
        }

        return missing;
    }

    /**
     * Generate .env template for missing credentials
     */
    generateEnvTemplate() {
        const missing = this.getMissingCredentials();

        if (missing.length === 0) {
            return '# All API credentials are configured!';
        }

        let template = '# AI-Fi API Credentials\n# Add these to your .env file\n\n';

        for (const cred of missing) {
            template += `# ${cred.provider}\n`;
            template += `# Signup: ${cred.signupUrl}\n`;
            for (const envVar of cred.missing) {
                template += `${envVar}=your_${envVar.toLowerCase()}_here\n`;
            }
            template += '\n';
        }

        return template;
    }

    /**
     * Append credentials to .env file
     */
    async appendToEnvFile(credentials) {
        let currentEnv = '';

        try {
            currentEnv = await fs.readFile(ENV_PATH, 'utf-8');
        } catch (e) {
            // File doesn't exist
        }

        let additions = '\n# AI-Fi Integration Credentials\n';

        for (const [key, value] of Object.entries(credentials)) {
            if (!currentEnv.includes(key)) {
                additions += `${key}=${value}\n`;
            }
        }

        if (additions.split('\n').length > 2) {
            await fs.appendFile(ENV_PATH, additions, 'utf-8');
            console.log(`✅ [APICredentialsManager] Added credentials to .env`);
            return { success: true, added: Object.keys(credentials) };
        }

        return { success: true, added: [], message: 'All credentials already exist' };
    }

    /**
     * Validate a specific integration's credentials
     */
    async validateCredentials(integration) {
        const status = this.getCredentialStatus()[integration];

        if (!status) {
            return { valid: false, error: 'Unknown integration' };
        }

        if (!status.configured) {
            return {
                valid: false,
                error: `Missing: ${status.missing.join(', ')}`,
                signupUrl: status.signupUrl
            };
        }

        // TODO: Actually test the credentials by making a test API call
        return {
            valid: true,
            provider: status.provider,
            mode: 'live'
        };
    }

    /**
     * Get overall readiness status
     */
    getReadinessStatus() {
        const status = this.getCredentialStatus();
        const required = Object.entries(status).filter(([k, v]) => v.required);
        const configuredRequired = required.filter(([k, v]) => v.configured);

        return {
            overallReady: configuredRequired.length === required.length,
            requiredConfigured: configuredRequired.length,
            requiredTotal: required.length,
            allIntegrations: status,
            readinessPercent: Math.round((configuredRequired.length / required.length) * 100)
        };
    }
}

// Singleton
let instance = null;
function getAPICredentialsManager() {
    if (!instance) {
        instance = new APICredentialsManager();
    }
    return instance;
}

module.exports = { APICredentialsManager, getAPICredentialsManager };
