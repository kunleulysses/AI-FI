const express = require('express');
const router = express.Router();
const { OAuth2Client } = require('google-auth-library');
const SpiralMemory = require('../consciousness/core/SpiralMemoryFacade.cjs');
const crypto = require('crypto');

// Configuration
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
// The callback URL must match exactly what is configured in Google Cloud Console
// Usually: http://localhost:5000/api/auth/google/callback for local dev
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/auth/google/callback';

const client = new OAuth2Client(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, REDIRECT_URI);

/**
 * GET /api/auth/google
 * Initiates the Google OAuth 2.0 flow
 */
router.get('/', (req, res) => {
    if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
        console.error('[GoogleAuth] Missing API Credentials');
        return res.status(500).json({ error: 'Google Auth not configured' });
    }

    const authorizeUrl = client.generateAuthUrl({
        access_type: 'offline',
        scope: [
            'https://www.googleapis.com/auth/userinfo.profile',
            'https://www.googleapis.com/auth/userinfo.email'
        ],
        // Optional: State parameter for CSRF protection
        state: crypto.randomBytes(16).toString('hex')
    });

    res.redirect(authorizeUrl);
});

/**
 * GET /api/auth/google/callback
 * Handles the callback after user approves
 */
router.get('/callback', async (req, res) => {
    try {
        const { code } = req.query;

        if (!code) {
            return res.status(400).send('Authentication failed: No code provided');
        }

        // Exchange code for tokens
        const { tokens } = await client.getToken(code);
        client.setCredentials(tokens);

        // Get user info
        const userInfoRes = await client.request({
            url: 'https://www.googleapis.com/oauth2/v3/userinfo'
        });
        const userInfo = userInfoRes.data;

        // User lookup / creation logic
        const userKey = `user_email_${userInfo.email}`;
        let userRecord = await SpiralMemory.retrieveRaw(userKey);

        let user;
        if (userRecord && userRecord.data) {
            user = userRecord.data;
            console.log(`[GoogleAuth] Login for existing user: ${user.email}`);
        } else {
            // Create new user with System-Compliant Profile
            user = {
                id: Date.now(),
                email: userInfo.email,
                name: userInfo.name,
                googleId: userInfo.sub,
                profile: {
                    // Auth Metadata
                    picture: userInfo.picture,
                    created: Date.now(),
                    authMethod: 'google',

                    // Core System Fields (Required by Dashboard)
                    companyName: `${userInfo.name}'s Workspace`,
                    industry: 'Autonomous Enterprise',
                    description: 'AI-Fi managed workspace',
                    website: '',
                    plan: 'genesis_tier_1',
                    createdAt: new Date().toISOString()
                }
            };
            await SpiralMemory.storeRaw(userKey, user);
            console.log(`[GoogleAuth] Created new user: ${user.email}`);
        }

        // Generate Session Token (Sigil Token Style)
        const sigilToken = `sigil_${crypto.randomBytes(32).toString('hex')}`;
        // Store session (simplified for valid legacy auth adapter compatibility)
        await SpiralMemory.storeRaw(`sigil_session_${sigilToken}`, user);

        // Redirect to Frontend Dashboard with Token
        // Frontend AuthContext should look for this query param to hydrate state
        res.redirect(`http://localhost:3001/login?token=${sigilToken}`);

    } catch (error) {
        console.error('[GoogleAuth] Callback error:', error);
        res.status(500).send(`Authentication failed: ${error.message}`);
    }
});

module.exports = router;
