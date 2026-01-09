class GameEngine {
    constructor() {
        this.running = false;
        this.lastTime = 0;
        this.timeDilation = 1.0;
        this.currentBreath = 'neutral';
        this.currentBreathIntensity = 0;
        this.tickRate = 1000 / 60; // 60 FPS target for server logic
    }

    start(callback) {
        this.running = true;
        this.lastTime = Date.now();

        const loop = () => {
            if (!this.running) return;

            const now = Date.now();
            const rawDelta = now - this.lastTime;

            // Apply Time Dilation (The Golden Breath Effect)
            // If dilation > 1, game time moves faster than real time
            const gameDelta = rawDelta * this.timeDilation;

            if (rawDelta >= this.tickRate) {
                callback(gameDelta);
                this.lastTime = now;
            }

            // Use setImmediate for server-side loop to not block I/O
            const delay = Math.max(1, this.tickRate - (Date.now() - this.lastTime)); setTimeout(loop, delay);
        };

        loop();
    }

    stop() {
        this.running = false;
    }

    setTimeDilation(factor) {
        this.timeDilation = factor;
    }
}

module.exports = GameEngine;
