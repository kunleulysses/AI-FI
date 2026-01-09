const express = require('express');
const router = express.Router();
const GlobalIntelligenceService = require('../services/GlobalIntelligenceService.cjs');

router.get('/global', async (req, res) => {
    try {
        const briefing = await GlobalIntelligenceService.getGlobalBriefing();
        res.json({
            ok: true,
            briefing
        });
    } catch (error) {
        console.error('[API] Global Briefing failed:', error);
        res.status(500).json({ error: 'Failed to fetch global briefing' });
    }
});

module.exports = router;
