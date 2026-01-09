/**
 * PermissionEngine.cjs
 * 
 * The logic layer that translates "Opportunity Triggers" into "Tactical Permission Cards".
 * These cards are rendered in the "Projection" column of the Command Deck.
 */

class PermissionEngine {
    constructor() {
        this.name = 'PermissionEngine';
    }

    /**
     * Generate permission cards based on analysis data
     * @param {Object} digitalPulse - The full scan report from DigitalPulseScanner
     */
    generateCards(digitalPulse) {
        const cards = [];
        const triggers = digitalPulse.rawAnalysis?.opportunityTriggers || [];
        const healthScore = digitalPulse.external?.websiteHealthScore || 0;
        const companyName = digitalPulse.url ? new URL(digitalPulse.url).hostname : 'Unknown';

        // 1. Critical Error => Immediate "Fix It" Campaign
        if (triggers.includes('visible_errors') || triggers.includes('broken_checkout')) {
            cards.push({
                id: `perm_fix_${Date.now()}`,
                type: 'revenue_critical',
                title: 'Critical Failure Detected',
                description: `Analysis detected visible errors on ${companyName}. This is a prime "Rescue Mission" opportunity.`,
                impact: 'High (Immediate Trust)',
                data: {
                    company: companyName,
                    issue: 'Visible Server Errors',
                    template: 'rescue_mission_v1'
                },
                actions: [
                    {
                        label: 'Authorize "Rescue" Email',
                        id: 'action_send_rescue',
                        handler: 'MailerBridge.sendCampaign'
                    }
                ]
            });
        }

        // 2. Legacy Tech => "Modernize" Campaign
        if (triggers.includes('legacy_jquery') || triggers.includes('uses_php') || triggers.includes('outdated_copyright')) {
            cards.push({
                id: `perm_modern_${Date.now()}`,
                type: 'revenue_growth',
                title: 'Legacy Tech Detected',
                description: `Target is running outdated stack (jQuery/PHP). Perfect candidate for AI-Fi Modernization pitch.`,
                impact: 'Medium ($15k+)',
                data: {
                    company: companyName,
                    issue: 'Legacy Infrastructure',
                    template: 'modernization_pitch_v1'
                },
                actions: [
                    {
                        label: 'Pitch Modernization',
                        id: 'action_send_modernize',
                        handler: 'MailerBridge.sendCampaign'
                    }
                ]
            });
        }

        // 3. Low Health Score => "Optimization" Campaign
        if (healthScore < 50 && healthScore > 0) {
            cards.push({
                id: `perm_opt_${Date.now()}`,
                type: 'revenue_growth',
                title: 'Low Performance Score',
                description: `Digital Pulse is only ${healthScore}%. We can guarantee >90%.`,
                impact: 'Medium (Retainer)',
                data: {
                    company: companyName,
                    issue: 'Poor Performance',
                    template: 'performance_guarantee_v1'
                },
                actions: [
                    {
                        label: 'Send Performance Audit',
                        id: 'action_send_audit',
                        handler: 'MailerBridge.sendCampaign'
                    }
                ]
            });
        }

        // 4. Competitor Platform => "Switch" Campaign
        if (triggers.includes('uses_wordpress') || triggers.includes('uses_wix') || triggers.includes('uses_shopify')) {
            const platform = triggers.find(t => t.startsWith('uses_')).split('_')[1];
            cards.push({
                id: `perm_switch_${Date.now()}`,
                type: 'revenue_strategic',
                title: `Switch from ${platform}`,
                description: `${platform} is limiting their AI potential. Pitch AI-Fi Autonomous OS.`,
                impact: 'High (LTV)',
                data: {
                    company: companyName,
                    issue: `Locked in ${platform}`,
                    template: 'platform_migration_v1'
                },
                actions: [
                    {
                        label: 'Propose Migration',
                        id: 'action_send_migration',
                        handler: 'MailerBridge.sendCampaign'
                    }
                ]
            });
        }

        return cards;
    }
}

module.exports = new PermissionEngine();
