#!/usr/bin/env node

/**
 * list-waitlist.cjs
 * 
 * Simply parses the email-memory.json file and prints
 * the list of "known" contacts (waitlist signups).
 */

const fs = require('fs');
const path = require('path');

const MEMORY_FILE = path.join(__dirname, '../data/email-memory.json');

function listWaitlist() {
    console.log('\n📋 AI-Fi Waitlist & Contact Registry');
    console.log('===================================\n');

    if (!fs.existsSync(MEMORY_FILE)) {
        console.log('❌ No memory file found at:', MEMORY_FILE);
        console.log('   (This is normal if no one has signed up yet)');
        return;
    }

    try {
        const raw = fs.readFileSync(MEMORY_FILE, 'utf8');
        const data = JSON.parse(raw);

        // Handle both structure types (legacy flat or unified object)
        const conversations = data.conversations || {};
        const metadata = data.metadata || {};

        // Unique emails are keys in either object
        const allEmails = new Set([...Object.keys(conversations), ...Object.keys(metadata)]);

        if (allEmails.size === 0) {
            console.log('📭 Registry is empty.');
            return;
        }

        const list = [];

        allEmails.forEach(email => {
            const name = metadata[email]?.name || 'Unknown';
            const history = conversations[email] || [];
            const lastInteraction = history.length > 0 ? history[history.length - 1].timestamp : 'N/A';
            const msgCount = history.length;

            list.push({
                email,
                name,
                msgCount,
                lastInteraction
            });
        });

        // Sort by most recent interaction
        list.sort((a, b) => {
            if (a.lastInteraction === 'N/A') return 1;
            if (b.lastInteraction === 'N/A') return -1;
            return new Date(b.lastInteraction).getTime() - new Date(a.lastInteraction).getTime();
        });

        // Print table
        console.table(list);

        console.log(`\n✅ Total Contacts: ${list.length}`);
        console.log(`📂 Source: ${MEMORY_FILE}\n`);

    } catch (err) {
        console.error('❌ Failed to read registry:', err.message);
    }
}

listWaitlist();
