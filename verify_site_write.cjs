
const SquareBridge = require('./ai-fi/services/SquareBridge.cjs');

async function verifySiteWrite() {
    console.log('--- Verifying Site Write Permissions (Bypass Check) ---');
    try {
        if (!process.env.SQUARE_ACCESS_TOKEN) require('dotenv').config();
        await SquareBridge.initialize();

        // 1. Get Site
        const sites = await SquareBridge.listSites();
        if (!sites.sites || sites.sites.length === 0) {
            console.log('❌ No sites found.');
            return;
        }
        const site = sites.sites[0];
        console.log(`Target Site: ${site.site_title} (${site.id})`);

        // 2. Attempt Trivial Update
        console.log('Attempting to append " [AI]" to title...');
        const newTitle = site.site_title.includes('[AI]') ? site.site_title : `${site.site_title} [AI]`;

        const response = await SquareBridge._request(`/sites/${site.id}`, 'PUT', {
            site: {
                site_title: newTitle
            }
        });

        if (response.site) {
            console.log(`✅ SUCCESS: Site Title Updated to "${response.site.site_title}".`);
            console.log('   (We have *some* write access, just not Snippets?)');
        } else {
            console.log('❌ WRITE FAILED. Full Refusal.');
            console.log('Error:', JSON.stringify(response));
        }

    } catch (e) {
        console.error('❌ Exception:', e);
    }
}

verifySiteWrite();
