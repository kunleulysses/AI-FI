/**
 * IndustryVerticals.cjs
 * 
 * Industry-specific configurations and APIs for AI-Fi.
 * Loaded dynamically based on client's Sigil DNA / industry profile.
 * 
 * AI-Fi serves 1000s of companies across dozens of verticals.
 * This module defines vertical-specific capabilities.
 */

class IndustryVerticals {
    constructor() {
        this.name = 'IndustryVerticals';

        // Define supported verticals and their configurations
        this.verticals = {
            // === CANNABIS ===
            cannabis: {
                name: 'Cannabis / Marijuana',
                keywords: ['cannabis', 'marijuana', 'dispensary', 'cultivator', 'thc', 'cbd'],
                apis: ['openTHC', 'metrc'],
                taxCalculation: 'cannabis_california',
                compliance: ['metrc', 'bcc', 'dcc'],
                features: {
                    coaParsing: true,
                    seedToSale: true,
                    potencyTracking: true,
                    deliveryCompliance: true
                },
                regulations: {
                    ageRestriction: 21,
                    requiresLicense: true,
                    trackingSystem: 'Metrc'
                }
            },

            // === RESTAURANT / FOOD SERVICE ===
            restaurant: {
                name: 'Restaurant / Food Service',
                keywords: ['restaurant', 'cafe', 'food', 'dining', 'chef', 'kitchen'],
                apis: ['yelp', 'doordash', 'grubhub', 'opentable'],
                taxCalculation: 'standard_sales',
                compliance: ['health_department', 'fda'],
                features: {
                    menuManagement: true,
                    reservations: true,
                    deliveryIntegration: true,
                    inventoryTracking: true
                },
                regulations: {
                    healthPermit: true,
                    foodHandler: true
                }
            },

            // === RETAIL ===
            retail: {
                name: 'Retail',
                keywords: ['retail', 'store', 'shop', 'merchandise', 'ecommerce'],
                apis: ['shopify', 'square', 'stripe'],
                taxCalculation: 'standard_sales',
                compliance: ['ftc', 'pci'],
                features: {
                    inventoryManagement: true,
                    posIntegration: true,
                    ecommerce: true,
                    loyaltyPrograms: true
                }
            },

            // === HEALTHCARE ===
            healthcare: {
                name: 'Healthcare / Medical',
                keywords: ['healthcare', 'medical', 'clinic', 'hospital', 'doctor', 'patient'],
                apis: ['epic', 'cerner', 'athenahealth'],
                taxCalculation: 'exempt_medical',
                compliance: ['hipaa', 'hitech', 'cms'],
                features: {
                    patientRecords: true,
                    appointmentScheduling: true,
                    insurance: true,
                    telehealth: true
                },
                regulations: {
                    hipaaCompliant: true,
                    requiresBAA: true
                }
            },

            // === REAL ESTATE ===
            real_estate: {
                name: 'Real Estate',
                keywords: ['real estate', 'property', 'realtor', 'broker', 'housing', 'rental'],
                apis: ['zillow', 'realtor', 'mls'],
                taxCalculation: 'real_estate',
                compliance: ['fair_housing', 'respa'],
                features: {
                    propertyListings: true,
                    virtualTours: true,
                    leadManagement: true,
                    documentSigning: true
                }
            },

            // === FINANCE ===
            finance: {
                name: 'Finance / Banking',
                keywords: ['bank', 'finance', 'loan', 'investment', 'credit', 'insurance'],
                apis: ['plaid', 'stripe', 'dwolla'],
                taxCalculation: 'financial_services',
                compliance: ['sec', 'finra', 'fdic', 'cfpb'],
                features: {
                    accountAggregation: true,
                    paymentProcessing: true,
                    loanOrigination: true,
                    riskAssessment: true
                },
                regulations: {
                    kycRequired: true,
                    amlCompliance: true
                }
            },

            // === LEGAL ===
            legal: {
                name: 'Legal Services',
                keywords: ['legal', 'law', 'attorney', 'lawyer', 'court', 'litigation'],
                apis: ['clio', 'lexisnexis', 'westlaw'],
                taxCalculation: 'professional_services',
                compliance: ['bar_association', 'ethics'],
                features: {
                    caseManagement: true,
                    documentAssembly: true,
                    billing: true,
                    eDiscovery: true
                }
            },

            // === SAAS / TECHNOLOGY ===
            technology: {
                name: 'Technology / SaaS',
                keywords: ['software', 'saas', 'tech', 'app', 'platform', 'ai', 'cloud'],
                apis: ['github', 'aws', 'gcp', 'stripe'],
                taxCalculation: 'saas_subscription',
                compliance: ['soc2', 'gdpr', 'ccpa'],
                features: {
                    subscriptionBilling: true,
                    usageAnalytics: true,
                    apiManagement: true,
                    deploymentAutomation: true
                }
            },

            // === MANUFACTURING ===
            manufacturing: {
                name: 'Manufacturing',
                keywords: ['manufacturing', 'factory', 'production', 'assembly', 'industrial'],
                apis: ['erp', 'sap', 'oracle'],
                taxCalculation: 'manufacturing',
                compliance: ['osha', 'epa', 'iso'],
                features: {
                    supplyChain: true,
                    qualityControl: true,
                    inventoryTracking: true,
                    maintenanceScheduling: true
                }
            },

            // === HOSPITALITY ===
            hospitality: {
                name: 'Hospitality / Hotels',
                keywords: ['hotel', 'hospitality', 'resort', 'lodging', 'accommodation'],
                apis: ['booking', 'expedia', 'airbnb'],
                taxCalculation: 'hospitality',
                compliance: ['ada', 'health_safety'],
                features: {
                    reservationManagement: true,
                    channelManager: true,
                    housekeeping: true,
                    guestCommunication: true
                }
            },

            // === EDUCATION ===
            education: {
                name: 'Education',
                keywords: ['education', 'school', 'university', 'training', 'course', 'student'],
                apis: ['canvas', 'blackboard', 'zoom'],
                taxCalculation: 'exempt_education',
                compliance: ['ferpa', 'ada'],
                features: {
                    lms: true,
                    enrollment: true,
                    grading: true,
                    virtualClassroom: true
                }
            },

            // === E-COMMERCE ===
            ecommerce: {
                name: 'E-Commerce',
                keywords: ['ecommerce', 'online store', 'dropship', 'marketplace'],
                apis: ['shopify', 'woocommerce', 'amazon', 'ebay'],
                taxCalculation: 'ecommerce_nexus',
                compliance: ['pci', 'ftc', 'gdpr'],
                features: {
                    productCatalog: true,
                    orderManagement: true,
                    shippingIntegration: true,
                    returns: true
                }
            },

            // === CONSTRUCTION ===
            construction: {
                name: 'Construction',
                keywords: ['construction', 'contractor', 'builder', 'architect'],
                apis: ['procore', 'buildertrend'],
                taxCalculation: 'construction',
                compliance: ['osha', 'permit', 'bonding'],
                features: {
                    projectManagement: true,
                    bidding: true,
                    scheduling: true,
                    safetyCompliance: true
                }
            },

            // === AUTOMOTIVE ===
            automotive: {
                name: 'Automotive',
                keywords: ['automotive', 'car', 'dealership', 'auto', 'vehicle', 'repair'],
                apis: ['carfax', 'edmunds', 'kbb'],
                taxCalculation: 'automotive',
                compliance: ['dmv', 'epa', 'nhtsa'],
                features: {
                    inventoryManagement: true,
                    vehicleHistory: true,
                    serviceScheduling: true,
                    financing: true
                }
            },

            // === AGRICULTURE ===
            agriculture: {
                name: 'Agriculture / Farming',
                keywords: ['agriculture', 'farm', 'crop', 'livestock', 'harvest'],
                apis: ['usda', 'weather'],
                taxCalculation: 'agriculture',
                compliance: ['usda', 'fda', 'epa'],
                features: {
                    cropManagement: true,
                    weatherIntegration: true,
                    supplyChain: true,
                    commodityPricing: true
                }
            },

            // === NONPROFIT ===
            nonprofit: {
                name: 'Nonprofit / NGO',
                keywords: ['nonprofit', 'charity', 'foundation', 'ngo', 'donation'],
                apis: ['donorbox', 'bloomerang'],
                taxCalculation: 'exempt_nonprofit',
                compliance: ['irs_501c3', 'state_registration'],
                features: {
                    donorManagement: true,
                    fundraising: true,
                    grantTracking: true,
                    volunteerManagement: true
                }
            },

            // === DEFAULT ===
            general: {
                name: 'General Business',
                keywords: [],
                apis: [],
                taxCalculation: 'standard_sales',
                compliance: [],
                features: {
                    crm: true,
                    analytics: true,
                    communication: true
                }
            }
        };

        console.log(`📊 [IndustryVerticals] Loaded ${Object.keys(this.verticals).length} verticals`);
    }

    /**
     * Detect vertical from client profile keywords
     */
    detectVertical(clientProfile) {
        const industry = (clientProfile.industry || '').toLowerCase();
        const description = (clientProfile.description || clientProfile.notes || '').toLowerCase();
        const searchText = `${industry} ${description}`;

        let bestMatch = 'general';
        let bestScore = 0;

        for (const [key, vertical] of Object.entries(this.verticals)) {
            if (key === 'general') continue;

            const score = vertical.keywords.filter(kw =>
                searchText.includes(kw.toLowerCase())
            ).length;

            if (score > bestScore) {
                bestScore = score;
                bestMatch = key;
            }
        }

        return bestMatch;
    }

    /**
     * Get vertical configuration for client
     */
    getVerticalConfig(verticalKey) {
        return this.verticals[verticalKey] || this.verticals.general;
    }

    /**
     * Get APIs required for a vertical
     */
    getRequiredAPIs(verticalKey) {
        const config = this.getVerticalConfig(verticalKey);
        return config.apis || [];
    }

    /**
     * Get compliance requirements for a vertical
     */
    getComplianceRequirements(verticalKey) {
        const config = this.getVerticalConfig(verticalKey);
        return config.compliance || [];
    }

    /**
     * Get features enabled for a vertical
     */
    getEnabledFeatures(verticalKey) {
        const config = this.getVerticalConfig(verticalKey);
        return config.features || {};
    }

    /**
     * Check if a feature is available for a vertical
     */
    hasFeature(verticalKey, featureName) {
        const features = this.getEnabledFeatures(verticalKey);
        return features[featureName] === true;
    }

    /**
     * Get tax calculation method for vertical
     */
    getTaxMethod(verticalKey) {
        const config = this.getVerticalConfig(verticalKey);
        return config.taxCalculation || 'standard_sales';
    }

    /**
     * List all verticals
     */
    listVerticals() {
        return Object.entries(this.verticals).map(([key, config]) => ({
            key,
            name: config.name,
            apiCount: config.apis?.length || 0,
            complianceCount: config.compliance?.length || 0
        }));
    }

    /**
     * Get status
     */
    getStatus() {
        return {
            name: this.name,
            verticalCount: Object.keys(this.verticals).length,
            verticals: Object.keys(this.verticals),
            supportedIndustries: Object.values(this.verticals).map(v => v.name)
        };
    }
}

// Singleton
let instance = null;
function getIndustryVerticals() {
    if (!instance) {
        instance = new IndustryVerticals();
    }
    return instance;
}

module.exports = { IndustryVerticals, getIndustryVerticals };
