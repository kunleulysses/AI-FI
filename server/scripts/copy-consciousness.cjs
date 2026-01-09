const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../consciousness');
const destDir = path.resolve(__dirname, '../../dist/consciousness');
const extraDirs = [
    { src: path.resolve(__dirname, '../metrics'), dest: path.resolve(__dirname, '../../dist/metrics') }
];
const extraFiles = [
    { src: path.resolve(__dirname, '../persistenceShutdown.cjs'), dest: path.resolve(__dirname, '../../dist/persistenceShutdown.cjs') }
];

if (fs.existsSync(destDir)) {
    fs.rmSync(destDir, { recursive: true, force: true });
}
fs.mkdirSync(destDir, { recursive: true });

function copyRecursive(src, dest) {
    const stats = fs.statSync(src);
    if (stats.isDirectory()) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest);
        }
        fs.readdirSync(src).forEach(childItemName => {
            if (childItemName === 'generated') return; // Skip generated
            copyRecursive(path.join(src, childItemName), path.join(dest, childItemName));
        });
    } else {
        if (src.endsWith('.cjs') || src.endsWith('.js') || src.endsWith('.json')) {
            fs.copyFileSync(src, dest);
        }
    }
}

console.log(`Copying modules from ${srcDir} to ${destDir}...`);
copyRecursive(srcDir, destDir);
extraDirs.forEach(({ src, dest }) => {
    if (fs.existsSync(src)) {
        copyRecursive(src, dest);
    }
});
extraFiles.forEach(({ src, dest }) => {
    if (fs.existsSync(src)) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
    }
});
console.log('Copy complete.');
