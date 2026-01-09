#!/usr/bin/env node
/**
 * ollama-health.cjs
 * Simple health‑check that pings Ollama every minute and logs status.
 */
const fetch = require('node-fetch');

async function check() {
    try {
        const res = await fetch('http://localhost:11434/api/tags');
        const data = await res.json();
        console.log(`[Ollama Health] OK – ${data.models.length} model(s) loaded`);
    } catch (e) {
        console.error('[Ollama Health] FAILED –', e.message);
    }
}

setInterval(check, 60_000);
check();
