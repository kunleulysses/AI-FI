/**
 * AI-Fi Billing Router
 * Handles Stripe Checkout and Portal sessions.
 */

const express = require('express');
const router = express.Router();
let stripe;
try {
    if (process.env.AIFI_STRIPE_SECRET_KEY) {
        stripe = require('stripe')(process.env.AIFI_STRIPE_SECRET_KEY);
    } else {
        console.warn('[Billing] Stripe API key missing. Billing routes will be disabled.');
    }
} catch (err) {
    console.warn('[Billing] Failed to initialize Stripe:', err.message);
}
const Storage = require('../utils/storage.cjs');

const DOMAIN = process.env.AIFI_SITE_URL || 'https://aifi.systems';

// Map internal plan IDs to Stripe Price IDs
// TODO: Replace these with your actual Stripe Price IDs
const PLANS = {
    "starter": "price_1SYjVHIwOWzHrBqxlUx99DI5",
    "growth": "price_1SYjVIIwOWzHrBqx7MpPsEzG",
    "empire": "price_1SYjVJIwOWzHrBqx26PsKqq3"
};
const PLAN_BY_PRICE = Object.entries(PLANS).reduce((acc, [plan, price]) => {
    acc[price] = plan;
    return acc;
    // This map is used by the webhook to map price -> plan when metadata is missing
}, {});

/**
 * POST /api/ai-fi/billing/checkout
 * Creates a Stripe Checkout session.
 */
router.post('/checkout', async (req, res) => {
    const { planId, email } = req.body;

    if (!stripe) {
        return res.status(503).json({ error: 'Billing system unavailable (Stripe not configured).' });
    }

    if (!planId || !PLANS[planId]) {
        return res.status(400).json({ error: 'Invalid plan ID.' });
    }
    if (!email) return res.status(400).json({ error: 'Email required.' });

    try {
        // Ensure customer exists
        let customerId;
        const existing = await stripe.customers.list({ email, limit: 1 });
        if (existing.data?.length) {
            customerId = existing.data[0].id;
        } else {
            const created = await stripe.customers.create({
                email,
                metadata: { source: 'ai-fi-console' }
            });
            customerId = created.id;
        }

        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: PLANS[planId],
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${DOMAIN}/hq?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${DOMAIN}/onboard`,
            customer: customerId,
            metadata: {
                planId,
                source: 'ai-fi-console'
            }
        });

        res.json({ url: session.url });
    } catch (error) {
        console.error('[Billing] Checkout failed:', error);
        res.status(500).json({ error: 'Unable to start checkout.' });
    }
});

/**
 * GET /api/ai-fi/billing/status
 * Returns subscription status for a user.
 */
router.get('/status', async (req, res) => {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: 'Email required.' });

    try {
        const profile = await Storage.getProfile(email);
        res.json({
            plan: profile?.plan || 'free',
            trialEndsAt: profile?.trialEndsAt,
            active: !!profile?.plan && profile.plan !== 'free',
            stripeCustomerId: profile?.stripeCustomerId || null
        });
    } catch (error) {
        console.error('[Billing] Status check failed:', error);
        res.status(500).json({ error: 'Unable to fetch billing status.' });
    }
});

/**
 * POST /api/ai-fi/billing/portal
 * Creates a portal session for managing subscriptions.
 */
router.post('/portal', async (req, res) => {
    const { email } = req.body;
    if (!stripe) return res.status(503).json({ error: 'Billing system unavailable (Stripe not configured).' });
    if (!email) return res.status(400).json({ error: 'Email required.' });

    try {
        const profile = await Storage.getProfile(email);
        let stripeCustomerId = profile?.stripeCustomerId;

        if (!stripeCustomerId) {
            const existing = await stripe.customers.list({ email, limit: 1 });
            if (existing.data?.length) {
                stripeCustomerId = existing.data[0].id;
            } else {
                const created = await stripe.customers.create({ email, metadata: { source: 'ai-fi-portal' } });
                stripeCustomerId = created.id;
            }
            if (profile) {
                await Storage.saveProfile({ ...profile, stripeCustomerId, updatedAt: new Date().toISOString() });
            }
        }

        const portalSession = await stripe.billingPortal.sessions.create({
            customer: stripeCustomerId,
            return_url: `${DOMAIN}/hq`
        });
        res.json({ url: portalSession.url });
    } catch (error) {
        console.error('[Billing] Portal session failed:', error);
        res.status(500).json({ error: 'Unable to create portal session.' });
    }
});

module.exports = router;
