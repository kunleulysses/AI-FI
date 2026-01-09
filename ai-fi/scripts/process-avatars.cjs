const fs = require('fs');
const path = require('path');
const axios = require('axios');
const InstagramBridge = require('../services/InstagramBridge.cjs');

// User Provided IDs
const COFOUNDER_1_ID = '10nCJxZZi-n3vy1aBatgpLKRxZP8l1uU1';
const COFOUNDER_2_ID = '1VV9SjHk0jydgx6CKl2hu-Ad0_UZmFYIP';

async function downloadAndHost(id, name) {
    console.log(`\n🔄 Processing ${name} (` + id + `)...`);

    // 1. Download from Google Drive
    const driveUrl = `https://drive.google.com/uc?export=download&id=${id}`;
    const localPath = path.join(__dirname, `${name}.png`); // Assuming PNG/JPG, saving as binary

    try {
        const response = await axios({
            url: driveUrl,
            method: 'GET',
            responseType: 'arraybuffer'
        });

        fs.writeFileSync(localPath, response.data);
        console.log(`   ⬇️ Downloaded ${response.data.length} bytes.`);

        // 2. Upload to Late API
        console.log(`   ⬆️ Uploading to Late API...`);
        const mediaData = await InstagramBridge.uploadMedia(response.data, `${name}.png`);

        if (mediaData && mediaData.url) {
            console.log(`   ✅ SUCCESS: ${mediaData.url}`);
            return mediaData.url;
        } else {
            console.error('   ❌ Upload failed, no URL returned.');
        }

    } catch (e) {
        console.error(`   ❌ Error: ${e.message}`);
    }
}

async function run() {
    console.log('🚀 Starting Avatar Processing...');

    // Note: Assuming Co-founder 1 is "USER" (You) and Co-founder 2 is "COFOUNDER" 
    // based on the request order, or we can just label them 1 and 2.
    // The user said: "cofoounder 1" and "Co-founder 2".
    // I will map:
    // USER = Co-founder 1 (Assuming this is "You")
    // COFOUNDER = Co-founder 2

    const url1 = await downloadAndHost(COFOUNDER_1_ID, 'avatar_user');
    const url2 = await downloadAndHost(COFOUNDER_2_ID, 'avatar_cofounder');

    console.log('\n📋 FINAL CONFIGURATION URLS:');
    console.log(`USER_AVATAR_URL='${url1}'`);
    console.log(`COFOUNDER_AVATAR_URL='${url2}'`);
}

run();
