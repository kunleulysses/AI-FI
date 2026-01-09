#!/usr/bin/env node
/**
 * recon-dashboard.cjs
 * Focused view of reconciliation entries with basic filters.
 */
const fs = require('fs');
const path = require('path');

const reconPath = path.join(__dirname, '..', 'logs', 'reconciliation.log');

function tail(filePath, limit = 200) {
    if (!fs.existsSync(filePath)) return [];
    const lines = fs.readFileSync(filePath, 'utf8').trim().split('\n');
    return lines.slice(-limit).map(l => {
        try { return JSON.parse(l); } catch { return { raw: l }; }
    });
}

function main() {
    const recon = tail(reconPath, 200);
    if (recon.length === 0) {
        console.log('No reconciliation entries.');
        return;
    }

    const failed = recon.filter(r => !(r.outcome?.success || r.outcome?.data?.success));
    const shadow = recon.filter(r => r.intent?.mode === 'shadow');
    const live = recon.filter(r => r.intent?.mode === 'live');

    console.log(`Total: ${recon.length} | Failed: ${failed.length} | Shadow: ${shadow.length} | Live: ${live.length}`);
    console.log('\nRecent Failed (up to 10):');
    failed.slice(-10).forEach(r => console.log(JSON.stringify(r)));

    console.log('\nRecent Shadow (up to 10):');
    shadow.slice(-10).forEach(r => console.log(JSON.stringify(r)));

    console.log('\nRecent Live (up to 10):');
    live.slice(-10).forEach(r => console.log(JSON.stringify(r)));
}

main();
