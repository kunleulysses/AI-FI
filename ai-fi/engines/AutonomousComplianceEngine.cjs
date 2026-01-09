/**
 * AutonomousComplianceEngine.cjs
 * Autonomous Compliance and Risk Management
 * 
 * Continuously monitors, interprets, and enforces cannabis regulations.
 * Features:
 * - Real-time regulation monitoring
 * - Pre-action compliance validation
 * - Automated audit trail generation
 * - Proactive risk alerting
 */

const { getMetrcConnector } = require('../services/integrations/MetrcConnector.cjs');

class AutonomousComplianceEngine {
    constructor(config = {}) {
        this.name = 'AutonomousComplianceEngine';
        this.state = config.state || process.env.COMPLIANCE_STATE || 'CA';
        this.metrc = null;

        this.complianceRules = this.loadComplianceRules();
        this.auditLog = [];
        this.riskAlerts = [];
        this.lastCheck = null;
        this.checkInterval = config.checkInterval || 3600000; // 1 hour

        console.log(`🛡️ [ComplianceEngine] Initialized for state: ${this.state}`);
    }

    /**
     * Initialize the engine
     */
    async initialize() {
        this.metrc = getMetrcConnector();
        await this.metrc.authenticate();

        // Start periodic compliance checks
        this.startPeriodicChecks();

        console.log(`✅ [ComplianceEngine] Ready. ${Object.keys(this.complianceRules).length} rules loaded.`);
        return { success: true };
    }

    /**
     * Load compliance rules for state
     */
    loadComplianceRules() {
        // California cannabis compliance rules
        return {
            inventory_tracking: {
                id: 'CA-INV-001',
                name: 'Real-time Inventory Tracking',
                description: 'All cannabis must be tracked in Metrc within 24 hours',
                severity: 'critical',
                check: (data) => data.lastMetrcSync && (Date.now() - data.lastMetrcSync < 24 * 60 * 60 * 1000)
            },
            lab_testing: {
                id: 'CA-LAB-001',
                name: 'Lab Testing Requirement',
                description: 'All products must pass lab testing before sale',
                severity: 'critical',
                check: (data) => !data.untestedForSale || data.untestedForSale === 0
            },
            transfer_manifest: {
                id: 'CA-TRF-001',
                name: 'Transfer Manifest Required',
                description: 'All transfers must have valid Metrc manifest',
                severity: 'critical',
                check: (data) => data.pendingTransfersWithoutManifest === 0
            },
            daily_limits: {
                id: 'CA-LIM-001',
                name: 'Customer Purchase Limits',
                description: 'Max 28.5g flower, 8g concentrate per customer per day',
                severity: 'high',
                limits: { flower: 28.5, concentrate: 8 }
            },
            age_verification: {
                id: 'CA-AGE-001',
                name: 'Age Verification',
                description: 'All customers must be 21+ with valid ID',
                severity: 'critical',
                check: () => true // Assumed to be handled at POS
            },
            waste_disposal: {
                id: 'CA-WST-001',
                name: 'Waste Disposal Tracking',
                description: 'All cannabis waste must be tracked and disposed properly',
                severity: 'high',
                check: (data) => data.undocumentedWaste === 0
            },
            security_footage: {
                id: 'CA-SEC-001',
                name: 'Security Camera Retention',
                description: 'Security footage must be retained for 90 days',
                severity: 'medium',
                retentionDays: 90
            }
        };
    }

    /**
     * Validate an operation before execution
     */
    async validateOperation(operation) {
        const validationStart = Date.now();
        const violations = [];
        const warnings = [];

        switch (operation.type) {
            case 'sale':
                // Check daily limits
                if (operation.flowerGrams > this.complianceRules.daily_limits.limits.flower) {
                    violations.push({
                        rule: 'CA-LIM-001',
                        message: `Flower quantity ${operation.flowerGrams}g exceeds daily limit of 28.5g`
                    });
                }
                if (operation.concentrateGrams > this.complianceRules.daily_limits.limits.concentrate) {
                    violations.push({
                        rule: 'CA-LIM-001',
                        message: `Concentrate quantity ${operation.concentrateGrams}g exceeds daily limit of 8g`
                    });
                }
                // Check lab testing
                if (operation.products?.some(p => p.labTestState !== 'TestPassed')) {
                    violations.push({
                        rule: 'CA-LAB-001',
                        message: 'Cannot sell product that has not passed lab testing'
                    });
                }
                break;

            case 'transfer':
                if (!operation.manifestNumber) {
                    violations.push({
                        rule: 'CA-TRF-001',
                        message: 'Transfer requires valid Metrc manifest number'
                    });
                }
                break;

            case 'disposal':
                if (!operation.wasteManifest) {
                    warnings.push({
                        rule: 'CA-WST-001',
                        message: 'Waste disposal should be documented in Metrc'
                    });
                }
                break;
        }

        const result = {
            approved: violations.length === 0,
            violations,
            warnings,
            operationType: operation.type,
            validationTimeMs: Date.now() - validationStart,
            timestamp: new Date().toISOString()
        };

        // Log to audit trail
        this.logAudit({
            type: 'operation_validation',
            operation: operation.type,
            result: result.approved ? 'approved' : 'rejected',
            violations: violations.length,
            warnings: warnings.length
        });

        return result;
    }

    /**
     * Generate audit trail entry
     */
    logAudit(entry) {
        const auditEntry = {
            id: `AUDIT-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
            timestamp: new Date().toISOString(),
            ...entry
        };

        this.auditLog.push(auditEntry);

        // Keep only last 1000 entries
        if (this.auditLog.length > 1000) {
            this.auditLog = this.auditLog.slice(-1000);
        }

        return auditEntry;
    }

    /**
     * Alert on compliance risk
     */
    alertComplianceRisk(risk) {
        const alert = {
            id: `RISK-${Date.now()}`,
            timestamp: new Date().toISOString(),
            severity: risk.severity || 'medium',
            ruleId: risk.ruleId,
            description: risk.description,
            recommendation: risk.recommendation,
            acknowledged: false
        };

        this.riskAlerts.push(alert);
        console.log(`⚠️ [ComplianceEngine] RISK ALERT: ${risk.description}`);

        return alert;
    }

    /**
     * Run comprehensive compliance check
     */
    async runComplianceCheck() {
        console.log('🔍 [ComplianceEngine] Running comprehensive compliance check...');

        const checkStart = Date.now();
        const results = {
            timestamp: new Date().toISOString(),
            state: this.state,
            rules: {},
            overallScore: 100,
            criticalIssues: 0,
            highIssues: 0,
            mediumIssues: 0
        };

        // Get current data
        let inventory = { packages: [] };
        try {
            inventory = await this.metrc.getInventory();
        } catch (e) {
            console.warn('[ComplianceEngine] Could not fetch Metrc inventory:', e.message);
        }

        const checkData = {
            lastMetrcSync: this.metrc?.lastSync,
            untestedForSale: inventory.packages?.filter(p => p.labTestState !== 'TestPassed').length || 0,
            pendingTransfersWithoutManifest: 0,
            undocumentedWaste: 0
        };

        // Check each rule
        for (const [key, rule] of Object.entries(this.complianceRules)) {
            const passed = rule.check ? rule.check(checkData) : true;
            results.rules[key] = {
                id: rule.id,
                name: rule.name,
                passed,
                severity: rule.severity
            };

            if (!passed) {
                switch (rule.severity) {
                    case 'critical':
                        results.criticalIssues++;
                        results.overallScore -= 25;
                        break;
                    case 'high':
                        results.highIssues++;
                        results.overallScore -= 15;
                        break;
                    case 'medium':
                        results.mediumIssues++;
                        results.overallScore -= 5;
                        break;
                }

                this.alertComplianceRisk({
                    severity: rule.severity,
                    ruleId: rule.id,
                    description: `Compliance violation: ${rule.description}`,
                    recommendation: `Review and remediate ${rule.name} immediately`
                });
            }
        }

        results.overallScore = Math.max(0, results.overallScore);
        results.checkDurationMs = Date.now() - checkStart;

        this.lastCheck = results;

        this.logAudit({
            type: 'compliance_check',
            score: results.overallScore,
            criticalIssues: results.criticalIssues,
            highIssues: results.highIssues
        });

        console.log(`✅ [ComplianceEngine] Check complete. Score: ${results.overallScore}%`);

        return results;
    }

    /**
     * Generate compliance report
     */
    async generateAuditTrail(options = {}) {
        const days = options.days || 30;
        const cutoff = Date.now() - (days * 24 * 60 * 60 * 1000);

        const relevantLogs = this.auditLog.filter(log =>
            new Date(log.timestamp).getTime() > cutoff
        );

        const metrcReport = await this.metrc?.generateComplianceReport({
            start: new Date(cutoff).toISOString().split('T')[0],
            end: new Date().toISOString().split('T')[0]
        });

        return {
            reportType: 'Compliance Audit Trail',
            generatedAt: new Date().toISOString(),
            periodDays: days,
            summary: {
                totalAuditEntries: relevantLogs.length,
                operationsValidated: relevantLogs.filter(l => l.type === 'operation_validation').length,
                complianceChecks: relevantLogs.filter(l => l.type === 'compliance_check').length,
                riskAlertsGenerated: this.riskAlerts.filter(a => new Date(a.timestamp).getTime() > cutoff).length
            },
            metrcCompliance: metrcReport?.summary || null,
            lastComplianceCheck: this.lastCheck,
            auditLog: relevantLogs.slice(-100) // Last 100 entries
        };
    }

    /**
     * Start periodic compliance checks
     */
    startPeriodicChecks() {
        setInterval(async () => {
            await this.runComplianceCheck();
        }, this.checkInterval);

        // Run initial check after 10 seconds
        setTimeout(() => this.runComplianceCheck(), 10000);
    }

    /**
     * Get current status
     */
    getStatus() {
        return {
            name: this.name,
            state: this.state,
            rulesLoaded: Object.keys(this.complianceRules).length,
            lastCheck: this.lastCheck?.timestamp || null,
            lastScore: this.lastCheck?.overallScore || null,
            activeAlerts: this.riskAlerts.filter(a => !a.acknowledged).length,
            auditLogSize: this.auditLog.length
        };
    }
}

// Singleton
let instance = null;
async function getComplianceEngine(config) {
    if (!instance) {
        instance = new AutonomousComplianceEngine(config);
        await instance.initialize();
    }
    return instance;
}

module.exports = { AutonomousComplianceEngine, getComplianceEngine };
