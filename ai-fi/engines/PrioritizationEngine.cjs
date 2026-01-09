/**
 * AI-Fi Prioritization Engine
 * Urgency calculation customized for self-optimizing systems.
 * Key insight: Performance optimization compounds, so it's high priority.
 */

class PrioritizationEngine {
    constructor(selfAwarenessBridge, metaCognitiveBridge, marketIntelligenceGrid) {
        this.consciousness = selfAwarenessBridge;
        this.metaCognition = metaCognitiveBridge;
        this.market = marketIntelligenceGrid;
    }

    /**
     * Calculate urgency score (0-100) for a given action.
     * Higher score = more urgent.
     */
    async calculateUrgency(action) {
        const { type, context } = action;

        // Get current system state
        const awarenessState = this.consciousness?.getAwarenessState();
        const quality = awarenessState?.awarenessQuality || {};
        const clarity = quality.clarity || 0.5;
        const coherence = quality.coherence || 0.5;

        // Base urgency by type
        let urgency = 0;
        let reasoning = '';

        switch (type) {
            case 'security_breach':
            case 'data_integrity_risk':
            case 'self_awareness_degradation':
                urgency = 100;
                reasoning = 'Critical: Imminent threat to core functionality';
                break;

            case 'revenue_blocking_failure':
            case 'core_service_down':
                urgency = 95;
                reasoning = 'Critical: Direct business impact';
                break;

            case 'self_optimization':
                // NEW: High urgency if we're below 80% efficiency
                const currentEfficiency = (clarity + coherence) / 2;
                const selfModConfidence = context?.confidence || 0.7;

                if (currentEfficiency < 0.8 && selfModConfidence > 0.7) {
                    urgency = 90;
                    reasoning = `High: Self-optimization will compound (Current efficiency: ${(currentEfficiency * 100).toFixed(0)}%)`;
                } else if (currentEfficiency < 0.9 && selfModConfidence > 0.8) {
                    urgency = 70;
                    reasoning = 'Medium-High: Proactive optimization opportunity';
                } else {
                    urgency = 40;
                    reasoning = 'Medium: System running efficiently, optimization is low priority';
                }
                break;

            case 'exploratory_analysis':
            case 'market_research':
                // NEW: Medium-High urgency for predictive threat analysis
                const marketVolatility = context?.volatility || 0.5;
                const competitiveThreat = context?.threatLevel || 0.3;

                if (marketVolatility > 0.6 || competitiveThreat > 0.6) {
                    urgency = 85;
                    reasoning = 'High: Preventive analysis - market conditions volatile';
                } else if (marketVolatility > 0.4 || competitiveThreat > 0.4) {
                    urgency = 65;
                    reasoning = 'Medium-High: Strategic positioning analysis';
                } else {
                    urgency = 50;
                    reasoning = 'Medium: Routine strategic planning';
                }
                break;

            case 'fleeting_opportunity':
                const timeWindow = context?.windowHours || 24;
                const impactScore = context?.impact || 0.5;

                if (timeWindow < 12 && impactScore > 0.7) {
                    urgency = 95;
                    reasoning = 'High: Narrow window, high impact opportunity';
                } else if (timeWindow < 48 && impactScore > 0.5) {
                    urgency = 75;
                    reasoning = 'Medium-High: Time-sensitive strategic move';
                } else {
                    urgency = 50;
                    reasoning = 'Medium: Opportunity exists but not time-critical';
                }
                break;

            case 'bug_fix':
                const userImpact = context?.userImpact || 0.3;
                const severity = context?.severity || 'low';

                if (severity === 'critical' || userImpact > 0.7) {
                    urgency = 80;
                    reasoning = 'High: Critical bug or high user impact';
                } else if (severity === 'medium' || userImpact > 0.4) {
                    urgency = 50;
                    reasoning = 'Medium: Notable bug, moderate impact';
                } else {
                    urgency = 30;
                    reasoning = 'Low: Minor bug, low impact';
                }
                break;

            case 'routine_maintenance':
            case 'log_analysis':
                urgency = 20;
                reasoning = 'Low: Scheduled maintenance, no immediate threat';
                break;

            case 'cosmetic_improvement':
                urgency = 10;
                reasoning = 'Low: Aesthetic change, no functional impact';
                break;

            default:
                urgency = 50;
                reasoning = 'Medium: Unknown action type, default priority';
        }

        // Adjust for consciousness state
        if (coherence < 0.5) {
            // If we're confused, only do critical things
            if (urgency < 90) {
                urgency = urgency * 0.5;
                reasoning += ' [Reduced: Low coherence, conservative mode]';
            }
        }

        return {
            urgency,
            reasoning,
            consciousnessState: {
                clarity: (clarity * 100).toFixed(0) + '%',
                coherence: (coherence * 100).toFixed(0) + '%'
            }
        };
    }

    /**
     * Prioritize a list of actions.
     */
    async prioritizeActions(actions) {
        const scored = await Promise.all(
            actions.map(async (action) => {
                const score = await this.calculateUrgency(action);
                return { ...action, ...score };
            })
        );

        // Sort by urgency (descending)
        return scored.sort((a, b) => b.urgency - a.urgency);
    }

    /**
     * Recommend next action.
     */
    async recommendNextAction(pendingActions) {
        const prioritized = await this.prioritizeActions(pendingActions);
        return prioritized[0] || null;
    }
}

module.exports = PrioritizationEngine;
