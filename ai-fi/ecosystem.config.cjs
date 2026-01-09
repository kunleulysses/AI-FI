module.exports = {
    apps: [
        {
            name: 'ai-fi-backend',
            script: 'server/index.cjs',
            cwd: '/opt/featherweight/FlappyJournal',
            env: {
                NODE_ENV: 'production',
                PORT: 3000
            }
        },
        {
            name: 'ai-fi-frontend',
            script: 'npm',
            args: 'run dev -- -p 5175',
            cwd: '/opt/featherweight/FlappyJournal/client/ai-fi',
            env: {
                PORT: 5175
            }
        },
        {
            name: 'ai-fi-worker',
            script: 'ai-fi/worker.cjs',
            cwd: '/opt/featherweight/FlappyJournal',
            env: {
                NODE_ENV: 'production'
            }
        }
    ]
};
