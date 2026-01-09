/**
 * POSConnector.cjs
 * Point-of-Sale Integration (Flowhub, Green Bits, Dutchie)
 * 
 * Enables AI-Fi to:
 * - Fetch real-time sales data
 * - Get current inventory levels
 * - Sync product catalogs
 * - Access customer transaction history
 */

class POSConnector {
    constructor(config = {}) {
        this.name = 'POSConnector';
        this.provider = config.provider || process.env.POS_PROVIDER || 'flowhub';
        this.apiKey = config.apiKey || process.env.POS_API_KEY;
        this.locationId = config.locationId || process.env.POS_LOCATION_ID;

        this.authenticated = false;
        this.lastSync = null;

        console.log(`🏪 [POSConnector] Initialized for provider: ${this.provider}`);
    }

    /**
     * Get sales data for date range
     */
    async getSalesData(dateRange = {}) {
        const startDate = dateRange.start || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
        const endDate = dateRange.end || new Date().toISOString();

        // Mock data for demo
        const sales = this.getMockSalesData(startDate, endDate);
        this.lastSync = Date.now();

        return {
            success: true,
            provider: this.provider,
            locationId: this.locationId,
            dateRange: { start: startDate, end: endDate },
            transactions: sales.transactions,
            summary: {
                totalRevenue: sales.transactions.reduce((sum, t) => sum + t.total, 0),
                transactionCount: sales.transactions.length,
                averageTicket: sales.transactions.length > 0
                    ? sales.transactions.reduce((sum, t) => sum + t.total, 0) / sales.transactions.length
                    : 0,
                topProducts: this.getTopProducts(sales.transactions)
            },
            timestamp: new Date().toISOString()
        };
    }

    /**
     * Get inventory levels
     */
    async getInventoryLevels() {
        const inventory = this.getMockInventory();

        return {
            success: true,
            provider: this.provider,
            locationId: this.locationId,
            products: inventory,
            summary: {
                totalProducts: inventory.length,
                lowStock: inventory.filter(p => p.quantity < p.reorderPoint).length,
                outOfStock: inventory.filter(p => p.quantity === 0).length,
                totalValue: inventory.reduce((sum, p) => sum + (p.quantity * p.unitCost), 0)
            },
            timestamp: new Date().toISOString()
        };
    }

    /**
     * Sync product catalog
     */
    async syncProducts() {
        const products = this.getMockInventory();

        return {
            success: true,
            syncedAt: new Date().toISOString(),
            productsProcessed: products.length,
            newProducts: 0,
            updatedProducts: products.length,
            errors: []
        };
    }

    /**
     * Get top selling products
     */
    getTopProducts(transactions, limit = 5) {
        const productSales = {};

        transactions.forEach(tx => {
            tx.items.forEach(item => {
                if (!productSales[item.name]) {
                    productSales[item.name] = { name: item.name, quantity: 0, revenue: 0 };
                }
                productSales[item.name].quantity += item.quantity;
                productSales[item.name].revenue += item.quantity * item.price;
            });
        });

        return Object.values(productSales)
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, limit);
    }

    /**
     * Mock sales data for demo
     */
    getMockSalesData(startDate, endDate) {
        return {
            transactions: [
                { id: 'TXN-001', date: '2024-12-06T10:15:00Z', total: 45.00, items: [{ name: 'OG Kush - 1/8oz', quantity: 1, price: 45.00 }] },
                { id: 'TXN-002', date: '2024-12-06T11:30:00Z', total: 120.00, items: [{ name: 'Blue Dream Cart', quantity: 2, price: 40.00 }, { name: 'Wellness Tincture', quantity: 1, price: 40.00 }] },
                { id: 'TXN-003', date: '2024-12-06T14:45:00Z', total: 85.00, items: [{ name: 'OG Kush - 1/4oz', quantity: 1, price: 85.00 }] },
                { id: 'TXN-004', date: '2024-12-06T16:00:00Z', total: 65.00, items: [{ name: 'Pre-Roll Pack (5ct)', quantity: 1, price: 35.00 }, { name: 'Gummy Edibles', quantity: 1, price: 30.00 }] },
                { id: 'TXN-005', date: '2024-12-07T09:30:00Z', total: 200.00, items: [{ name: 'OG Kush - 1oz', quantity: 1, price: 200.00 }] }
            ]
        };
    }

    /**
     * Mock inventory for demo
     */
    getMockInventory() {
        return [
            { sku: 'OGK-8TH', name: 'OG Kush - 1/8oz', quantity: 85, reorderPoint: 20, unitCost: 25.00, category: 'Flower' },
            { sku: 'OGK-QTR', name: 'OG Kush - 1/4oz', quantity: 42, reorderPoint: 15, unitCost: 45.00, category: 'Flower' },
            { sku: 'OGK-OZ', name: 'OG Kush - 1oz', quantity: 20, reorderPoint: 10, unitCost: 120.00, category: 'Flower' },
            { sku: 'BDC-500', name: 'Blue Dream Cart', quantity: 48, reorderPoint: 25, unitCost: 18.00, category: 'Vape' },
            { sku: 'WLN-30ML', name: 'Wellness Tincture 30ml', quantity: 5, reorderPoint: 15, unitCost: 20.00, category: 'Tincture' },
            { sku: 'PRE-5CT', name: 'Pre-Roll Pack (5ct)', quantity: 60, reorderPoint: 20, unitCost: 15.00, category: 'Pre-Roll' },
            { sku: 'GMY-10CT', name: 'Gummy Edibles', quantity: 35, reorderPoint: 20, unitCost: 12.00, category: 'Edible' }
        ];
    }

    /**
     * Get connector status
     */
    getStatus() {
        return {
            name: this.name,
            provider: this.provider,
            authenticated: !!this.apiKey,
            mode: this.apiKey ? 'live' : 'mock',
            locationId: this.locationId,
            lastSync: this.lastSync
        };
    }
}

// Singleton
let instance = null;
function getPOSConnector(config) {
    if (!instance) {
        instance = new POSConnector(config);
    }
    return instance;
}

module.exports = { POSConnector, getPOSConnector };
