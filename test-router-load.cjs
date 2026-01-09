try {
    const router = require('./ai-fi/api/router.cjs');
    console.log('Router loaded successfully');
} catch (error) {
    console.error('Failed to load router:', error);
    process.exit(1);
}
