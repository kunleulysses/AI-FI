/**
 * MetrcConnector.cjs
 * California Seed-to-Sale Compliance API Integration
 * 
 * Metrc (Marijuana Enforcement Tracking Reporting Compliance) is the 
 * state-mandated cannabis tracking system for California.
 * 
 * This connector enables AI-Fi to:
 * - Authenticate with Metrc API
 * - Fetch real-time inventory data
 * - Report transfers and sales
 * - Generate compliance reports automatically
 */

const https = require('https');

class MetrcConnector {
    constructor(config = {}) {
        this.name = 'MetrcConnector';
        this.baseUrl = config.baseUrl || process.env.METRC_API_URL || 'https://api-ca.metrc.com';
        this.vendorApiKey = config.vendorApiKey || process.env.METRC_VENDOR_API_KEY;
        this.userApiKey = config.userApiKey || process.env.METRC_USER_API_KEY;
        this.licenseNumber = config.licenseNumber || process.env.METRC_LICENSE_NUMBER;

        this.authenticated = false;
        this.lastSync = null;
        this.syncInterval = config.syncInterval || 300000; // 5 minutes

        console.log(`🌿 [MetrcConnector] Initialized for license: ${this.licenseNumber || 'NOT_CONFIGURED'}`);
    }

    /**
     * Get authorization header for Metrc API
     */
    getAuthHeader() {
        if (!this.vendorApiKey || !this.userApiKey) {
            return null;
        }
        const credentials = Buffer.from(`${this.vendorApiKey}:${this.userApiKey}`).toString('base64');
        return `Basic ${credentials}`;
    }

    /**
     * Authenticate with Metrc API
     */
    async authenticate() {
        if (!this.vendorApiKey || !this.userApiKey) {
            console.warn('[MetrcConnector] API keys not configured. Running in MOCK mode.');
            this.authenticated = false;
            return { success: false, mode: 'mock', reason: 'API keys not configured' };
        }

        try {
            // Test authentication by fetching facilities
            const facilities = await this.request('/facilities/v1');
            this.authenticated = true;
            console.log(`✅ [MetrcConnector] Authenticated. ${facilities.length} facilities found.`);
            return { success: true, facilities };
        } catch (error) {
            console.error('[MetrcConnector] Authentication failed:', error.message);
            this.authenticated = false;
            return { success: false, error: error.message };
        }
    }

    /**
     * Make authenticated request to Metrc API
     */
    async request(endpoint, method = 'GET', body = null) {
        const authHeader = this.getAuthHeader();

        // If no auth, return mock data
        if (!authHeader) {
            return this.getMockData(endpoint);
        }

        const url = `${this.baseUrl}${endpoint}`;
        const options = {
            method,
            headers: {
                'Authorization': authHeader,
                'Content-Type': 'application/json'
            }
        };

        return new Promise((resolve, reject) => {
            const req = https.request(url, options, (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        try {
                            resolve(JSON.parse(data));
                        } catch (e) {
                            resolve(data);
                        }
                    } else {
                        reject(new Error(`Metrc API error: ${res.statusCode} - ${data}`));
                    }
                });
            });

            req.on('error', reject);

            if (body) {
                req.write(JSON.stringify(body));
            }

            req.end();
        });
    }

    /**
     * Get current inventory from Metrc
     */
    async getInventory() {
        const endpoint = `/packages/v1/active?licenseNumber=${this.licenseNumber}`;
        const packages = await this.request(endpoint);

        this.lastSync = Date.now();

        return {
            success: true,
            timestamp: new Date().toISOString(),
            licenseNumber: this.licenseNumber,
            packages: packages.map(pkg => ({
                id: pkg.Id,
                label: pkg.Label,
                productName: pkg.ProductName,
                quantity: pkg.Quantity,
                unitOfMeasure: pkg.UnitOfMeasureName,
                packagedDate: pkg.PackagedDate,
                sourceHarvestNames: pkg.SourceHarvestNames,
                labTestState: pkg.LabTestingState
            })),
            totalPackages: packages.length
        };
    }

    /**
     * Report a transfer to Metrc
     */
    async reportTransfer(transferData) {
        const endpoint = `/transfers/v1/external/incoming?licenseNumber=${this.licenseNumber}`;

        const payload = [{
            ShipperLicenseNumber: transferData.fromLicense,
            ShipperName: transferData.fromName,
            ShipperMainPhoneNumber: transferData.fromPhone,
            TransporterId: transferData.transporterId,
            DriverName: transferData.driverName,
            VehicleMake: transferData.vehicleMake,
            VehicleModel: transferData.vehicleModel,
            VehicleLicensePlateNumber: transferData.vehiclePlate,
            Destinations: transferData.destinations.map(dest => ({
                RecipientLicenseNumber: dest.licenseNumber,
                Packages: dest.packages.map(pkg => ({
                    PackageLabel: pkg.label,
                    WholesalePrice: pkg.price
                })),
                PlannedRoute: dest.route,
                EstimatedDepartureDateTime: dest.departureTime,
                EstimatedArrivalDateTime: dest.arrivalTime
            }))
        }];

        const result = await this.request(endpoint, 'POST', payload);

        console.log(`📦 [MetrcConnector] Transfer reported: ${transferData.destinations.length} destinations`);

        return {
            success: true,
            timestamp: new Date().toISOString(),
            transferId: result?.Id || `transfer_${Date.now()}`,
            message: 'Transfer reported to Metrc successfully'
        };
    }

    /**
     * Generate compliance report
     */
    async generateComplianceReport(dateRange = {}) {
        const startDate = dateRange.start || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        const endDate = dateRange.end || new Date().toISOString().split('T')[0];

        // Fetch all relevant data
        const [inventory, transfers, sales] = await Promise.all([
            this.getInventory().catch(() => ({ packages: [] })),
            this.getTransfers(startDate, endDate).catch(() => ({ transfers: [] })),
            this.getSales(startDate, endDate).catch(() => ({ sales: [] }))
        ]);

        const report = {
            generatedAt: new Date().toISOString(),
            licenseNumber: this.licenseNumber,
            reportPeriod: { start: startDate, end: endDate },
            summary: {
                totalActivePackages: inventory.packages?.length || 0,
                totalTransfers: transfers.transfers?.length || 0,
                totalSales: sales.sales?.length || 0,
                complianceScore: this.calculateComplianceScore(inventory, transfers, sales)
            },
            inventory: {
                byLabTestState: this.groupBy(inventory.packages || [], 'labTestState')
            },
            flags: this.identifyComplianceFlags(inventory, transfers, sales),
            recommendations: []
        };

        // Generate AI-driven recommendations
        if (report.flags.length > 0) {
            report.recommendations.push({
                priority: 'high',
                action: 'Address compliance flags immediately',
                details: report.flags.map(f => f.description).join('; ')
            });
        }

        console.log(`📊 [MetrcConnector] Compliance report generated. Score: ${report.summary.complianceScore}%`);

        return report;
    }

    /**
     * Get transfers in date range
     */
    async getTransfers(startDate, endDate) {
        const endpoint = `/transfers/v1/incoming?licenseNumber=${this.licenseNumber}&startDate=${startDate}&endDate=${endDate}`;
        const transfers = await this.request(endpoint);
        return { transfers };
    }

    /**
     * Get sales in date range
     */
    async getSales(startDate, endDate) {
        const endpoint = `/sales/v1/receipts?licenseNumber=${this.licenseNumber}&startDate=${startDate}&endDate=${endDate}`;
        const sales = await this.request(endpoint);
        return { sales };
    }

    /**
     * Calculate compliance score
     */
    calculateComplianceScore(inventory, transfers, sales) {
        let score = 100;

        // Deduct for packages without lab testing
        const untestedPackages = (inventory.packages || []).filter(p => p.labTestState !== 'TestPassed');
        if (untestedPackages.length > 0) {
            score -= Math.min(20, untestedPackages.length * 2);
        }

        // Deduct for late reports (mock check)
        if (!this.lastSync || Date.now() - this.lastSync > this.syncInterval * 2) {
            score -= 10;
        }

        return Math.max(0, score);
    }

    /**
     * Identify compliance flags
     */
    identifyComplianceFlags(inventory, transfers, sales) {
        const flags = [];

        // Check for untested packages
        const untestedPackages = (inventory.packages || []).filter(p =>
            p.labTestState !== 'TestPassed' && p.labTestState !== 'NotRequired'
        );
        if (untestedPackages.length > 0) {
            flags.push({
                type: 'UNTESTED_INVENTORY',
                severity: 'high',
                count: untestedPackages.length,
                description: `${untestedPackages.length} packages pending lab test results`
            });
        }

        // Check for sync staleness
        if (!this.lastSync || Date.now() - this.lastSync > 24 * 60 * 60 * 1000) {
            flags.push({
                type: 'STALE_DATA',
                severity: 'medium',
                description: 'Metrc data has not been synced in 24+ hours'
            });
        }

        return flags;
    }

    /**
     * Helper: Group array by key
     */
    groupBy(arr, key) {
        return arr.reduce((acc, item) => {
            const k = item[key] || 'unknown';
            acc[k] = (acc[k] || 0) + 1;
            return acc;
        }, {});
    }

    /**
     * Get mock data for development/demo
     */
    getMockData(endpoint) {
        console.log(`[MetrcConnector] MOCK MODE: ${endpoint}`);

        if (endpoint.includes('/facilities')) {
            return [{ Id: 1, Name: 'Example A Cannabis - Main Facility', LicenseNumber: 'C10-0000001-LIC' }];
        }

        if (endpoint.includes('/packages/v1/active')) {
            return [
                { Id: 1, Label: 'METRC001', ProductName: 'OG Kush - 1/8oz', Quantity: 100, UnitOfMeasureName: 'Each', PackagedDate: '2024-12-01', LabTestingState: 'TestPassed' },
                { Id: 2, Label: 'METRC002', ProductName: 'Blue Dream Cart', Quantity: 50, UnitOfMeasureName: 'Each', PackagedDate: '2024-12-03', LabTestingState: 'TestPassed' },
                { Id: 3, Label: 'METRC003', ProductName: 'Wellness Tincture 30ml', Quantity: 75, UnitOfMeasureName: 'Each', PackagedDate: '2024-12-05', LabTestingState: 'Testing' }
            ];
        }

        if (endpoint.includes('/transfers/v1/incoming')) {
            return [
                { Id: 1, ManifestNumber: 'TRF-001', ShipperFacilityName: 'Green Growers Co.', ReceivedDateTime: '2024-12-05T10:00:00Z' }
            ];
        }

        if (endpoint.includes('/sales/v1/receipts')) {
            return [
                { Id: 1, ReceiptNumber: 'SALE-001', SalesDateTime: '2024-12-06T14:30:00Z', TotalPrice: 45.00 },
                { Id: 2, ReceiptNumber: 'SALE-002', SalesDateTime: '2024-12-06T15:45:00Z', TotalPrice: 120.00 }
            ];
        }

        return [];
    }

    /**
     * Get connector status
     */
    getStatus() {
        return {
            name: this.name,
            authenticated: this.authenticated,
            mode: this.vendorApiKey ? 'live' : 'mock',
            licenseNumber: this.licenseNumber,
            lastSync: this.lastSync,
            baseUrl: this.baseUrl
        };
    }
}

// Singleton instance
let instance = null;
function getMetrcConnector(config) {
    if (!instance) {
        instance = new MetrcConnector(config);
    }
    return instance;
}

module.exports = { MetrcConnector, getMetrcConnector };
