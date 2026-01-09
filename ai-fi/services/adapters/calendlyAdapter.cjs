/**
 * Calendly Adapter
 * Handles interactions with Calendly API v2 using Personal Access Token.
 */

const axios = require('axios');

class CalendlyAdapter {
    constructor(accessToken) {
        this.accessToken = accessToken || process.env.CALENDLY_ACCESS_TOKEN;
        this.baseUrl = 'https://api.calendly.com';
        this.userUri = null;
    }

    /**
     * Get headers for API requests
     */
    getHeaders() {
        if (!this.accessToken) {
            throw new Error('Missing Calendly Access Token');
        }
        return {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json'
        };
    }

    /**
     * Get current user info
     */
    async getCurrentUser() {
        try {
            const response = await axios.get(
                `${this.baseUrl}/users/me`,
                { headers: this.getHeaders() }
            );
            this.userUri = response.data.resource.uri;
            return response.data.resource;
        } catch (error) {
            console.error('[CalendlyAdapter] Get user failed:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * List available event types for the user
     */
    async listEventTypes() {
        try {
            if (!this.userUri) {
                await this.getCurrentUser();
            }

            const response = await axios.get(
                `${this.baseUrl}/event_types?user=${this.userUri}`,
                { headers: this.getHeaders() }
            );

            return response.data.collection;
        } catch (error) {
            console.error('[CalendlyAdapter] List events failed:', error.response?.data || error.message);
            return [];
        }
    }

    /**
     * Find specific event type URL by slug and return personalized link
     */
    async getSchedulingLink({ slug = '30min', name, email }) {
        try {
            const events = await this.listEventTypes();
            const event = events.find(e => e.slug === slug) || events[0];

            if (!event) return null;

            const params = new URLSearchParams();
            if (name) params.append('name', name);
            if (email) params.append('email', email);

            const paramStr = params.toString();
            return paramStr ? `${event.scheduling_url}?${paramStr}` : event.scheduling_url;
        } catch (e) {
            console.warn('[CalendlyAdapter] Failed to get scheduling link:', e.message);
            return null;
        }
    }

    isConfigured() {
        return !!this.accessToken;
    }

    async health() {
        try {
            if (!this.accessToken) return { status: 'not_configured', message: 'Missing token' };
            const user = await this.getCurrentUser();
            return { status: 'ok', user: user.name, email: user.email };
        } catch (e) {
            return { status: 'error', message: e.message };
        }
    }
}

module.exports = CalendlyAdapter;
