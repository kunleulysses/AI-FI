import { db } from '../../db';
// In a real app, we'd store daily usage in a DB table. 
// For this implementation, we'll use an in-memory store that resets on restart, 
// but structure it to be easily swappable for Redis/DB.

export class BudgetService {
    private dailyLimitUSD = 5.00;
    private currentSpendUSD = 0.00;
    private lastReset = Date.now();

    // Estimated costs per unit
    private readonly COST_PER_IMAGE = 0.04; // Standard Imagen pricing
    private readonly COST_PER_VIDEO = 0.10; // Estimated
    private readonly COST_PER_MESH = 0.10;  // Estimated

    constructor() {
        console.log(`[BudgetService] 💰 Initialized with daily limit: $${this.dailyLimitUSD.toFixed(2)}`);
    }

    checkBudget(type: 'image' | 'video' | 'mesh'): boolean {
        this.resetIfNewDay();
        const cost = this.getCost(type);

        if (this.currentSpendUSD + cost > this.dailyLimitUSD) {
            console.warn(`[BudgetService] 🛑 Budget exceeded! Spend: $${this.currentSpendUSD.toFixed(2)}, Cost: $${cost.toFixed(2)}, Limit: $${this.dailyLimitUSD.toFixed(2)}`);
            return false;
        }
        return true;
    }

    recordSpend(type: 'image' | 'video' | 'mesh') {
        this.resetIfNewDay();
        const cost = this.getCost(type);
        this.currentSpendUSD += cost;
        console.log(`[BudgetService] 💸 Recorded spend: $${cost.toFixed(2)}. Total today: $${this.currentSpendUSD.toFixed(2)} / $${this.dailyLimitUSD.toFixed(2)}`);
    }

    private getCost(type: 'image' | 'video' | 'mesh'): number {
        switch (type) {
            case 'image': return this.COST_PER_IMAGE;
            case 'video': return this.COST_PER_VIDEO;
            case 'mesh': return this.COST_PER_MESH;
            default: return 0;
        }
    }

    private resetIfNewDay() {
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;
        if (now - this.lastReset > oneDay) {
            console.log('[BudgetService] 📅 New day! Resetting budget.');
            this.currentSpendUSD = 0;
            this.lastReset = now;
        }
    }
}

export const budgetService = new BudgetService();
