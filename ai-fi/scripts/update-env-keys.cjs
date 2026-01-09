const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '../../.env');
let content = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';

const updates = {
    SAMBANOVA_API_KEY: 'de6baa49-8b6c-4fed-a941-eab0abb86d65',
    CEREBRAS_API_KEY: 'csk-2wxrknyhcv8kyc8rrm9xpfmfn92c3283jkmkwpfnrddd83ww',
    REPLICATE_API_TOKEN: 'r8_Da35tdyXQtTORjctADt9YNnsbf1bn810atlnq'
};

for (const [key, value] of Object.entries(updates)) {
    const regex = new RegExp(`^${key}=.*`, 'm');
    if (content.match(regex)) {
        content = content.replace(regex, `${key}=${value}`);
    } else {
        content += `\n${key}=${value}`;
    }
}

fs.writeFileSync(envPath, content.trim() + '\n');
console.log('✅ .env updated with Cerebras, SambaNova, and fresh Replicate keys.');
