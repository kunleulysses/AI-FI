/**
 * Provision Stripe Products
 * 
 * This script connects to Stripe using the secret key and ensures
 * the AI-Fi product tiers exist. It returns the Price IDs needed
 * for the billing router.
 */

require('dotenv').config({ path: 'ai-fi/.env.production' });
const stripe = require('stripe')(process.env.AIFI_STRIPE_SECRET_KEY);

const PRODUCTS = [
    {
        id: 'starter',
        name: 'AI-Fi Starter',
        description: 'Essential AI automation for small teams.',
        amount: 4900, // $49.00
    },
    {
        id: 'growth',
        name: 'AI-Fi Growth',
        description: 'Advanced intelligence and self-healing for growing businesses.',
        amount: 19900, // $199.00
    },
    {
        id: 'empire',
        name: 'AI-Fi Empire',
        description: 'Full autonomous operations and dedicated neural resources.',
        amount: 99900, // $999.00
    }
];

async function provision() {
    console.log('🔌 Connecting to Stripe...');
    const mapping = {};

    for (const p of PRODUCTS) {
        console.log(`\n📦 Processing: ${p.name}...`);

        // 1. Search for existing product
        const search = await stripe.products.search({
            query: `name:'${p.name}'`,
        });

        let product;
        if (search.data.length > 0) {
            console.log(`   ✅ Found existing product: ${search.data[0].id}`);
            product = search.data[0];
        } else {
            console.log(`   ✨ Creating new product...`);
            product = await stripe.products.create({
                name: p.name,
                description: p.description,
                metadata: { aifi_tier: p.id }
            });
        }

        // 2. Get or Create Price
        // We look for an active recurring price
        const prices = await stripe.prices.list({
            product: product.id,
            active: true,
            limit: 1
        });

        let price;
        if (prices.data.length > 0) {
            price = prices.data[0];
            console.log(`   ✅ Found existing price: ${price.id}`);
        } else {
            console.log(`   💲 Creating price ($${p.amount / 100}/mo)...`);
            price = await stripe.prices.create({
                product: product.id,
                unit_amount: p.amount,
                currency: 'usd',
                recurring: { interval: 'month' },
            });
        }

        mapping[p.id] = price.id;
    }

    console.log('\n\n✅ Provisioning Complete!');
    console.log('----------------------------------------');
    console.log('Paste this into ai-fi/api/billing-router.cjs:');
    console.log('----------------------------------------');
    console.log('const PLANS = ' + JSON.stringify(mapping, null, 4) + ';');
    console.log('----------------------------------------');
}

provision().catch(err => {
    console.error('❌ Error:', err.message);
});
