/**
 * OpenTHCClient.cjs
 * 
 * Free cannabis industry data API integration for AI-Fi.
 * Provides compliance data, strain/variety info, product types, and sales formats.
 * 
 * Source: https://openthc.org/api
 * No API key required - open source data models.
 */

const https = require('https');
const http = require('http');

class OpenTHCClient {
    constructor() {
        this.name = 'OpenTHCClient';
        this.baseUrl = 'https://api.openthc.org';
        this.varietyDbUrl = 'https://vdb.openthc.org';
        this.productDbUrl = 'https://pdb.openthc.org';

        // Product types from OpenTHC standard
        this.productTypes = {
            '018NY6XC00PTSF5NTC899SR0JF': 'Concentrate For Inhalation',
            '018NY6XC00PTF10WR000000001': 'Flower',
            '018NY6XC00PTF10WR000000002': 'Pre-Roll',
            '018NY6XC00PTF10WR000000003': 'Edible',
            '018NY6XC00PTF10WR000000004': 'Topical',
            '018NY6XC00PTF10WR000000005': 'Tincture',
            '018NY6XC00PTF10WR000000006': 'Capsule',
            '018NY6XC00PTF10WR000000007': 'Vape Cartridge',
            '018NY6XC00PTF10WR000000008': 'Suppository',
        };

        // License types (California)
        this.licenseTypes = {
            'CULTIVATOR': { code: 'CUL', name: 'Cultivator' },
            'MANUFACTURER': { code: 'MFG', name: 'Manufacturer' },
            'DISTRIBUTOR': { code: 'DST', name: 'Distributor' },
            'RETAILER': { code: 'RET', name: 'Retailer' },
            'TESTING_LAB': { code: 'LAB', name: 'Testing Laboratory' },
            'MICROBUSINESS': { code: 'MIC', name: 'Microbusiness' },
        };

        // Lab metric types for COA parsing
        this.labMetrics = {
            'THC': { unit: '%', category: 'potency' },
            'THCA': { unit: '%', category: 'potency' },
            'CBD': { unit: '%', category: 'potency' },
            'CBDA': { unit: '%', category: 'potency' },
            'CBN': { unit: '%', category: 'potency' },
            'TOTAL_CANNABINOIDS': { unit: '%', category: 'potency' },
            'MOISTURE': { unit: '%', category: 'quality' },
            'WATER_ACTIVITY': { unit: 'aw', category: 'quality' },
            'FOREIGN_MATTER': { unit: '%', category: 'contaminant' },
            'PESTICIDES': { unit: 'ppb', category: 'safety' },
            'MYCOTOXINS': { unit: 'ppb', category: 'safety' },
            'HEAVY_METALS': { unit: 'ppm', category: 'safety' },
            'MICROBIAL': { unit: 'CFU/g', category: 'safety' },
            'RESIDUAL_SOLVENTS': { unit: 'ppm', category: 'safety' },
        };

        console.log('🌿 [OpenTHC] Cannabis Data API: LOADED');
    }

    /**
     * Create an OpenTHC-compliant Product object
     */
    createProduct(data) {
        return {
            id: data.id || this.generateId(),
            license: { id: data.licenseId },
            name: data.name,
            type: {
                id: data.typeId || '018NY6XC00PTF10WR000000001',
                name: this.productTypes[data.typeId] || data.typeName || 'Flower'
            },
            package: {
                type: data.packageType || 'each',
                size: data.packageSize || 1,
                uom: data.uom || 'g'
            },
            serving: data.serving || null,
            variety: data.variety ? { id: data.variety.id, name: data.variety.name } : null,
            created_at: new Date().toISOString()
        };
    }

    /**
     * Create an OpenTHC-compliant Variety (Strain)
     */
    createVariety(data) {
        return {
            id: data.id || this.generateId(),
            license: { id: data.licenseId },
            name: data.name,
            type: data.type || 'hybrid', // indica, sativa, hybrid
            genetics: {
                parent1: data.parent1 || null,
                parent2: data.parent2 || null
            },
            terpenes: data.terpenes || [],
            effects: data.effects || [],
            flavors: data.flavors || [],
            thc_range: data.thcRange || { min: 0, max: 0 },
            cbd_range: data.cbdRange || { min: 0, max: 0 }
        };
    }

    /**
     * Create an OpenTHC-compliant Lab Result
     */
    createLabResult(data) {
        const metrics = [];

        for (const [key, value] of Object.entries(data.metrics || {})) {
            const metricDef = this.labMetrics[key];
            if (metricDef) {
                metrics.push({
                    type: key,
                    value: value,
                    unit: metricDef.unit,
                    category: metricDef.category,
                    status: this.getMetricStatus(key, value)
                });
            }
        }

        return {
            id: data.id || this.generateId(),
            lab_sample: { id: data.sampleId },
            license: { id: data.labLicenseId },
            status: data.passed ? 'pass' : 'fail',
            created_at: data.testedAt || new Date().toISOString(),
            expires_at: data.expiresAt || null,
            metric_list: metrics,
            coa_url: data.coaUrl || null
        };
    }

    /**
     * Get status for a lab metric
     */
    getMetricStatus(metricType, value) {
        // California limits (example)
        const limits = {
            'PESTICIDES': 100, // ppb max
            'MYCOTOXINS': 20, // ppb max
            'HEAVY_METALS': 1, // ppm max (varies by metal)
            'RESIDUAL_SOLVENTS': 5000, // ppm max (varies by solvent)
        };

        if (limits[metricType] && value > limits[metricType]) {
            return 'fail';
        }
        return 'pass';
    }

    /**
     * Create an OpenTHC-compliant B2C Sale (Retail Transaction)
     */
    createB2CSale(data) {
        return {
            id: data.id || this.generateId(),
            license: { id: data.licenseId },
            created_at: data.createdAt || new Date().toISOString(),
            execute_at: data.executeAt || new Date().toISOString(),
            contact: data.contactId ? { id: data.contactId } : null,
            item_list: (data.items || []).map(item => ({
                id: this.generateId(),
                lot: { id: item.lotId },
                product: {
                    id: item.productId,
                    name: item.productName
                },
                unit_count: item.quantity || 1,
                unit_price: item.price || 0
            })),
            payment: {
                total: data.total || 0,
                tax: data.tax || 0,
                discount: data.discount || 0
            }
        };
    }

    /**
     * Create an OpenTHC-compliant B2B Sale (Wholesale Transfer)
     */
    createB2BSale(data) {
        return {
            id: data.id || this.generateId(),
            depart_at: data.departAt || null,
            arrive_at: data.arriveAt || null,
            source: {
                id: data.sourceId,
                name: data.sourceName,
                type: data.sourceType || 'Cultivator'
            },
            target: {
                id: data.targetId,
                name: data.targetName,
                type: data.targetType || 'Retail'
            },
            item_list: (data.items || []).map(item => ({
                lot: { id: item.lotId },
                product: {
                    id: item.productId,
                    name: item.productName,
                    type: {
                        id: item.productTypeId,
                        name: item.productTypeName || 'Flower'
                    },
                    package: {
                        type: item.packageType || 'each',
                        size: item.packageSize || 1,
                        unit: item.unit || 'g'
                    }
                },
                variety: item.variety ? {
                    id: item.variety.id,
                    name: item.variety.name
                } : null,
                unit_count: item.quantity || 1,
                unit_price: item.price || 0
            })),
            manifest: {
                id: data.manifestId || null,
                status: data.manifestStatus || 'pending'
            }
        };
    }

    /**
     * Create an OpenTHC-compliant License
     */
    createLicense(data) {
        const licenseType = this.licenseTypes[data.type] || { code: 'UNK', name: 'Unknown' };

        return {
            id: data.id || this.generateId(),
            company: {
                id: data.companyId,
                name: data.companyName
            },
            name: data.name,
            code: data.code, // e.g., "C11-0000123-LIC"
            type: {
                id: `018NY6XC00L1CENSE${licenseType.code}`,
                code: licenseType.code,
                name: licenseType.name
            },
            status: data.status || 'active',
            issued_at: data.issuedAt,
            expires_at: data.expiresAt,
            address: data.address || null
        };
    }

    /**
     * Validate product against OpenTHC schema
     */
    validateProduct(product) {
        const errors = [];

        if (!product.id) errors.push('Missing product ID');
        if (!product.name) errors.push('Missing product name');
        if (!product.type?.id) errors.push('Missing product type');
        if (!product.package?.uom) errors.push('Missing package unit of measure');

        return {
            valid: errors.length === 0,
            errors
        };
    }

    /**
     * Validate lab result against OpenTHC schema
     */
    validateLabResult(labResult) {
        const errors = [];

        if (!labResult.id) errors.push('Missing lab result ID');
        if (!labResult.lab_sample?.id) errors.push('Missing lab sample reference');
        if (!labResult.status) errors.push('Missing result status');
        if (!labResult.metric_list || labResult.metric_list.length === 0) {
            errors.push('No metrics in lab result');
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }

    /**
     * Parse COA (Certificate of Analysis) text into structured data
     * Use with Google Document AI for extraction
     */
    parseCOAText(coaText, extractedEntities = []) {
        const metrics = {};

        // Pattern matching for common COA formats
        const patterns = {
            THC: /total\s*thc[:\s]+(\d+\.?\d*)\s*%/i,
            THCA: /thca[:\s]+(\d+\.?\d*)\s*%/i,
            CBD: /total\s*cbd[:\s]+(\d+\.?\d*)\s*%/i,
            CBDA: /cbda[:\s]+(\d+\.?\d*)\s*%/i,
            MOISTURE: /moisture[:\s]+(\d+\.?\d*)\s*%/i,
        };

        for (const [key, pattern] of Object.entries(patterns)) {
            const match = coaText.match(pattern);
            if (match) {
                metrics[key] = parseFloat(match[1]);
            }
        }

        // Use extracted entities if provided (from Document AI)
        for (const entity of extractedEntities) {
            const metricKey = entity.type?.toUpperCase();
            if (this.labMetrics[metricKey]) {
                metrics[metricKey] = parseFloat(entity.mentionText) || 0;
            }
        }

        return {
            metrics,
            passed: !Object.entries(metrics).some(([k, v]) =>
                this.getMetricStatus(k, v) === 'fail'
            )
        };
    }

    /**
     * Generate ULID-style ID (compatible with OpenTHC)
     */
    generateId() {
        const timestamp = Date.now().toString(36).toUpperCase().padStart(10, '0');
        const random = Math.random().toString(36).substring(2, 18).toUpperCase();
        return `${timestamp}${random}`.substring(0, 26);
    }

    /**
     * Get all product types
     */
    getProductTypes() {
        return Object.entries(this.productTypes).map(([id, name]) => ({ id, name }));
    }

    /**
     * Get all license types
     */
    getLicenseTypes() {
        return Object.entries(this.licenseTypes).map(([key, value]) => ({
            key,
            ...value
        }));
    }

    /**
     * Get all lab metrics
     */
    getLabMetrics() {
        return Object.entries(this.labMetrics).map(([key, value]) => ({
            key,
            ...value
        }));
    }

    /**
     * Get status
     */
    getStatus() {
        return {
            name: this.name,
            source: 'OpenTHC.org (Free & Open Source)',
            dataModels: [
                'Product', 'Variety (Strain)', 'License',
                'Lab Sample', 'Lab Result', 'B2B Sale', 'B2C Sale'
            ],
            productTypesCount: Object.keys(this.productTypes).length,
            licenseTypesCount: Object.keys(this.licenseTypes).length,
            labMetricsCount: Object.keys(this.labMetrics).length,
            noApiKeyRequired: true
        };
    }
}

// Singleton
let instance = null;
function getOpenTHCClient() {
    if (!instance) {
        instance = new OpenTHCClient();
    }
    return instance;
}

module.exports = { OpenTHCClient, getOpenTHCClient };
