const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_KEY = process.env.LATE_API_KEY || 'sk_14adfc50491fcfb28fb9679d227fb7e04d2fefb4ab22c7b3489f51af97ad41e8';
const BASE_URL = 'https://getlate.dev/api/v1';

async function testUpload(fieldName) {
    console.log(`\n🧪 Testing upload with field name: "${fieldName}"...`);
    try {
        const filePath = path.join(__dirname, 'slide_0.png');
        if (!fs.existsSync(filePath)) {
            console.error('❌ slide_0.png not found. Run calling script first.');
            return;
        }

        const form = new FormData();
        form.append(fieldName, fs.createReadStream(filePath)); // Stream is often safer

        const response = await axios.post(`${BASE_URL}/media`, form, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                ...form.getHeaders()
            }
        });

        console.log(`   ✅ Success! ID: ${response.data._id || JSON.stringify(response.data)}`);
        return true;
    } catch (error) {
        console.error(`   ❌ Failed: ${error.response?.data?.error || error.message}`);
        return false;
    }
}

async function run() {
    console.log('🐞 Debugging Late API Upload...');

    // Test 1: 'file' (Standard)
    let success = await testUpload('file');

    // Test 2: 'media' (Common alternative)
    if (!success) success = await testUpload('media');

    // Test 3: 'image'
    if (!success) success = await testUpload('image');
}

run();
