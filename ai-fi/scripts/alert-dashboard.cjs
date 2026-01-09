#!/usr/bin/env node
/**
 * alert-dashboard.cjs
 * Summarizes recent alerts and reconciliation entries for quick triage.
 */
const fs = require('fs');
const path = require('path');

const alertPath = path.join(__dirname, '..', 'logs', 'alerts.log');
const reconPath = path.join(__dirname, '..', 'logs', 'reconciliation.log');

function tailFile(filePath, limit = 50) {
    if (!fs.existsSync(filePath)) return [];
    const lines = fs.readFileSync(filePath, 'utf8').trim().split('\n');
    return lines.slice(-limit).map(l => {
        try { return JSON.parse(l); } catch { return { raw: l }; }
    });
}

function summarizeAlerts(entries) {
    const buckets = {};
    for (const e of entries) {
        const key = e.message || 'unknown';
        buckets[key] = (buckets[key] || 0) + 1;
    }
    return buckets;
}

function summarizeRecon(entries) {
    const totals = { success: 0, failed: 0 };
    for (const e of entries) {
        const ok = e.outcome?.success || (e.outcome?.data?.success);
        if (ok) totals.success++;
        else totals.failed++;
    }
    return totals;
}

function main() {
    const alerts = tailFile(alertPath, 100);
    const recon = tailFile(reconPath, 100);

    console.log('=== Alerts (last 100) ===');
    if (alerts.length === 0) console.log('None');
    else {
        const summary = summarizeAlerts(alerts);
        Object.entries(summary).forEach(([msg, count]) => {
            console.log(`- ${msg}: ${count}`);
        });
        console.log('\nRecent Alerts:');
        alerts.slice(-10).forEach(a => console.log(JSON.stringify(a)));
    }

    console.log('\n=== Reconciliation (last 100) ===');
    if (recon.length === 0) console.log('None');
    else {
        const summary = summarizeRecon(recon);
        console.log(`Success: ${summary.success} | Failed: ${summary.failed}`);
        console.log('\nRecent Recon:');
        recon.slice(-10).forEach(r => console.log(JSON.stringify(r)));
    }
}

main();
