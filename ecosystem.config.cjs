module.exports = {
    apps: [
        {
            name: "ai-fi-strategy",
            script: "ai-fi/strategies/DivergenceHunt.cjs",
            cwd: "/opt/featherweight/FlappyJournal",
            instances: 1,
            autorestart: true,
            watch: false,
            max_memory_restart: "1G",
            env: {
                NODE_ENV: "production",
                TRADING_MODE: "LIVE",
                SIGIL_PORT: 5000
            }
        },
        {
            name: "ai-fi-server",
            script: "server/index.cjs",
            cwd: "/opt/featherweight/FlappyJournal",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production",
                SIGIL_PORT: 5000,
                PORT: 5000,
                IS_SERVER: "true",
                SPIRAL_DB_PATH: "/opt/featherweight/FlappyJournal/server/consciousness/data/spiraldb_v2"
            }
        },
        {
            name: "ai-fi-client",
            script: "npm",
            args: "start",
            cwd: "/opt/featherweight/FlappyJournal/client/ai-fi",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production",
                PORT: 3001
            }
        },
        {
            name: "ai-fi-daemon",
            script: "ai-fi/ai-fi-daemon.cjs",
            cwd: "/opt/featherweight/FlappyJournal",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production",
                AIFI_MONITOR_ENABLED: "1",
                ENABLE_CONSCIOUSNESS_OS: "true"
            }
        },
        {
            name: "ai-fi-sovereign",
            script: "ai-fi/launch-bio-fund.cjs",
            cwd: "/opt/featherweight/FlappyJournal",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production",
                SOVEREIGN_MODE: "true"
            }
        },
        {
            name: "ai-fi-lazarus",
            script: "ai-fi/lazarus.cjs",
            cwd: "/opt/featherweight/FlappyJournal",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production"
            }
        }
    ]
};
