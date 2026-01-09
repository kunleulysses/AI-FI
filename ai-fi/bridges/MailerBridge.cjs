/**
 * MailerBridge.cjs
 * 
 * Handles autonomous outbound communication.
 * DEFAULT: SIMULATION MODE (Safe for dev)
 */

class MailerBridge {
    constructor() {
        this.name = 'MailerBridge';
        this.simulationMode = true; // Safety first
        this.sentLog = [];
    }

    /**
     * Set simulation mode
     */
    setSimulationMode(enabled) {
        this.simulationMode = enabled;
        console.log(`[MailerBridge] Simulation Mode: ${enabled ? 'ON' : 'OFF'}`);
    }

    /**
     * Send a campaign email based on a template
     * @param {Object} campaignData - { company, template, recipient, etc }
     */
    async sendCampaign(campaignData) {
        console.log(`[MailerBridge] 📧 Preparing campaign: ${campaignData.template} for ${campaignData.company}`);

        const content = this._generateContent(campaignData);

        if (this.simulationMode) {
            await this._simulateSend(campaignData.recipient || 'ceo@target.com', content);
        } else {
            await this._realSend(campaignData.recipient, content);
        }

        return {
            status: 'sent',
            mode: this.simulationMode ? 'simulation' : 'live',
            timestamp: new Date().toISOString(),
            contentPreview: content.subject
        };
    }

    /**
     * internal: Generate email content
     */
    _generateContent(data) {
        const templates = {
            'rescue_mission_v1': {
                subject: `Critical Issue Detected on ${data.company}`,
                body: `Hello,\n\nOur autonomous system detected a critical visible error on your site. We can fix this immediately.\n\n- AI-Fi`
            },
            'modernization_pitch_v1': {
                subject: `Modernizing ${data.company}`,
                body: `Hello,\n\nWe noticed you are running legacy tech. AI-Fi can upgrade you to a self-healing autonomous stack.\n\n- AI-Fi`
            },
            'performance_guarantee_v1': {
                subject: `Guaranteed Performance Boost for ${data.company}`,
                body: `Hello,\n\nYour site scored below 50% health. We guarantee >90% or you don't pay.\n\n- AI-Fi`
            },
            'platform_migration_v1': {
                subject: `Moving ${data.company} Beyond Limits`,
                body: `Hello,\n\nStandard platforms limit growth. AI-Fi is an Autonomous Business OS that grows with you.\n\n- AI-Fi`
            }
        };

        return templates[data.template] || { subject: 'Opportunity', body: '...' };
    }

    async _simulateSend(to, content) {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log(`\n----------------------------------------`);
                console.log(`[MailerBridge] [SIMULATION] Sending to ${to}`);
                console.log(`Subject: ${content.subject}`);
                console.log(`Body: ${content.body}`);
                console.log(`----------------------------------------\n`);
                this.sentLog.push({ to, ...content, time: new Date() });
                resolve();
            }, 500); // Simulate network delay
        });
    }

    async _realSend(to, content) {
        throw new Error("Live sending not yet configured / authorized");
    }
}

module.exports = new MailerBridge();
