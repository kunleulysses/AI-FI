const AifiInstagramEngine = require('./engines/AifiInstagramEngine.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function triggerManualPost() {
    console.log("🚀 Triggering Manual God Mode Post...");
    try {
        await AifiInstagramEngine.initialize();
        const results = await AifiInstagramEngine.pulse({ force: true });

        console.log("\n📊 Results:");
        results.forEach(r => {
            if (r.success) console.log(`✅ Success (@${r.profile}): Post ID ${r.postId}`);
            else console.log(`❌ Failed (@${r.profile || 'unknown'}): ${r.error || r.reason}`);
        });

    } catch (e) {
        console.error("❌ Fatal Error:", e.message);
    }
}

triggerManualPost();
