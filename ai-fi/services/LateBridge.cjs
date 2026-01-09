const axios = require('axios');
const FormData = require('form-data');

/**
 * LateBridge.cjs
 * 
 * Generalized bridge for Late API (getlate.dev).
 * Handles:
 * - Multi-platform account discovery
 * - Media Uploads
 * - Broadcast publishing to all connected accounts
 */
class LateBridge {
    constructor() {
        this.apiKey = process.env.LATE_API_KEY || 'sk_14adfc50491fcfb28fb9679d227fb7e04d2fefb4ab22c7b3489f51af97ad41e8';
        this.baseUrl = 'https://getlate.dev/api/v1';
        this.accounts = null;
    }

    /**
     * Get accounts filtered by profileId
     */
    async getAccounts(profileId = null) {
        console.log(`🔍 [LateBridge] Fetching accounts${profileId ? ' for profile ' + profileId : ''}...`);
        try {
            const url = profileId
                ? `${this.baseUrl}/accounts?profileId=${profileId}`
                : `${this.baseUrl}/accounts`;

            const response = await axios.get(url, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` },
                timeout: 10000
            });

            const accounts = response.data.accounts || [];
            console.log(`   ✅ Found ${accounts.length} accounts: ${accounts.map(a => a.platform).join(', ')}`);

            return accounts;
        } catch (error) {
            console.error('❌ [LateBridge] Failed to fetch accounts:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Upload media and return full file object
     */
    async uploadMedia(buffer, filename) {
        console.log(`[LateBridge] Uploading media: ${filename} (${buffer.length} bytes)...`);
        try {
            const form = new FormData();
            form.append('files', buffer, filename);

            const response = await axios.post(`${this.baseUrl}/media`, form, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    ...form.getHeaders()
                },
                timeout: 30000 // Media upload needs more time
            });

            if (response.data?.files && response.data.files[0]) {
                console.log(`   ✅ Upload Success! URL: ${response.data.files[0].url}`);
                return response.data.files[0];
            }

            throw new Error('No media file object returned');
        } catch (error) {
            console.error('❌ [LateBridge] Media upload failed:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Publish a post to accounts in a SPECIFIC profile
     */
    /**
     * Publish a post to accounts in a SPECIFIC profile
     * @param {string} profileId
     * @param {Buffer|string} mediaData - Buffer or URL of the media
     * @param {string} caption
     * @param {string} type - IMAGE or VIDEO
     * @param {Object} platformOptions - Optional per-platform options (e.g. { reddit: { subreddit: 'finance' } })
     * @param {Array<string>} targetPlatforms - Optional list of platforms to target (e.g. ['reddit'])
     */
    async broadcastToProfile(profileId, mediaData, caption, type = 'IMAGE', platformOptions = {}, targetPlatforms = null) {
        try {
            const accounts = await this.getAccounts(profileId);
            if (accounts.length === 0) throw new Error(`No accounts found for profile ${profileId}`);

            let mediaObject = null;
            if (type !== 'TEXT') {
                if (Buffer.isBuffer(mediaData)) {
                    const filename = type === 'VIDEO' ? 'creation.mp4' : 'creation.png';
                    mediaObject = await this.uploadMedia(mediaData, filename);
                } else if (typeof mediaData === 'string' && mediaData.startsWith('http')) {
                    console.log(`[LateBridge] Using external media URL: ${mediaData}`);
                    mediaObject = {
                        url: mediaData,
                        type: type.toLowerCase()
                    };
                } else {
                    throw new Error('mediaData must be a Buffer or high-level URL');
                }
            } else {
                console.log(`[LateBridge] Broadcast type is TEXT. Skipping media upload.`);
            }

            console.log(`🚀 [LateBridge] Broadcasting Post to Profile ${profileId} (${accounts.length} platforms)...`);

            let targetAccounts = accounts;
            if (targetPlatforms && targetPlatforms.length > 0) {
                targetAccounts = accounts.filter(acc => targetPlatforms.includes(acc.platform));
                console.log(`   🎯 Filtered to platforms: ${targetPlatforms.join(', ')} (${targetAccounts.length} accounts)`);
            }

            if (targetAccounts.length === 0) {
                console.warn(`   ⚠️ No accounts match target platforms: ${targetPlatforms?.join(', ')}`);
                return { success: false, error: 'No matching accounts found' };
            }

            const platformsPayload = targetAccounts.map(acc => {
                const p = {
                    platform: acc.platform,
                    accountId: acc._id
                };

                // Add platform-specific options if present
                if (platformOptions[acc.platform]) {
                    p[`${acc.platform}Options`] = platformOptions[acc.platform];
                }

                return p;
            });

            const payload = {
                content: caption,
                platforms: platformsPayload,
                status: 'published'
            };

            if (mediaObject) {
                payload.mediaItems = [mediaObject];
            }

            const response = await axios.post(`${this.baseUrl}/posts`, payload, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                },
                timeout: 120000 // Increased for carousel processing
            });

            console.log('   🔍 [LateBridge DEBUG] Full Publish Response:', JSON.stringify(response.data, null, 2));

            console.log(`   ✅ Broadcast Successful! ID: ${response.data._id || response.data.id}`);
            return { success: true, postId: response.data._id || response.data.id, platforms: accounts.map(a => a.platform) };

        } catch (error) {
            console.error('❌ [LateBridge] Profile broadcasting failed:', error.response?.data || error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * Publish a post to ALL connected platforms
     */
    async broadcast(mediaBuffer, caption, type = 'IMAGE') {
        return await this.broadcastToProfile(null, mediaBuffer, caption, type);
    }

    // Compatibility wrappers
    async publishPhoto(imageBase64, caption) {
        const buffer = Buffer.from(imageBase64, 'base64');
        return await this.broadcast(buffer, caption, 'IMAGE');
    }

    async publishReel(videoUriOrBase64, caption) {
        let buffer;
        if (typeof videoUriOrBase64 === 'string' && (videoUriOrBase64.startsWith('gs://') || videoUriOrBase64.startsWith('http'))) {
            throw new Error("Late API requires file upload. Handle downloads separately.");
        } else if (typeof videoUriOrBase64 === 'string') {
            buffer = Buffer.from(videoUriOrBase64, 'base64');
        } else {
            buffer = videoUriOrBase64;
        }
        return await this.broadcast(buffer, caption, 'VIDEO');
    }
    async registerWebhook(targetUrl) {
        console.log(`📡 [LateBridge] Registering webhook: ${targetUrl}...`);
        try {
            // Switched to POST for creation
            const response = await axios.post(`${this.baseUrl}/webhooks`, {
                url: targetUrl,
                enabled: true,
                events: ['comment.created', 'message.created'] // Explicitly subscribe if supported, otherwise just url
            }, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` },
                timeout: 10000
            });

            console.log('   ✅ Webhook updated successfully.');
            return response.data;
        } catch (error) {
            console.error('❌ [LateBridge] Webhook registration failed:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Update account bio/description
     * @param {string} accountId 
     * @param {string} bio 
     */
    async updateBio(accountId, bio, displayName = null) {
        console.log(`📡 [LateBridge] Updating Bio for account ${accountId}...`);
        try {
            const payload = { biography: bio };
            if (displayName) payload.displayName = displayName;

            // Switched to PUT as fallback for 405 errors on PATCH
            const response = await axios.put(`${this.baseUrl}/accounts/${accountId}`, payload, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` },
                timeout: 10000
            });

            console.log('   ✅ Bio updated successfully.');
            return { success: true, data: response.data };
        } catch (error) {
            console.error('❌ [LateBridge] Bio update failed:', error.response?.data || error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * Fetch Post Analytics/Details from Late API
     * USAGE: To close the feedback loop.
     */
    async getPostDetails(postId) {
        // console.log(`🔍 [LateBridge] Fetching analytics for post ${postId}...`); // Verbose
        try {
            const response = await axios.get(`${this.baseUrl}/posts/${postId}`, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` },
                timeout: 5000
            });

            const data = response.data;
            // Normalize analytics structure if possible
            const analytics = {
                likes: data.stats?.likes || data.start_count || 0,
                comments: data.stats?.comments || data.comments_count || 0,
                impressions: data.stats?.impressions || data.view_count || 0,
                shares: data.stats?.shares || 0,
                saves: data.stats?.saves || 0,
                raw: data
            };

            return { success: true, analytics };
        } catch (error) {
            // Quiet fail for analytics to avoid log spam on new posts
            // console.warn(`   ⚠️ [LateBridge] Analytics fetch failed for ${postId}:`, error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * Reply to a comment.
     * @param {string} commentId 
     * @param {string} text 
     */
    async replyToComment(commentId, text) {
        console.log(`💬 [LateBridge] Replying to comment ${commentId}...`);
        try {
            const response = await axios.post(`${this.baseUrl}/comments/${commentId}/reply`, {
                content: text
            }, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` },
                timeout: 10000
            });
            console.log('   ✅ Reply sent.');
            return { success: true, data: response.data };
        } catch (error) {
            console.error('❌ [LateBridge] Reply failed:', error.response?.data || error.message);
            return { success: false, error: error.message };
        }
    }
    /**
     * Fetch recent interactions (comments/mentions) for a profile.
     */
    async fetchRecentInteractions(profileId) {
        console.log(`🔍 [LateBridge] Fetching interactions for ${profileId}...`);
        try {
            // Assuming /interactions endpoint exists on Late API
            const response = await axios.get(`${this.baseUrl}/interactions?profileId=${profileId}&limit=20`, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` },
                timeout: 10000
            });
            return response.data.interactions || [];
        } catch (error) {
            console.warn(`⚠️ [LateBridge] Interactions fetch failed (might be empty):`, error.message);
            return []; // Return empty to prevent crashes
        }
    }
}

module.exports = new LateBridge();
