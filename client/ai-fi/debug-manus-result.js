
const fs = require('fs');

async function main() {
    const taskId = 'dWnnRJc3V3FkYNTUNfgpS6';
    const apiKey = 'sk-E994xtpayUEGkeiW9D6VfMa8GfD4DHYPG5-Sb6RJ4GSngFYh6jLKCUaJ1TGEZlRAWq6iYxx8n3hewuorRwD4aHmZ9rCN';

    console.log(`Fetching task ${taskId}...`);

    const response = await fetch(`https://api.manus.ai/v1/tasks/${taskId}`, {
        headers: { 'API_KEY': apiKey }
    });

    const data = await response.json();

    fs.writeFileSync('manus_debug_dump.json', JSON.stringify(data, null, 2));
    console.log("Dumped to manus_debug_dump.json");

    // Print top level keys
    console.log("Keys:", Object.keys(data));
}

main();
