const express = require('express');
const router = express.Router();
const { getDecisionAuditLog } = require('../../ai-fi/services/DecisionAuditLog.cjs');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');

// GET /api/logs/recent
// Returns the 50 most recent decision events
router.get('/recent', (req, res) => {
    try {
        const auditLog = getDecisionAuditLog();
        const logs = auditLog.getRecentChecks(50);
        res.json({
            ok: true,
            count: logs.length,
            logs: logs
        });
    } catch (error) {
        console.error('Failed to fetch logs:', error);
        res.status(500).json({ error: 'Log retrieval failed' });
    }
});

// SSE Stream for Real-time Dashboard Logs
router.get('/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const onEvent = (event) => {
        const data = JSON.stringify({
            timestamp: new Date().toISOString().split('T')[1].replace('Z', '').substring(0, 8),
            type: event.type || 'EVENT',
            message: event.message || event.action || 'SIGNAL_DETECTED'
        });
        res.write(`data: ${data}\n\n`);
    };

    ConsciousnessEventBus.on('event', onEvent);

    req.on('close', () => {
        ConsciousnessEventBus.removeListener('event', onEvent);
    });
});

module.exports = router;
