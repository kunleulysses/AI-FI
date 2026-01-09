
const http = require('http');

const data = JSON.stringify({
    companyName: "Google",
    website: "https://www.google.com/about/company/",
    mainContact: "Sundar Pichai",
    meetingGoal: "Discuss AI partnership",
    notes: "Focus on Gemini integration.",
    userEmail: "test@example.com"
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/meeting-prep',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

console.log('Testing Meeting Prep with Real URL (Google About Page)...');

const req = http.request(options, (res) => {
    let responseData = '';

    res.on('data', (chunk) => {
        responseData += chunk;
    });

    res.on('end', () => {
        console.log('Status Code:', res.statusCode);
        try {
            const json = JSON.parse(responseData);
            console.log('Response:', JSON.stringify(json, null, 2));
            if (res.statusCode === 200 && json.success) {
                console.log('✅ TEST PASSED: Briefing generated with augmented context.');
            } else {
                console.error('❌ TEST FAILED: API Error');
            }
        } catch (e) {
            console.error('❌ TEST FAILED: Invalid JSON response', responseData);
        }
    });
});

req.on('error', (error) => {
    console.error('❌ TEST FAILED: Request error', error);
});

req.write(data);
req.end();
