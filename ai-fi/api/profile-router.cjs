/**
 * AI-Fi Profile API
 * Production-ready: validation, pluggable storage, auth hooks.
 */

const express = require('express');
const router = express.Router();
const { jwtMiddleware } = require('../../server/auth/jwtMiddleware.cjs');
const Storage = require('../utils/storage.cjs');

// Helpers
const requireAuth = process.env.AIFI_REQUIRE_AUTH === 'true';
const withAuth = requireAuth ? [jwtMiddleware] : [];

const validateProfile = (body) => {
    const errors = [];
    if (!body.email || !body.email.includes('@')) errors.push('Valid email is required.');
    if (!body.companyName) errors.push('Company name is required.');
    return errors;
};

// POST /api/ai-fi/profile/create
router.post('/profile/create', ...withAuth, async (req, res) => {
    const { email, companyName, industry, description, phone, website, plan } = req.body || {};
    const errors = validateProfile({ email, companyName });
    if (errors.length) return res.status(400).json({ error: 'Invalid payload', errors });

    try {
        const existing = await Storage.getProfile(email);
        if (existing) {
            return res.status(400).json({ error: 'Profile already exists for this email.' });
        }

        const now = Date.now();

        // === SIGIL DNA GENERATION ===
        // The client's onboarding responses become the foundation of their unique DNA
        let sigilData = null;
        try {
            const ClientSigilRegistry = require('../../server/consciousness/dna/ClientSigilRegistry.cjs');

            // Generate client ID from email (sanitized)
            const clientId = email.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();

            // Build the intention from their onboarding responses
            // This becomes the "soul" of their Sigil
            const intention = [
                companyName ? `Optimize and grow ${companyName}` : '',
                industry ? `Excellence in ${industry}` : '',
                description ? description.substring(0, 100) : '',
                website ? `Digital presence at ${website}` : ''
            ].filter(Boolean).join('. ');

            // Derive traits from their industry and description
            const traits = [];
            if (industry) traits.push(industry.toLowerCase());
            if (description) {
                // Extract keywords from description as traits
                const keywords = description.toLowerCase()
                    .split(/\s+/)
                    .filter(w => w.length > 4)
                    .slice(0, 5);
                traits.push(...keywords);
            }
            traits.push('client', 'onboarded');

            // Register the client and generate their unique DNA
            const registration = await ClientSigilRegistry.registerClient({
                id: clientId,
                name: companyName,
                industry: industry || 'general',
                intention
            });

            sigilData = {
                token: registration.token,
                sigilId: registration.sigil?.id,
                archetype: registration.sigil?.archetype,
                soulprint: registration.sigil?.soulprint,
                resonanceField: registration.sigil?.resonanceField,
                generatedFrom: 'onboarding'
            };

            console.log(`🧬 [Profile] Generated DNA Sigil for ${companyName}: ${sigilData.archetype} (${sigilData.soulprint})`);
        } catch (sigilError) {
            console.warn('[Profile] Sigil generation skipped:', sigilError.message);
            // Continue without sigil - not a critical failure
        }

        const profile = {
            id: `profile_${now}`,
            email,
            companyName,
            industry: industry || '',
            description: description || '',
            phone: phone || '',
            website: website || '',
            createdAt: new Date(now).toISOString(),
            plan: plan || 'trial',
            trialEndsAt: new Date(now + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days
            // Store Sigil DNA reference in profile
            sigilDNA: sigilData
        };

        await Storage.saveProfile(profile);

        return res.json({
            status: 'success',
            message: 'Profile created successfully.',
            profile,
            // Return sigil token for client to store
            sigilToken: sigilData?.token || null
        });
    } catch (error) {
        req.log && req.log.error({ err: error }, 'Profile create failed');
        return res.status(500).json({ error: 'Profile create failed' });
    }
});

// GET /api/ai-fi/profile/:email
router.get('/profile/:email', ...withAuth, async (req, res) => {
    const { email } = req.params;
    try {
        const profile = await Storage.getProfile(email);
        if (!profile) return res.status(404).json({ error: 'Profile not found.' });
        return res.json({ profile });
    } catch (error) {
        req.log && req.log.error({ err: error }, 'Profile fetch failed');
        return res.status(500).json({ error: 'Profile fetch failed' });
    }
});

// PUT /api/ai-fi/profile/:email
router.put('/profile/:email', ...withAuth, async (req, res) => {
    const { email } = req.params;
    const updates = req.body || {};

    try {
        const existing = await Storage.getProfile(email);
        if (!existing) return res.status(404).json({ error: 'Profile not found.' });

        const updated = {
            ...existing,
            ...updates,
            email: existing.email,
            id: existing.id,
            updatedAt: new Date().toISOString()
        };

        await Storage.saveProfile(updated);
        return res.json({ status: 'success', message: 'Profile updated successfully.', profile: updated });
    } catch (error) {
        req.log && req.log.error({ err: error }, 'Profile update failed');
        return res.status(500).json({ error: 'Profile update failed' });
    }
});

// DELETE /api/ai-fi/profile/:email
router.delete('/profile/:email', ...withAuth, async (req, res) => {
    const { email } = req.params;
    try {
        const existing = await Storage.getProfile(email);
        if (!existing) return res.status(404).json({ error: 'Profile not found.' });

        await Storage.deleteProfile(email);
        return res.json({ status: 'success', message: 'Profile deleted successfully.' });
    } catch (error) {
        req.log && req.log.error({ err: error }, 'Profile delete failed');
        return res.status(500).json({ error: 'Profile delete failed' });
    }
});

// GET /api/ai-fi/profile/:email/export
router.get('/profile/:email/export', ...withAuth, async (req, res) => {
    const { email } = req.params;
    try {
        const profile = await Storage.getProfile(email);
        if (!profile) return res.status(404).json({ error: 'Profile not found.' });
        return res.json({ profile });
    } catch (error) {
        req.log && req.log.error({ err: error }, 'Profile export failed');
        return res.status(500).json({ error: 'Profile export failed' });
    }
});

module.exports = router;
