const WebSocket = require('ws');
const http = require('http');

// 1. Connect as Client
const ws = new WebSocket('ws://localhost:8081');

function post(path, data) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify(data);
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(body));
                } catch (e) {
                    reject(e);
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(postData);
        req.end();
    });
}

ws.on('open', async () => {
    console.log('Connected to AION Server');

    try {
        // Create fragments
        const f1 = await post('/api/aion/fragments', { name: 'Seed A', target: 'gravity', delta: 0.1 });
        const f2 = await post('/api/aion/fragments', { name: 'Seed B', target: 'gravity', delta: 0.1 });

        console.log('Created fragments:', f1.fragment.id, f2.fragment.id);

        // Combine
        console.log('Combining fragments...');
        await post('/api/aion/fragments/combine', {
            ids: [f1.fragment.id, f2.fragment.id],
            apply: true
        });

    } catch (e) {
        console.error('API Error:', e.message);
    }
});

ws.on('message', (data) => {
    const msg = JSON.parse(data);
    if (msg.type === 'CODE_PATCH') {
        console.log('Received CODE_PATCH');
        if (msg.payload.visualMutation) {
            console.log('✅ Verification SUCCESS: Received Visual Mutation');
            console.log('Type:', msg.payload.visualMutation.type);
            console.log('Code:', msg.payload.visualMutation.code);
            ws.close();
            process.exit(0);
        } else {
            console.log('❌ Verification FAILED: No visual mutation in patch');
            ws.close();
            process.exit(1);
        }
    }
});

setTimeout(() => {
    console.log('Timeout waiting for patch');
    process.exit(1);
}, 5000);
