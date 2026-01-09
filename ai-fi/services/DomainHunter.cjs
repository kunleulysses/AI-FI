/**
 * DomainHunter.cjs
 * 
 * HACK #21: "THE DOMAIN-HUNTER" (Product Leaks)
 * 
 * Objective: Detect secret product launches via SSL Logs.
 * Method: Querying crt.sh (Certificate Transparency).
 * Insight: Companies register SSL certs for `api.newproduct.com` weeks before launch.
 */

const axios = require('axios');

class DomainHunter {
    constructor() {
        this.baseUrl = 'https://crt.sh';
    }

    async scanDomains(companyDomain) {
        console.log(`🌐 [DomainHunter] Scanning CT Logs for *.${companyDomain}...`);

        try {
            // Output=json provided by crt.sh
            const url = `${this.baseUrl}/?q=%.${companyDomain}&output=json`;

            const response = await axios.get(url, { timeout: 10000 });
            const certs = response.data;

            if (!Array.isArray(certs)) return [];

            // Filter for recent certs (last 7 days)
            const recent = certs.filter(c => {
                const date = new Date(c.entry_timestamp);
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return date > weekAgo;
            });

            // Extract unique subdomains
            const subdomains = [...new Set(recent.map(c => c.name_value))];

            // Filter out boring ones (www, mail, etc)
            const exciting = subdomains.filter(s =>
                !s.startsWith('www') &&
                !s.startsWith('mail') &&
                !s.startsWith('test')
            );

            if (exciting.length > 0) {
                console.log(`   🚨 NEW SUBDOMAINS FOUND for ${companyDomain}:`, exciting);
            } else {
                console.log(`   🌐 No new secret domains found.`);
            }

            return exciting.map(s => ({
                domain: s,
                parent: companyDomain,
                timestamp: Date.now()
            }));

        } catch (error) {
            console.warn(`⚠️ [DomainHunter] CT Log scan failed: ${error.message}`);
            return [];
        }
    }
}

module.exports = new DomainHunter();
