const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:8081');

ws.on('open', () => {
    console.log('Connected to AION Server');

    // Wait for welcome message
    ws.once('message', (data) => {
        const welcome = JSON.parse(data);
        console.log('Received WELCOME:', welcome.type);

        if (welcome.payload.world && welcome.payload.world.nodes.length > 0) {
            const nodeId = welcome.payload.world.nodes[0].id;
            console.log(`Requesting details for node: ${nodeId}`);

            ws.send(JSON.stringify({
                type: 'FETCH_NODE_DETAILS',
                payload: { nodeId }
            }));

            ws.on('message', (detailsData) => {
                const details = JSON.parse(detailsData);
                console.log('Received Message Type:', details.type);

                if (details.type === 'NODE_DETAILS') {
                    console.log('Payload:', JSON.stringify(details.payload, null, 2));
                    if (details.payload.nodeId === nodeId) {
                        console.log('✅ Verification SUCCESS: Node details received.');
                        ws.close();
                        process.exit(0);
                    } else {
                        console.log('❌ Verification FAILED: Node ID mismatch.');
                        ws.close();
                        process.exit(1);
                    }
                }
                // Ignore other messages like STATE_UPDATE
            });
        } else {
            console.log('❌ Verification FAILED: No nodes in world.');
            ws.close();
            process.exit(1);
        }
    });
});

ws.on('error', (err) => {
    console.error('WebSocket Error:', err);
    process.exit(1);
});
