#!/usr/bin/env node
/**
 * Standalone AI-Fi Diagnostic Test
 * Tests the diagnostic endpoint without requiring full server startup
 */

const ExternalSiteAnalyzer = require('./ai-fi/tools/external-site-analyzer.cjs');

async function runDiagnostic(url, businessType) {
    console.log(`\n🔍 Running diagnostic on: ${url}`);
    console.log(`📋 Business Type: ${businessType}\n`);
    
    const issues = [];
    const suggestedVariants = [];
    const start = Date.now();

    try {
        // Run external site analyzer (technical scan)
        console.log('⏳ Scanning website...');
        const report = await ExternalSiteAnalyzer.inspect(url);
        
        if (report?.issues?.length) {
            console.log(`✅ Found ${report.issues.length} technical issues`);
            report.issues.forEach((issue) => {
                const mapped = {
                    id: `issue-${issue.type}-${Date.now()}`,
                    title: issue.description || issue.type || 'Site issue',
                    severity: issue.severity === 'critical' || issue.severity === 'high' ? 'critical' :
                             issue.severity === 'medium' ? 'major' : 'minor',
                    type: 'technical',
                    details: issue.description || '',
                    whyItMatters: issue.severity === 'critical' 
                        ? 'Users may be blocked or see an error.'
                        : 'This degrades the experience and may reduce conversions.',
                    recommendedFix: 'Review and repair this issue.',
                    impact: issue.severity === 'critical' ? 'large' : 'medium',
                    evidence: { url: issue.url || null }
                };
                issues.push(mapped);
            });
        } else {
            console.log('ℹ️  No technical issues detected');
        }

        // Basic UX/CTA heuristics
        console.log('⏳ Checking UX heuristics...');
        try {
            const response = await fetch(url);
            const html = await response.text();
            
            if (!/(contact|book|request|schedule)/i.test(html)) {
                const ctaIssue = {
                    id: `issue-cta-${Date.now()}`,
                    title: 'Weak or missing primary CTA',
                    severity: 'major',
                    type: 'ux',
                    details: 'Could not find a clear primary call-to-action in the above-the-fold content.',
                    whyItMatters: 'Users may not know what to do next, reducing conversions.',
                    recommendedFix: 'Add a specific primary CTA (e.g., "Book a call", "Get a quote") above the fold.',
                    impact: 'medium',
                    evidence: { url }
                };
                issues.push(ctaIssue);
                
                const variant = {
                    id: `variant-cta-${Date.now()}`,
                    title: 'Simplify hero CTA',
                    description: 'Add a clear primary CTA above the fold with a specific action (e.g., "Book a call").',
                    impact: 'medium'
                };
                suggestedVariants.push(variant);
                console.log('⚠️  CTA weakness detected');
            } else {
                console.log('✅ CTA check passed');
            }
        } catch (err) {
            console.warn('⚠️  UX heuristic check failed:', err.message);
        }

        const durationMs = Date.now() - start;

        const summary = issues.reduce((acc, issue) => {
            acc[issue.severity] = (acc[issue.severity] || 0) + 1;
            return acc;
        }, { critical: 0, major: 0, minor: 0 });

        const result = {
            url,
            businessType,
            scannedAt: new Date().toISOString(),
            durationMs,
            issues,
            suggestedVariants,
            summary
        };

        // Display results
        console.log('\n' + '='.repeat(60));
        console.log('📊 DIAGNOSTIC RESULTS');
        console.log('='.repeat(60));
        console.log(`\n🌐 URL: ${url}`);
        console.log(`⏱️  Scan Duration: ${durationMs}ms`);
        console.log(`\n📈 Summary:`);
        console.log(`   🔴 Critical: ${summary.critical}`);
        console.log(`   🟡 Major: ${summary.major}`);
        console.log(`   🟢 Minor: ${summary.minor}`);
        console.log(`   📦 Total: ${issues.length} issues found`);
        
        if (issues.length > 0) {
            console.log(`\n🔍 Top Issues:`);
            issues.slice(0, 5).forEach((issue, idx) => {
                console.log(`\n   ${idx + 1}. ${issue.title}`);
                console.log(`      Severity: ${issue.severity} | Type: ${issue.type} | Impact: ${issue.impact}`);
                console.log(`      Why it matters: ${issue.whyItMatters}`);
                console.log(`      Fix: ${issue.recommendedFix}`);
            });
        }

        if (suggestedVariants.length > 0) {
            console.log(`\n💡 Suggested Improvements:`);
            suggestedVariants.forEach((variant, idx) => {
                console.log(`   ${idx + 1}. ${variant.title} (${variant.impact} impact)`);
                console.log(`      ${variant.description}`);
            });
        }

        console.log('\n' + '='.repeat(60));
        console.log('✅ Diagnostic Complete\n');

        return result;

    } catch (error) {
        console.error('\n❌ Diagnostic failed:', error.message);
        console.error(error.stack);
        process.exit(1);
    }
}

// Run for Alpine HVAC
const url = process.argv[2] || 'https://www.alpinehvacla.com';
const businessType = process.argv[3] || 'HVAC';

runDiagnostic(url, businessType)
    .then((result) => {
        console.log('💾 Full JSON result:');
        console.log(JSON.stringify(result, null, 2));
        process.exit(0);
    })
    .catch((error) => {
        console.error('Fatal error:', error);
        process.exit(1);
    });
