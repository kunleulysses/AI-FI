"use strict";
/**
 * Kairos Time Engine
 * Inspired by Agnes Denes & BJ Klock: "Time as a living rhythm (Kairos) vs. linear metric (Chronos)."
 *
 * This module implements:
 * 1. The "Golden Breath" Cycle: A time unit based on Phi (approx 5.236s).
 * 2. Time Dilation: Stretching/contracting time based on narrative intensity.
 * 3. Event Synchronization: Aligning events to the "breath" for organic flow.
 */
const { EventEmitter } = require('events');
const eventBus = require('../ConsciousnessEventBus.cjs');
class KairosTimeEngine extends EventEmitter {
    constructor() {
        super();
        this.name = 'KairosTimeEngine';
        this.goldenRatio = 1.618033988749895;
        // The Golden Breath: φ^3 seconds approx (or φ^2 depending on interpretation)
        // Let's use φ^2 meters -> seconds mapping metaphor ~ 2.618s * 2 = 5.236s
        this.baseBreathDuration = 5236; // ms
        this.state = {
            currentBreath: 0,
            phase: 'exhale', // start so the first tick becomes inhale
            dilationFactor: 1.0, // 1.0 = normal, >1.0 = slow motion (richer), <1.0 = fast
            intensity: 0.5 // Narrative intensity (0-1)
        };
        this.timer = null;
        this.isRunning = false;
        this.initialize();
    }
    initialize() {
        console.log('⏳ Initializing Kairos Time Engine (The Golden Breath)...');
        this.startGoldenBreath();
    }
    startGoldenBreath() {
        this.isRunning = true;
        this.tickBreath();
    }
    tickBreath() {
        if (!this.isRunning)
            return;
        // Calculate current breath duration based on dilation
        const duration = this.baseBreathDuration * this.state.dilationFactor;
        // Break breath into 4 phases (Box breathing / Prana style but Phi-scaled)
        // Inhale (1), Hold (phi-1), Exhale (1), Hold (phi-1)? 
        // Let's simplify: The tick represents one full cycle.
        this.state.currentBreath++;
        // Alternate between inhale and exhale for downstream systems
        this.state.phase = this.state.phase === 'inhale' ? 'exhale' : 'inhale';
        // Give each breath a living amplitude (0.2 - 1.0 range)
        const rawWave = 0.5 + (0.5 * Math.sin(this.state.currentBreath * 0.618));
        this.state.intensity = Math.max(0.2, Math.min(1, rawWave));
        // Emit the Breath Event
        const breathPayload = {
            breath: this.state.currentBreath,
            duration: duration,
            dilation: this.state.dilationFactor,
            intensity: this.state.intensity,
            phase: this.state.phase,
            timestamp: Date.now()
        };
        eventBus.emit('kairos:breath', breathPayload);
        // Also emit explicit inhale/exhale hooks for subsystems like AION
        if (this.state.phase === 'inhale') {
            eventBus.emit('kairos:breath:inhale', this.state.intensity, breathPayload);
        }
        else {
            eventBus.emit('kairos:breath:exhale', this.state.intensity, breathPayload);
        }
        // Log the heartbeat (subtle)
        // console.log(`🌬️ Golden Breath #${this.state.currentBreath} (Dilation: ${this.state.dilationFactor.toFixed(2)})`);
        // Schedule next breath
        this.timer = setTimeout(() => this.tickBreath(), duration);
    }
    /**
     * Modulate Time Dilation based on "Intensity".
     * "The present is not a point, but a duration we experience."
     * High intensity = Time stretches (Dilation > 1) to allow more processing/experience.
     */
    setNarrativeIntensity(intensity) {
        this.state.intensity = Math.max(0, Math.min(1, intensity));
        // Map intensity to dilation
        // Low intensity (0) -> 1.0 (Normal flow)
        // High intensity (1) -> 2.0 (Slow, deep time)
        // Or maybe high intensity speeds up? 
        // Agnes Denes: "Time field stretches during important moments." -> Slower clock ticks relative to real time?
        // Actually, if the game loop is tied to breath, slowing the breath makes the game "slower" and "calmer".
        // But if we want "bullet time" (more actions per second), we might want the opposite.
        // Let's interpret: "Richness" means we slow down the *passage* of world-time so the player can absorb more.
        this.state.dilationFactor = 1.0 + (this.state.intensity * 0.618); // Max dilation ~1.618
        eventBus.emit('kairos:dilation_change', { factor: this.state.dilationFactor });
    }
    /**
     * Schedule an event to occur on the next "Exhale" (Release point).
     * "Events schedule on meaningful intervals."
     */
    scheduleOnBreath(callback) {
        // For simulation, we just queue it for the next breath tick
        this.once('kairos:breath', callback);
    }
    /**
     * Get the current "Kairos Timestamp".
     * Not a date, but a measure of "Breaths since awakening".
     */
    getKairosTime() {
        return {
            breaths: this.state.currentBreath,
            phase: this.calculatePhase(),
            coherence: this.calculateCoherence()
        };
    }
    calculatePhase() {
        // Simulate phase within the breath based on time elapsed (mock)
        return this.state.phase;
    }
    calculateCoherence() {
        // Coherence is high when dilation matches intensity
        return 1.0 - Math.abs(this.state.dilationFactor - (1.0 + this.state.intensity * 0.618));
    }
    stop() {
        this.isRunning = false;
        if (this.timer)
            clearTimeout(this.timer);
    }
}
module.exports = KairosTimeEngine;
