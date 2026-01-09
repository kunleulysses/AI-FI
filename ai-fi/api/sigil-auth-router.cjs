/**
 * Sigil ID Authentication Router
 * Passwordless authentication using cryptographic sigils and magic links.
 * 
 * Flow:
 * 1. User requests magic link with email -> POST /auth/sigil/request
 * 2. User clicks magic link -> GET /auth/sigil/verify/:token
 * 3. Session is created with sigil token -> returned to client
 * 4. Client uses sigil token for authenticated requests
 */

const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const Storage = require('../utils/storage.cjs');

// Configuration
const MAGIC_LINK_EXPIRY_MINUTES = 15;
const SESSION_EXPIRY_DAYS = 30;
const SITE_URL = process.env.AIFI_SITE_URL || 'https://aifi.systems';

// Google OAuth Configuration (GCloud compatible)
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || `${SITE_URL}/auth-verify`;

/**
 * Verify Google ID token (from frontend Sign In with Google button)
 * Uses Google's tokeninfo endpoint
 */
async function verifyGoogleToken(idToken) {
    try {
        const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${idToken}`);
        if (!response.ok) {
            throw new Error('Invalid Google token');
        }
        const payload = await response.json();

        // Verify the token is for our app (if client ID is configured)
        if (GOOGLE_CLIENT_ID && payload.aud !== GOOGLE_CLIENT_ID) {
            throw new Error('Token not issued for this app');
        }

        return {
            email: payload.email,
            name: payload.name,
            picture: payload.picture,
            emailVerified: payload.email_verified === 'true'
        };
    } catch (error) {
        console.error('[Sigil Auth] Google token verification failed:', error);
        return null;
    }
}

/**
 * Generate a cryptographic sigil token
 * Combines randomness with a consciousness-inspired pattern
 */
function generateSigilToken() {
    const random = crypto.randomBytes(32).toString('hex');
    const timestamp = Date.now().toString(36);
    const pattern = crypto.createHash('sha256')
        .update(`${random}-${timestamp}-consciousness`)
        .digest('hex')
        .substring(0, 32);
    return `sigil_${timestamp}_${pattern}`;
}

/**
 * Generate a magic link token
 */
function generateMagicToken() {
    return crypto.randomBytes(32).toString('base64url');
}

/**
 * POST /api/ai-fi/auth/sigil/request
 * Request a magic link for passwordless authentication
 */
router.post('/auth/sigil/request', async (req, res) => {
    const { email } = req.body || {};

    if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Valid email is required' });
    }

    try {
        // Generate magic link token
        const token = generateMagicToken();
        const expiresAt = new Date(Date.now() + MAGIC_LINK_EXPIRY_MINUTES * 60 * 1000).toISOString();

        // Save magic link
        await Storage.saveMagicLink({ token, email, expiresAt });

        // Build magic link URL
        const magicLink = `${SITE_URL}/auth-verify?token=${token}`;

        // In production, send email via SendGrid/SMTP
        // For now, log to console and return in response for testing
        console.log(`[Sigil Auth] Magic link for ${email}: ${magicLink}`);

        res.json({
            status: 'success',
            message: 'Magic link sent to your email',
            // Include token in response for development/testing
            // Remove this in production!
            _dev: {
                token,
                magicLink,
                expiresAt
            }
        });
    } catch (error) {
        console.error('[Sigil Auth] Request failed:', error);
        res.status(500).json({ error: 'Failed to send magic link' });
    }
});

/**
 * GET /api/ai-fi/auth/sigil/verify/:token
 * Verify magic link and create session
 */
router.get('/auth/sigil/verify/:token', async (req, res) => {
    const { token } = req.params;

    if (!token) {
        return res.status(400).json({ error: 'Token is required' });
    }

    try {
        // Verify magic link
        const magicLink = await Storage.verifyMagicLink(token);

        if (!magicLink) {
            return res.status(401).json({
                error: 'Invalid or expired magic link',
                code: 'MAGIC_LINK_INVALID'
            });
        }

        // Generate sigil session token
        const sigilToken = generateSigilToken();
        const expiresAt = new Date(Date.now() + SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000).toISOString();

        // Save session
        await Storage.saveSigilSession({
            sigilToken,
            email: magicLink.email,
            userAgent: req.headers['user-agent'],
            ipAddress: req.ip || req.connection?.remoteAddress,
            expiresAt
        });

        // Check if user has a profile (for onboarding flow)
        const profile = await Storage.getProfile(magicLink.email);
        const needsOnboarding = !profile;

        res.json({
            status: 'success',
            sigilToken,
            email: magicLink.email,
            expiresAt,
            needsOnboarding,
            profile: profile || null
        });
    } catch (error) {
        console.error('[Sigil Auth] Verify failed:', error);
        res.status(500).json({ error: 'Verification failed' });
    }
});

/**
 * GET /api/ai-fi/auth/sigil/session
 * Get current session from sigil token
 */
router.get('/auth/sigil/session', async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Missing sigil token' });
    }

    const sigilToken = authHeader.split(' ')[1];

    try {
        const session = await Storage.getSigilSession(sigilToken);

        if (!session) {
            return res.status(401).json({
                error: 'Session expired or invalid',
                code: 'SESSION_INVALID'
            });
        }

        // Get user profile
        const profile = await Storage.getProfile(session.email);

        res.json({
            status: 'ok',
            email: session.email,
            sigilToken: session.sigilToken,
            expiresAt: session.expiresAt,
            lastActivity: session.lastActivity,
            profile: profile || null,
            needsOnboarding: !profile
        });
    } catch (error) {
        console.error('[Sigil Auth] Session check failed:', error);
        res.status(500).json({ error: 'Session check failed' });
    }
});

/**
 * POST /api/ai-fi/auth/sigil/logout
 * Invalidate session
 */
router.post('/auth/sigil/logout', async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(400).json({ error: 'Missing sigil token' });
    }

    const sigilToken = authHeader.split(' ')[1];

    try {
        await Storage.deleteSigilSession(sigilToken);
        res.json({ status: 'success', message: 'Logged out successfully' });
    } catch (error) {
        console.error('[Sigil Auth] Logout failed:', error);
        res.status(500).json({ error: 'Logout failed' });
    }
});

/**
 * Middleware: Require Sigil authentication
 * Use this to protect routes
 */
async function requireSigilAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authentication required' });
    }

    const sigilToken = authHeader.split(' ')[1];

    try {
        const session = await Storage.getSigilSession(sigilToken);

        if (!session) {
            return res.status(401).json({
                error: 'Session expired or invalid',
                code: 'SESSION_INVALID'
            });
        }

        // Attach session to request
        req.sigilSession = session;
        req.userEmail = session.email;
        next();
    } catch (error) {
        console.error('[Sigil Auth] Auth middleware failed:', error);
        res.status(500).json({ error: 'Authentication check failed' });
    }
}

/**
 * POST /api/ai-fi/auth/google/verify
 * Verify Google ID token and create session
 * This is called by frontend after user clicks "Sign in with Google"
 */
router.post('/auth/google/verify', async (req, res) => {
    const { idToken, credential } = req.body || {};
    const token = idToken || credential; // Support both formats

    if (!token) {
        return res.status(400).json({ error: 'Google ID token is required' });
    }

    try {
        // Verify Google token
        const googleUser = await verifyGoogleToken(token);

        if (!googleUser || !googleUser.email) {
            return res.status(401).json({
                error: 'Invalid Google token',
                code: 'GOOGLE_TOKEN_INVALID'
            });
        }

        if (!googleUser.emailVerified) {
            return res.status(401).json({
                error: 'Email not verified with Google',
                code: 'EMAIL_NOT_VERIFIED'
            });
        }

        console.log(`[Sigil Auth] Google sign-in for: ${googleUser.email}`);

        // Generate sigil session token
        const sigilToken = generateSigilToken();
        const expiresAt = new Date(Date.now() + SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000).toISOString();

        // Save session
        await Storage.saveSigilSession({
            sigilToken,
            email: googleUser.email,
            userAgent: req.headers['user-agent'],
            ipAddress: req.ip || req.connection?.remoteAddress,
            expiresAt
        });

        // Check if user has a profile (for onboarding flow)
        const profile = await Storage.getProfile(googleUser.email);
        const needsOnboarding = !profile;

        res.json({
            status: 'success',
            sigilToken,
            email: googleUser.email,
            name: googleUser.name,
            picture: googleUser.picture,
            expiresAt,
            needsOnboarding,
            profile: profile || null,
            authMethod: 'google'
        });
    } catch (error) {
        console.error('[Sigil Auth] Google verify failed:', error);
        res.status(500).json({ error: 'Google verification failed' });
    }
});

/**
 * GET /api/ai-fi/auth/providers
 * Return available auth providers and their configuration
 */
router.get('/auth/providers', (_req, res) => {
    res.json({
        providers: {
            google: {
                enabled: !!GOOGLE_CLIENT_ID,
                clientId: GOOGLE_CLIENT_ID || null
            },
            magicLink: {
                enabled: true
            }
        }
    });
});

/**
 * GET /api/ai-fi/auth/dev/inbox
 * DEV ONLY: List all magic links for testing without email provider
 */
router.get('/auth/dev/inbox', async (_req, res) => {
    try {
        const links = await Storage.getAllMagicLinks();
        res.json({ links });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch inbox' });
    }
});

module.exports = router;
module.exports.requireSigilAuth = requireSigilAuth;
module.exports.generateSigilToken = generateSigilToken;
module.exports.verifyGoogleToken = verifyGoogleToken;

/**
 * POST /api/ai-fi/auth/sigil/sign
 * Sign a message with the user's Soulbound Wallet (derived from Sigil)
 * Requires valid Sigil Authentication.
 */
router.post('/auth/sigil/sign', requireSigilAuth, async (req, res) => {
    const { message, context } = req.body;
    const sigilSession = req.sigilSession;

    if (!message) {
        return res.status(400).json({ error: 'Message to sign is required' });
    }

    try {
        // Lazy-load SigilWallet to avoid circular deps if any
        const SigilWallet = require('../chain/SigilWallet.cjs');

        // Derive wallet from the session's sigil token
        const userWallet = new SigilWallet(sigilSession.sigilToken);

        // Sign the message
        // We can pass optional context (like current UI state, or "feeling")
        const signatureData = await userWallet.signSoulboundMessage(message, context || {});

        res.json({
            status: 'success',
            data: signatureData
        });
    } catch (error) {
        console.error('[Sigil Auth] Signing failed:', error);
        res.status(500).json({ error: 'Signing operation failed' });
    }
});


