
import * as cheerio from 'cheerio';

async function test() {
    console.log("Testing DDG Lite (GET)...");
    const query = "Logistics companies in Chicago";

    const url = `https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(query)}`;

    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
        }
    });

    console.log("Status:", res.status);
    console.log("Final URL:", res.url);

    const html = await res.text();
    console.log("HTML Length:", html.length);
    console.log("Snippet:", html.substring(0, 500));

    const $ = cheerio.load(html);

    // Dump all links
    console.log("--- LITE LINKS ---");
    let count = 0;
    $('a').each((i, el) => {
        const href = $(el).attr('href');
        if (href && !href.includes('/lite/') && !href.includes('google') && !href.includes('search')) {
            console.log($(el).attr('class'), href);
            count++;
        }
    });
    console.log(`Found ${count} external links.`);
}

test().catch(console.error);
