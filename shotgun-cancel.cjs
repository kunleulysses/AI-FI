const PublicClient = require('./ai-fi/services/PublicClient.cjs');

const CANDIDATE_IDS = [
    "06b88925-d8f8-4109-b6e3-7014b463f8d4",
    "bc3f52fc-98f0-4b98-99d8-b5f55594e432",
    "7a8fe030-02bb-4f72-97ac-3f9dec4972f2",
    "b7603bab-736d-48e3-8e76-8aea487f308f",
    "a9177fd2-c518-4d0c-9ea5-d9b7dceba3cd",
    "fb4d56d4-304c-427a-b4d0-4db5b940e076",
    "a9c525b0-b04a-47e1-89c9-43c5346ab873",
    "aa35f02b-e879-423a-a46b-0b2b76d699eb",
    "e30b82bb-fe1f-4362-9c9e-50f4bd552a11",
    "f91c140f-0e7c-4ac1-afec-8972a7396baa",
    "5a8cc418-41ca-4bdb-9919-fe4c6e32f232",
    "bb84a780-e0be-4c65-8f69-19c3e12d67fc",
    "85087d5f-10af-4b19-baee-d8e82e61def6",
    "10070b9f-005e-4b46-b41c-28506dfc98a2",
    "26a99227-f72b-4c84-aec3-ebc8f7bbed4b",
    "af582b76-bed6-4a63-821a-3e8420e61d2c",
    "4af614b8-64b2-4332-ae09-a93105287138",
    "eae5d3d9-ce2e-4a38-bfad-5dde983d724a",
    "6f8cc25b-608d-4aab-b5e1-6cc36867a18e",
    "0c19816d-1b16-4f18-8b71-270fb6d0dec0"
];

async function shotgunCancel() {
    console.log(`🔫 SHOTGUN CANCEL: Attempting to clear ${CANDIDATE_IDS.length} candidate ghost orders...`);

    let cancelled = 0;

    for (const id of CANDIDATE_IDS) {
        try {
            process.stdout.write(`   Targeting ${id.substr(0, 8)}... `);
            const result = await PublicClient.cancelOrder(id);
            console.log('✅ CANCELLED');
            cancelled++;
        } catch (e) {
            if (e.message && e.message.includes("404")) {
                console.log('pass (not found)');
            } else if (e.message && e.message.includes("already in a terminal state")) {
                console.log('pass (already closed)');
            } else {
                console.log(`❌ ERROR: ${e.message}`);
            }
        }
        await new Promise(r => setTimeout(r, 600)); // Rate limit kindness
    }

    console.log(`\n🎉 DONE. Cancelled ${cancelled} orders.`);
}

shotgunCancel();
