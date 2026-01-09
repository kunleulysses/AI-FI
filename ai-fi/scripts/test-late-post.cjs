const axios = require('axios');

const API_KEY = process.env.LATE_API_KEY || 'sk_14adfc50491fcfb28fb9679d227fb7e04d2fefb4ab22c7b3489f51af97ad41e8';
const ACCOUNT_ID = '69412386f43160a0bc99b851'; // From logs
const BASE_URL = 'https://getlate.dev/api/v1';

const URLS = [
    "https://qf6opyldarrjw0lj.public.blob.vercel-storage.com/1765878160417_3im4jqbwykl.png",
    "https://qf6opyldarrjw0lj.public.blob.vercel-storage.com/1765878161608_g01brgodnnh.png",
    "https://qf6opyldarrjw0lj.public.blob.vercel-storage.com/1765878162821_hi0i4l51fdj.png"
];

async function testPost(urls, isCarousel = true) {
    console.log(`\n🧪 Testing Post (Carousel=${isCarousel})...`);

    // For manual URL usage in Late API, we pass the URL directly in mediaItems?
    // Based on previous debugging, the 'upload' returns { files: [ { url: ... } ] }
    // We are trying to determine if passing these URLs directly works.

    const payload = {
        content: "Test Post Debug",
        platforms: [{ platform: 'instagram', accountId: ACCOUNT_ID }],
        mediaItems: isCarousel ? urls : [urls[0]],
        status: 'published'
    };

    try {
        const response = await axios.post(`${BASE_URL}/posts`, payload, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        });
        console.log(`   ✅ Success! ID: ${response.data._id}`);
    } catch (error) {
        console.error(`   ❌ Failed:`, JSON.stringify(error.response?.data || error.message, null, 2));
    }
}

async function run() {
    // Test 1: Single Image
    await testPost(URLS, false);

    // Test 2: Carousel
    // await testPost(URLS, true);
}

run();
