/**
 * AI-Fi Real-Time Stream (WebSocket)
 * Powering the "Live" feel of the Digital Headquarters.
 * 
 * STREAMS:
 * - 'heartbeat': The operational tick of the Central Intelligence Orchestrator.
 * - 'thought': Live ideation from the Autonomous Content Engine.
 * - 'alert': Strategic warnings from the Market Grid.
 */

const Orchestrator = require('../core/CentralIntelligenceOrchestrator.cjs');
const ContentEngine = require('../engines/AutonomousContentEngine.cjs'); // Note: This needs the instance, not the class. 
// We will hook into the global Orchestrator events for now.

module.exports = function (io) {
    const aiNamespace = io.of('/ai-fi');

    aiNamespace.on('connection', (socket) => {
        console.log('[WS] Client Connected to Digital HQ');

        // Subscribe to Orchestrator Events
        const onTick = (data) => {
            socket.emit('heartbeat', data);
        };

        const onInsight = (insight) => {
            socket.emit('thought', insight);
        };

        const onAlert = (alert) => {
            socket.emit('alert', alert);
        };

        // Hook listeners
        Orchestrator.on('system:tick', onTick);
        Orchestrator.on('insight', onInsight);
        Orchestrator.on('alert', onAlert);

        // Cleanup
        socket.on('disconnect', () => {
            console.log('[WS] Client Disconnected');
            Orchestrator.removeListener('system:tick', onTick);
            Orchestrator.removeListener('insight', onInsight);
            Orchestrator.removeListener('alert', onAlert);
        });
    });
};
