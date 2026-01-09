const AnalysisService = require('../ai-fi/services/AnalysisService.cjs');

(async () => {
    try {
        console.log("Running Deep Analysis on Shakawear...");
        const result = await AnalysisService.runDeepAnalysis('https://shakawear.com');
        console.log("SUCCESS:", JSON.stringify(result, null, 2));
    } catch (error) {
        console.error("CRASH DETECTED:");
        console.error(error);
        if (error.response) {
            console.error("Response Body:", error.response.body);
        }
    }
})();
