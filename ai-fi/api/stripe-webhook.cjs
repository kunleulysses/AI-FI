/**
 * AI-Fi Stripe Webhook Handler
 * Persists subscription state and customer ID for entitlements.
 */

const express = require('express');
const router = express.Router();
const Storage = require('../utils/storage.cjs');
const { PLAN_BY_PRICE } = require('./billing-router.cjs');

const stripeSecret = process.env.AIFI_STRIPE_SECRET_KEY;
const stripeWebhookSecret = process.env.AIFI_STRIPE_WEBHOOK_SECRET;
let stripe;

try {
  if (stripeSecret) {
    stripe = require('stripe')(stripeSecret);
  }
} catch (err) {
  console.warn('[StripeWebhook] Failed to init Stripe:', err.message);
}

if (!stripe) {
  console.warn('[StripeWebhook] Stripe not configured; webhook disabled.');
}

// Use raw body for signature verification
router.post('/', express.raw({ type: 'application/json' }), async (req, res) => {
  if (!stripe || !stripeWebhookSecret) {
    return res.status(503).json({ error: 'Stripe not configured' });
  }

  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, stripeWebhookSecret);
  } catch (err) {
    console.error('[StripeWebhook] Signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'customer.created':
      case 'customer.updated': {
        const customer = event.data.object;
        const email = customer.email;
        if (email) {
          const profile = (await Storage.getProfile(email)) || { email, plan: 'free' };
          await Storage.saveProfile({
            ...profile,
            stripeCustomerId: customer.id,
            updatedAt: new Date().toISOString(),
          });
        }
        break;
      }
      case 'checkout.session.completed': {
        const session = event.data.object;
        const email = session.customer_details?.email;
        const customerId = session.customer;
        const planId = session.metadata?.planId;
        if (email) {
          const profile = (await Storage.getProfile(email)) || { email, plan: 'free' };
          await Storage.saveProfile({
            ...profile,
            plan: planId || profile.plan || 'starter',
            stripeCustomerId: customerId,
            updatedAt: new Date().toISOString(),
          });
        }
        break;
      }
      case 'invoice.paid':
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const sub = event.data.object;
        const customerId = sub.customer;
        const price = sub.items?.data?.[0]?.price?.id;
        let email = sub.customer_email;
        if (!email && customerId) {
          const c = await stripe.customers.retrieve(customerId);
          email = c.email;
        }
        if (email) {
          const profile = (await Storage.getProfile(email)) || { email, plan: 'free' };
          await Storage.saveProfile({
            ...profile,
            plan: sub.metadata?.planId || PLAN_BY_PRICE[price] || profile.plan || 'starter',
            stripeCustomerId: customerId,
            stripePriceId: price,
            updatedAt: new Date().toISOString(),
          });
        }
        break;
      }
      case 'customer.subscription.deleted': {
        const sub = event.data.object;
        const customerId = sub.customer;
        const c = await stripe.customers.retrieve(customerId);
        const email = c.email;
        if (email) {
          const profile = (await Storage.getProfile(email)) || { email, plan: 'free' };
          await Storage.saveProfile({
            ...profile,
            plan: 'free',
            stripeCustomerId: customerId,
            stripePriceId: null,
            updatedAt: new Date().toISOString(),
          });
        }
        break;
      }
      default:
        // Ignore other events
        break;
    }
    res.json({ received: true });
  } catch (err) {
    console.error('[StripeWebhook] Handler error:', err);
    res.status(500).json({ error: 'Webhook handling failed' });
  }
});

module.exports = router;
