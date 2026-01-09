import { eventBus } from '../../core/events/EventBus';

export class Resonance {
    private active = false;
    private cooldown = 0;
    private readonly COOLDOWN_TIME = 1.0;
    private readonly FOCUS_COST = 25;

    constructor() { }

    trigger(currentFocus: number): number {
        if (this.cooldown > 0) return 0;
        if (currentFocus < this.FOCUS_COST) {
            // Feedback for not enough focus
            console.log('[Resonance] Not enough focus');
            return 0;
        }

        this.active = true;
        this.cooldown = this.COOLDOWN_TIME;

        // Emit event for FX and Gameplay
        eventBus.emit('player:focus', { active: true, intensity: 1.0 });

        // In the future, this could return a list of revealed entities
        console.log('[Resonance] 🔮 Pulse triggered!');

        return this.FOCUS_COST;
    }

    update(dt: number) {
        if (this.cooldown > 0) {
            this.cooldown -= dt;
        }
        if (this.active && this.cooldown < this.COOLDOWN_TIME - 0.5) {
            this.active = false;
            eventBus.emit('player:focus', { active: false, intensity: 0 });
        }
    }
}
