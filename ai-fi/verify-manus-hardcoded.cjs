const fetch = require('node-fetch');

async function test() {
    const key = 'sk-E994xtpayUEGkeiW9D6VfMa8GfD4DHYPG5-Sb6RJ4GSngFYh6jLKCUaJ1TGEZlRAWq6iYxx8n3hewuorRwD4aHmZ9rCN';
    const body = JSON.stringify({ prompt: "Test Connection", mode: "autonomous" });

    // Matrix of possibilities
    const endpoints = [
        'https://api.manus.im/v1/tasks',
        'https://api.manus.ai/v1/tasks',
        'https://api.manus.im/v1/agent/tasks'
    ];

    const headerStyles = [
        { name: 'Header: API_KEY', h: { 'API_KEY': key } },
        { name: 'Header: api_key', h: { 'api_key': key } },
        { name: 'Header: X-API-KEY', h: { 'X-API-KEY': key } },
        { name: 'Auth: Bearer', h: { 'Authorization': `Bearer ${key}` } }
    ];

    console.log('🧪 Testing Manus Connection Matrix...');

    for (const url of endpoints) {
        console.log(`\n🌐 Endpoint: ${url}`);
        for (const style of headerStyles) {
            process.stdout.write(`   Trying ${style.name}... `);
            try {
                const controller = new AbortController();
                const timeout = setTimeout(() => controller.abort(), 5000);

                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', ...style.h },
                    body,
                    signal: controller.signal
                });
                clearTimeout(timeout);

                const text = await res.text();

                if (res.ok) {
                    console.log('✅ SUCCESS!');
                    console.log('   Response:', text.substring(0, 500));
                    return; // Found it!
                } else {
                    if (res.status === 400) {
                        process.stdout.write('❌ 400 (Bad Request) - Body: ' + text + '\n');
                    } else if (res.status === 404) process.stdout.write('❌ 404 (Bad Endpoint)\n');
                    else if (res.status === 401) process.stdout.write('❌ 401 (Bad Auth)\n');
                    else process.stdout.write(`❌ ${res.status}\n`);
                }
            } catch (e) {
                process.stdout.write(`❌ Err: ${e.message}\n`);
            }
        }
    }
    console.log('\n❌ All attempts failed.');
}

test();
