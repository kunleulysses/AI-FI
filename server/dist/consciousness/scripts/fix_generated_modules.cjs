"use strict";
const fs = require('fs');
const path = require('path');
const generatedDir = path.resolve(__dirname, '../generated');
if (!fs.existsSync(generatedDir)) {
    console.error('Generated directory not found:', generatedDir);
    process.exit(1);
}
const files = fs.readdirSync(generatedDir);
let fixedCount = 0;
files.forEach(file => {
    if (!file.endsWith('.cjs') && !file.endsWith('.js'))
        return;
    const filePath = path.join(generatedDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    // Remove Markdown code block markers at the start
    if (content.trim().startsWith('```javascript') || content.trim().startsWith('```')) {
        content = content.replace(/^```javascript\s*/, '').replace(/^```\s*/, '');
        modified = true;
    }
    // Remove Markdown code block markers at the end
    if (content.trim().endsWith('```')) {
        content = content.replace(/```\s*$/, '');
        modified = true;
    }
    // Uncomment module.exports if it's commented out
    if (content.includes('// module.exports =') || content.includes('//module.exports =')) {
        content = content.replace(/\/\/ ?module.exports =/g, 'module.exports =');
        modified = true;
    }
    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Fixed: ${file}`);
        fixedCount++;
    }
});
console.log(`\nTotal files fixed: ${fixedCount}`);
