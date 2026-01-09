const express = require('express');
const router = express.Router();
const path = require('path');

// Dynamically require the service to avoid path issues relative to this file
// server/routes/analyze.cjs -> needs to reach ../../ai-fi/services/AnalysisService.cjs
const servicePath = path.resolve(__dirname, '../../ai-fi/services/AnalysisService.cjs');

router.post('/business', async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'URL is required' });

    const fs = require('fs');

    try {
        fs.appendFileSync('debug_analyze.log', `[${new Date().toISOString()}] Request received for ${url}\n`);

        console.log(`[AnalyzeRoute] Triggering Deep Analysis for: ${url}`);
        const AnalysisService = require(servicePath);
        fs.appendFileSync('debug_analyze.log', `[${new Date().toISOString()}] Service loaded\n`);

        const report = await AnalysisService.runDeepAnalysis(url);
        fs.appendFileSync('debug_analyze.log', `[${new Date().toISOString()}] Analysis success\n`);

        res.json(report);
    } catch (error) {
        fs.appendFileSync('debug_analyze.log', `[${new Date().toISOString()}] ERROR: ${error.stack}\n`);
        console.error('[AnalyzeRoute] Analysis failed:', error);
        // Return 200 with error to distinguish from global handler
        res.status(200).json({ status: 'error_caught', error: error.message, stack: error.stack });
    }
});

module.exports = router;
