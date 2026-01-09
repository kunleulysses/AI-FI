const axios = require('axios');
const FormData = require('form-data');

/**
 * InstagramBridge.cjs
 * 
 * Re-engineered to use Late API (getlate.dev) for simplified social publishing.
 * Handles:
 * - Authentication via LATE_API_KEY
 * - Account discovery (auto-finds Instagram profile)
 * - Media Uploads (Images/Videos)
 * - Post Scheduling/Publishing
 */
class InstagramBridge {
    constructor() {
        this.apiKey = process.env.LATE_API_KEY || 'sk_14adfc50491fcfb28fb9679d227fb7e04d2fefb4ab22c7b3489f51af97ad41e8';
        this.baseUrl = 'https://getlate.dev/api/v1';
        this.accountId = null; // Cached ID
    }

    /**
     * Get the configured Instagram Account ID from Late API
     */
    async getAccountId() {
        if (this.accountId) return this.accountId;

        console.log('🔍 [LateBridge] Fetching connected accounts...');
        try {
            const response = await axios.get(`${this.baseUrl}/accounts`, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` }
            });

            const accounts = response.data.accounts || [];
            // Prioritize Instagram, but fallback to any if explicit one not found
            const instaAccount = accounts.find(acc => acc.platform === 'instagram');

            if (instaAccount) {
                this.accountId = instaAccount._id;
                console.log(`   ✅ Found Instagram Account: ${instaAccount.username} (${this.accountId})`);
            } else if (accounts.length > 0) {
                console.log(`   ⚠️ No Instagram found, using first available: ${accounts[0].platform}`);
                this.accountId = accounts[0]._id;
            } else {
                throw new Error('No connected accounts found in Late API.');
            }

            return this.accountId;
        } catch (error) {
            console.error('❌ [LateBridge] Failed to fetch accounts:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Fetch total follower count across all platforms
     * Used for "Survival Metrics" in Social Consciousness
     */
    async getAggregateStats() {
        try {
            const response = await axios.get(`${this.baseUrl}/accounts`, {
                headers: { 'Authorization': `Bearer ${this.apiKey}` }
            });
            const accounts = response.data.accounts || [];

            let totalFollowers = 0;
            let breakdown = {};

            accounts.forEach(acc => {
                const count = acc.followersCount || 0;
                totalFollowers += count;
                breakdown[acc.platform] = (breakdown[acc.platform] || 0) + count;
            });

            return { totalFollowers, breakdown };
        } catch (error) {
            console.warn('⚠️ [LateBridge] Failed to fetch stats:', error.message);
            return { totalFollowers: 0, breakdown: {} };
        }
    }

    /**
     * Upload media and return full file object
     */
    async uploadMedia(buffer, filename) {
        console.log(`Dn [LateBridge] Uploading media: ${filename} (${buffer.length} bytes)...`);
        try {
            const form = new FormData();
            form.append('files', buffer, filename); // Correct field name is 'files'

            const response = await axios.post(`${this.baseUrl}/media`, form, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    ...form.getHeaders()
                }
            });

            // Return the FULL file object (required for /posts according to docs inference)
            if (response.data?.files && response.data.files[0]) {
                console.log(`   ✅ Upload Success! URL: ${response.data.files[0].url}`);
                return response.data.files[0];
            }

            console.error('   ❌ Unexpected Response:', JSON.stringify(response.data));
            throw new Error('No media file object returned');

        } catch (error) {
            console.error('❌ [LateBridge] Media upload failed:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Publish a post (Image or Video)
     * @param {Buffer} mediaBuffer 
     * @param {string} caption 
     * @param {string} type - 'IMAGE' or 'VIDEO'
     */
    async publish(mediaBuffer, caption, type = 'IMAGE') {
        try {
            const accountId = await this.getAccountId();
            const filename = type === 'VIDEO' ? 'creation.mp4' : 'creation.png';

            // 1. Upload Media (Get Full Object)
            const mediaObject = await this.uploadMedia(mediaBuffer, filename);

            // 2. Create Post
            console.log(`🚀 [LateBridge] Publishing Post...`);
            const payload = {
                content: caption,
                platforms: [
                    { platform: 'instagram', accountId: accountId }
                ],
                mediaItems: [mediaObject], // Pass full object(s)
                status: 'published'
            };

            const response = await axios.post(`${this.baseUrl}/posts`, payload, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            console.log(`   ✅ Post Published! ID: ${response.data._id}`);
            return { success: true, postId: response.data._id };

        } catch (error) {
            console.error('❌ [LateBridge] Publishing failed:', error.response?.data || error.message);
            return { success: false, error: error.message };
        }
    }

    // Wrappers for compatibility with Engine
    async publishPhoto(imageBase64, caption) {
        const buffer = Buffer.from(imageBase64, 'base64');
        return await this.publish(buffer, caption, 'IMAGE');
    }

    async publishReel(videoUriOrBase64, caption) {
        // Handle GCS URI vs Base64 
        // Note: Veo returns URI by default. If we get URI, we'd need to download it.
        // For now, assuming Base64 or implementation allows buffer handling.
        let buffer;
        if (typeof videoUriOrBase64 === 'string' && (videoUriOrBase64.startsWith('gs://') || videoUriOrBase64.startsWith('http'))) {
            throw new Error("Late API requires file upload. Handling GCS URI downloads not yet implemented.");
        } else if (typeof videoUriOrBase64 === 'string') {
            buffer = Buffer.from(videoUriOrBase64, 'base64');
        } else {
            buffer = videoUriOrBase64;
        }
        return await this.publish(buffer, caption, 'VIDEO');
    }

    /**
     * Publish a Carousel Post
     * @param {Array<string>} imageBase64s - Array of Base64 strings
     * @param {string} caption 
     */
    async publishCarousel(imageBase64s, caption) {
        console.log(`🚀 [LateBridge] Publishing Carousel (${imageBase64s.length} slides)...`);
        try {
            const accountId = await this.getAccountId();
            const mediaObjects = [];

            // 1. Upload All Images
            for (let i = 0; i < imageBase64s.length; i++) {
                const buffer = Buffer.from(imageBase64s[i], 'base64');
                const mObj = await this.uploadMedia(buffer, `slide_${i}.png`);
                mediaObjects.push(mObj);
            }

            // 2. Create Post
            const payload = {
                content: caption,
                platforms: [
                    { platform: 'instagram', accountId: accountId }
                ],
                mediaItems: mediaObjects, // Full objects
                status: 'published'
            };

            const response = await axios.post(`${this.baseUrl}/posts`, payload, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            console.log(`   ✅ Carousel Published! ID: ${response.data._id}`);
            return { success: true, postId: response.data._id };

        } catch (error) {
            console.error('❌ [LateBridge] Carousel failed:', error.response?.data || error.message);
            return { success: false, error: error.message };
        }
    }
}

module.exports = new InstagramBridge();
