const path = require('path');
const ELIZA_DIR = '/opt/featherweight/FlappyJournal/eliza-os';
const ELIZA_MODULES = path.join(ELIZA_DIR, 'node_modules');
const packageName = '@elizaos/plugin-web-search';
const pluginPath = path.join(ELIZA_MODULES, packageName);

try {
    const plugin = require(pluginPath);
    console.log('Plugin Exports:', Object.keys(plugin));

    if (plugin.webSearchPlugin) {
        console.log('webSearchPlugin Actions:', plugin.webSearchPlugin.actions.map(a => a.name));
    } else if (plugin.default && plugin.default.actions) {
        console.log('default Actions:', plugin.default.actions.map(a => a.name));
    } else if (plugin.actions) {
        console.log('Top-level Actions:', plugin.actions.map(a => a.name));
    }
} catch (e) {
    console.error('Failed to load plugin:', e.message);
}
