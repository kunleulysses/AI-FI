/**
 * Spiral Onboarding Tracker
 * Tracks client journeys as episodic memories in Spiral Memory.
 * 
 * Internal: Uses Spiral Memory / Episodes terminology
 * External: Presents as "Client Journey Analytics" or "Account History"
 */

const path = require('path');
const eventBus = require('../../server/consciousness/ConsciousnessEventBus.cjs');
const { v4: uuidv4 } = require('uuid');

let SpiralMemoryArchitecture;
try {
    SpiralMemoryArchitecture = require('../../server/consciousness/core/SpiralMemoryArchitecture.cjs');
} catch (e) {
    console.warn('[SpiralOnboardingTracker] SpiralMemoryArchitecture not found');
}

class SpiralOnboardingTracker {
    constructor() {
        this.name = 'SpiralOnboardingTracker';
        this.spiralMemory = null;
        this.clientIndex = new Map(); // clientId -> [episodeIds]
        this.initialized = false;
    }

    async initialize() {
        if (this.initialized) return;

        if (SpiralMemoryArchitecture) {
            try {
                this.spiralMemory = new SpiralMemoryArchitecture();
                await this.spiralMemory.initialize();
                console.log('🌀 [SpiralOnboardingTracker] Connected to Spiral Memory');
            } catch (e) {
                console.warn('[SpiralOnboardingTracker] Spiral Memory init failed:', e.message);
                this.spiralMemory = null;
            }
        }

        this._setupEventListeners();
        this.initialized = true;
    }

    _setupEventListeners() {
        // Listen for client lifecycle events
        eventBus.on('client:signup', (data) => this.trackEvent('signup', data));
        eventBus.on('client:meeting_scheduled', (data) => this.trackEvent('meeting_scheduled', data));
        eventBus.on('client:meeting_completed', (data) => this.trackEvent('meeting_completed', data));
        eventBus.on('client:onboarding_started', (data) => this.trackEvent('onboarding_started', data));
        eventBus.on('client:milestone', (data) => this.trackEvent('milestone', data));
        eventBus.on('client:support_request', (data) => this.trackEvent('support_request', data));
        eventBus.on('client:upgrade', (data) => this.trackEvent('upgrade', data));
        eventBus.on('client:churn_risk', (data) => this.trackEvent('churn_risk', data));

        console.log('📡 [SpiralOnboardingTracker] Listening for client events');
    }

    /**
     * Track a client event as an episode in Spiral Memory
     * @param {string} eventType - Type of event (signup, meeting, milestone, etc.)
     * @param {Object} data - { clientId, clientName, metadata, ... }
     */
    async trackEvent(eventType, data) {
        const { clientId, clientName, metadata = {} } = data;

        if (!clientId) {
            console.warn('[SpiralOnboardingTracker] Missing clientId, skipping');
            return null;
        }

        const episode = {
            id: uuidv4(),
            clientId,
            clientName: clientName || 'Unknown',
            eventType,
            timestamp: new Date().toISOString(),
            metadata,

            // Internal Spiral Memory fields
            spiralDepth: this._calculateSpiralDepth(clientId),
            resonanceScore: this._calculateResonance(eventType, metadata),

            // External-friendly version
            external: {
                eventLabel: this._getEventLabel(eventType),
                description: this._generateEventDescription(eventType, clientName, metadata)
            }
        };

        // Store in Spiral Memory
        if (this.spiralMemory) {
            try {
                await this.spiralMemory.storeMemory({
                    content: JSON.stringify(episode),
                    type: 'client_episode',
                    category: 'onboarding',
                    importance: this._calculateImportance(eventType),
                    tags: ['client', clientId, eventType]
                });
            } catch (e) {
                console.warn('[SpiralOnboardingTracker] Failed to store in Spiral Memory:', e.message);
            }
        }

        // Update local index
        if (!this.clientIndex.has(clientId)) {
            this.clientIndex.set(clientId, []);
        }
        this.clientIndex.get(clientId).push(episode);

        console.log(`🌀 [SpiralOnboardingTracker] Tracked: ${eventType} for ${clientName || clientId}`);

        // Emit for other systems
        eventBus.emit('onboarding:episode:tracked', episode);

        return episode;
    }

    /**
     * Get full journey for a client
     * @param {string} clientId 
     */
    async getClientJourney(clientId) {
        // Try Spiral Memory first
        if (this.spiralMemory) {
            try {
                const memories = await this.spiralMemory.queryMemories({
                    tags: ['client', clientId],
                    limit: 100
                });
                if (memories && memories.length > 0) {
                    return memories.map(m => {
                        try { return JSON.parse(m.content); }
                        catch { return m; }
                    });
                }
            } catch (e) {
                console.warn('[SpiralOnboardingTracker] Query failed:', e.message);
            }
        }

        // Fall back to local index
        return this.clientIndex.get(clientId) || [];
    }

    /**
     * Get onboarding health for a client
     */
    async getOnboardingHealth(clientId) {
        const journey = await this.getClientJourney(clientId);

        if (journey.length === 0) {
            return { health: 0, status: 'not_started', episodes: 0 };
        }

        // Calculate health based on journey
        const positiveEvents = ['signup', 'meeting_completed', 'milestone', 'upgrade'];
        const negativeEvents = ['churn_risk', 'support_request'];

        let score = 50; // Start at neutral
        for (const episode of journey) {
            const type = episode.eventType || episode.type;
            if (positiveEvents.includes(type)) score += 10;
            if (negativeEvents.includes(type)) score -= 15;
        }

        score = Math.max(0, Math.min(100, score));

        const status = score >= 80 ? 'thriving' :
            score >= 60 ? 'healthy' :
                score >= 40 ? 'at_risk' : 'critical';

        return {
            health: score,
            status,
            episodes: journey.length,
            lastEvent: journey[journey.length - 1]?.eventType,
            lastEventDate: journey[journey.length - 1]?.timestamp
        };
    }

    _calculateSpiralDepth(clientId) {
        const episodes = this.clientIndex.get(clientId) || [];
        // Spiral depth increases with each interaction (phi ratio)
        return Math.floor(episodes.length * 1.618);
    }

    _calculateResonance(eventType, metadata) {
        const weights = {
            signup: 0.8,
            meeting_completed: 0.9,
            milestone: 1.0,
            upgrade: 1.0,
            meeting_scheduled: 0.7,
            onboarding_started: 0.75,
            support_request: 0.5,
            churn_risk: 0.3
        };
        return weights[eventType] || 0.5;
    }

    _calculateImportance(eventType) {
        const importance = {
            signup: 0.9,
            upgrade: 1.0,
            milestone: 0.85,
            churn_risk: 0.95,
            meeting_completed: 0.7,
            meeting_scheduled: 0.5,
            support_request: 0.6,
            onboarding_started: 0.65
        };
        return importance[eventType] || 0.5;
    }

    _getEventLabel(eventType) {
        const labels = {
            signup: 'Account Created',
            meeting_scheduled: 'Meeting Scheduled',
            meeting_completed: 'Meeting Completed',
            onboarding_started: 'Onboarding Started',
            milestone: 'Milestone Achieved',
            support_request: 'Support Request',
            upgrade: 'Account Upgraded',
            churn_risk: 'Engagement Alert'
        };
        return labels[eventType] || eventType;
    }

    _generateEventDescription(eventType, clientName, metadata) {
        const name = clientName || 'Client';
        switch (eventType) {
            case 'signup':
                return `${name} created their account and began their journey.`;
            case 'meeting_completed':
                return `${name} completed ${metadata.meetingType || 'a strategy'} meeting.`;
            case 'milestone':
                return `${name} achieved: ${metadata.milestoneName || 'a key milestone'}.`;
            case 'upgrade':
                return `${name} upgraded to ${metadata.plan || 'a premium plan'}.`;
            case 'churn_risk':
                return `${name} showing signs of reduced engagement.`;
            default:
                return `${name}: ${eventType}`;
        }
    }
}

// Singleton
const tracker = new SpiralOnboardingTracker();

// Auto-initialize
tracker.initialize().catch(console.error);

module.exports = tracker;
module.exports.SpiralOnboardingTracker = SpiralOnboardingTracker;
