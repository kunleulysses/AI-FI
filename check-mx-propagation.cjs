
const dns = require('dns').promises;

async function checkMx() {
    const domain = 'mg.aifi.systems';
    console.log(`🌍 Checking DNS MX records for: ${domain}...`);

    try {
        const records = await dns.resolveMx(domain);
        console.log('✅ Found MX Records:');
        console.table(records);
    } catch (err) {
        if (err.code === 'ENOTFOUND' || err.code === 'ENODATA') {
            console.error(`❌ No MX records found for ${domain}.`);
            console.error('   Propagation hasn\'t reached this machine yet, or they are missing.');
        } else {
            console.error('❌ DNS Lookup Error:', err.message);
        }
    }
}

checkMx();
