/**
 * Zoom Adapter
 * Handles Zoom Meeting creation via Server-to-Server OAuth.
 */

const axios = require('axios');

class ZoomAdapter {
    constructor(accountId, clientId, clientSecret) {
        this.accountId = accountId;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.accessToken = null;
        this.tokenExpiresAt = 0;
        this.baseUrl = 'https://api.zoom.us/v2';
    }

    /**
     * Get validated OAuth access token (cached if valid)
     */
    async getAccessToken() {
        if (this.accessToken && Date.now() < this.tokenExpiresAt) {
            return this.accessToken;
        }

        if (!this.accountId || !this.clientId || !this.clientSecret) {
            throw new Error('Missing Zoom credentials (ACCOUNT_ID, CLIENT_ID, CLIENT_SECRET)');
        }

        try {
            const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
            const response = await axios.post(
                `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${this.accountId}`,
                null,
                {
                    headers: {
                        'Authorization': `Basic ${auth}`
                    }
                }
            );

            this.accessToken = response.data.access_token;
            // Set expiry 5 minutes before actual expiry to be safe
            this.tokenExpiresAt = Date.now() + (response.data.expires_in * 1000) - 300000;
            
            return this.accessToken;
        } catch (error) {
            console.error('[ZoomAdapter] Token generation failed:', error.response?.data || error.message);
            throw new Error('Failed to authenticate with Zoom');
        }
    }

    /**
     * Create a scheduled meeting
     * @param {Object} options Meeting details
     */
    async createMeeting({ topic, startTime, duration = 30, agenda = '', timeZone = 'UTC' }) {
        try {
            const token = await this.getAccessToken();
            
            const response = await axios.post(
                `${this.baseUrl}/users/me/meetings`,
                {
                    topic,
                    type: 2, // Scheduled meeting
                    start_time: startTime, // ISO 8601
                    duration,
                    timezone: timeZone,
                    agenda,
                    settings: {
                        host_video: true,
                        participant_video: true,
                        join_before_host: true,
                        mute_upon_entry: false,
                        waiting_room: false
                    }
                },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            return {
                success: true,
                id: response.data.id,
                joinUrl: response.data.join_url,
                startUrl: response.data.start_url,
                password: response.data.password,
                topic: response.data.topic,
                startTime: response.data.start_time
            };

        } catch (error) {
            console.error('[ZoomAdapter] Create meeting failed:', error.response?.data || error.message);
            // Return null instead of throwing to allow graceful degradation
            return null;
        }
    }

    async health() {
        try {
            if (!this.accountId || !this.clientId || !this.clientSecret) {
                return { status: 'error', message: 'Missing credentials' };
            }
            await this.getAccessToken();
            return { status: 'ok', authenticated: true };
        } catch (e) {
            return { status: 'error', message: e.message };
        }
    }
}

module.exports = ZoomAdapter;
