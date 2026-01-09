
const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.MAILGUN_API_KEY;
const DOMAIN = process.env.MAILGUN_DOMAIN;
const auth = Buffer.from(`api:${API_KEY}`).toString('base64');

async function checkDomain() {
    console.log(`🔍 Checking DNS status for: ${DOMAIN}...`);

    try {
        const url = `https://api.mailgun.net/v3/domains/${DOMAIN}`;
        const res = await axios.get(url, {
            headers: { 'Authorization': `Basic ${auth}` }
        });

        const d = res.data.domain;
        console.log(`\n--- Status: ${d.state} ---`);
        console.log(`   Type: ${d.type}`);
        console.log(`   SPAM Action: ${d.spam_action}`);
        console.log(`   SMTP Password: ${d.smtp_password ? '***' : 'None'}`);

        console.log('\n--- Verifying DNS ---');
        // We use the /verify endpoint to get the specific records needed
        const verifyUrl = `https://api.mailgun.net/v3/domains/${DOMAIN}/verify`;
        // Note: For existing domains, we might need to PUT to trigger a re-check, or just GET sending_dns_records from /domains/{domain}

        let dnsRecords = [];
        try {
            // Try fetching DNS records required
            const dnsRes = await axios.get(url, { headers: { 'Authorization': `Basic ${auth}` } });
            dnsRecords = dnsRes.data.sending_dns_records || [];
        } catch (e) { console.log('Could not fetch sending_dns_records'); }

        // Also hit verify 
        try {
            const vRes = await axios.put(verifyUrl, {}, { headers: { 'Authorization': `Basic ${auth}` } });
            if (vRes.data.domain && vRes.data.domain.dns_records) {
                dnsRecords = vRes.data.domain.dns_records;
            }
        } catch (e) { /* ignore */ }

        if (dnsRecords.length === 0) {
            console.log('No DNS records returned by API. Domain might be active or wrong API usage.');
            return;
        }

        console.log('\n--- REQUIRED DNS RECORDS ---');
        dnsRecords.forEach(r => {
            const status = r.valid === 'valid' ? '✅' : '❌';
            console.log(`${status} [${r.record_type}] ${r.name}`);
            if (r.valid !== 'valid') {
                console.log(`    Value: ${r.value}`);
            }
        });

    } catch (err) {
        console.error('API Error:', err.response ? err.response.data : err.message);
    }
}

checkDomain();
