const AIFiDaemon = require('./ai-fi-daemon.cjs');

(async () => {
    console.log('Starting debug initialization...');
    try {
        const daemon = new AIFiDaemon({ interactiveMode: true });
        await daemon.initialize();
        console.log('Daemon initialized successfully!');

        console.log('Testing chat...');
        const result = await daemon.processCommand('Hello debug');
        console.log('Chat result:', result);

        await daemon.shutdown();
    } catch (error) {
        console.error('Daemon initialization failed:', error);
        if (error.cause) console.error('Cause:', error.cause);
        process.exit(1);
    }
})();
