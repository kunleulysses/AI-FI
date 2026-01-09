const express = require('express');
const router = express.Router();
const puppeteer = require('puppeteer');

let browser;

async function getBrowser() {
    if (!browser) {
        browser = await puppeteer.launch({
            headless: 'new',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--no-first-run',
                '--no-zygote',
                '--single-process'
            ]
        });
    }
    return browser;
}

router.get('/', async (req, res) => {
    const { url } = req.query;

    if (!url) {
        return res.status(400).send('URL is required');
    }

    let page;
    try {
        const decodedUrl = decodeURIComponent(url);

        // Basic validation
        if (!decodedUrl.startsWith('http')) {
            return res.status(400).send('Invalid URL protocol');
        }

        const browserInstance = await getBrowser();
        page = await browserInstance.newPage();

        // Set viewport to standard desktop
        await page.setViewport({ width: 1440, height: 900 });

        // Navigate with timeout
        await page.goto(decodedUrl, {
            waitUntil: 'networkidle2',
            timeout: 15000
        });

        // Capture screenshot
        const screenshotBuffer = await page.screenshot({
            type: 'jpeg',
            quality: 80,
            fullPage: false
        });

        res.set('Content-Type', 'image/jpeg');
        res.set('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
        res.send(screenshotBuffer);

    } catch (error) {
        console.error(`[Screenshot] Failed for ${url}:`, error.message);
        // Return a generic error image or status
        res.status(500).send('Screenshot failed');
    } finally {
        if (page) {
            await page.close().catch(() => { });
        }
    }
});

module.exports = router;
