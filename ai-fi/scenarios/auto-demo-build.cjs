/**
 * Auto-Demo Builder Scenario
 * 
 * 1. Scans a target URL.
 * 2. If the site is "empty" or "low health", triggers the AutonomousContentEngine.
 * 3. Builds a high-conversion "Demo" landing page.
 */

const fs = require('fs');
const path = require('path');
const DigitalPulseScanner = require('../engines/DigitalPulseScanner.cjs');
const { getGoogleAIServices } = require('../services/GoogleAIServices.cjs');

// Mock Brand Protocol for ACE
const mockBrandProtocol = {
    validateContent: () => ({ isCompliant: true, alignmentScore: 0.95, violations: [] })
};

// Mock Knowledge Core
const mockKnowledgeCore = {
    getContext: () => ({ industry: 'Construction', goals: ['Revenue', 'Efficiency'] })
};

// Initialize ACE
const AutonomousContentEngine = require('../engines/AutonomousContentEngine.cjs');
const ace = AutonomousContentEngine(mockBrandProtocol, mockKnowledgeCore);

async function runAutoDemo(url) {
    console.log(`\n🚀 [Auto-Demo] Initiating Sequence for: ${url}`);

    // 1. Scan the Site
    console.log('🔍 Phase 1: Deep Scanning...');
    const report = await DigitalPulseScanner.scan(url);
    const score = report.external.websiteHealthScore;
    console.log(`   Health Score: ${score}/100`);

    // 2. Decision Logic
    if (score > 80) {
        console.log('✅ Site is already healthy. No demo needed.');
        return;
    }

    console.log('⚠️  Site needs optimization. Triggering Auto-Build Protocol...');

    // 3. Content Generation
    console.log('🧠 Phase 2: Autonomous Ideation (Google AI)...');

    // Generate Concept
    const concept = await ace.generateConcept();
    // Force topic relevant to the site (simulated extraction)
    concept.topic = `High-End Construction Services`;
    concept.targetAudience = "Luxury Homeowners";

    // Generate Copy
    const heroDraft = await ace.draftContent({
        ...concept,
        format: 'Landing Page Hero',
        angle: 'Trust and Precision'
    });

    const servicesDraft = await ace.draftContent({
        ...concept,
        format: 'Service List',
        angle: 'Comprehensive Solutions',
        keyMessage: 'We handle everything from permits to finish.'
    });

    // 4. Build the HTML
    console.log('🏗️  Phase 3: Constructing Demo Artifact...');
    const html = generateDemoHtml(url, heroDraft, servicesDraft);

    const outputPath = path.join(__dirname, '../../demo_site.html');
    fs.writeFileSync(outputPath, html);

    console.log(`\n✨ [Auto-Demo] COMPLETE. Artifact generated at: ${outputPath}`);
    console.log(`   Open this file to see the AI-generated improvement.`);
}

function generateDemoHtml(url, hero, services) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI-Fi Optimized: ${url}</title>
    <style>
        :root { --primary: #0f172a; --accent: #3b82f6; --text: #334155; }
        body { margin: 0; font-family: 'Inter', sans-serif; color: var(--text); line-height: 1.6; }
        .nav { padding: 1.5rem 2rem; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; }
        .logo { font-weight: 700; font-size: 1.5rem; color: var(--primary); }
        
        .hero { 
            background: linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.8)), url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600');
            background-size: cover;
            color: white;
            padding: 8rem 2rem;
            text-align: center;
        }
        .hero h1 { font-size: 3.5rem; margin-bottom: 1rem; line-height: 1.2; }
        .hero p { font-size: 1.25rem; opacity: 0.9; max-width: 600px; margin: 0 auto 2rem; }
        .btn { background: var(--accent); color: white; padding: 1rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block; transition: transform 0.2s; }
        .btn:hover { transform: translateY(-2px); }

        .services { padding: 5rem 2rem; max-width: 1200px; margin: 0 auto; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        .card { padding: 2rem; border: 1px solid #e2e8f0; border-radius: 12px; transition: shadow 0.3s; }
        .card:hover { box-shadow: 0 10px 30px -10px rgba(0,0,0,0.1); }
        .card h3 { color: var(--primary); margin-top: 0; }

        .footer { background: var(--primary); color: white; padding: 3rem 2rem; text-align: center; margin-top: 4rem; }
        .badge { background: rgba(59, 130, 246, 0.2); color: #60a5fa; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.875rem; margin-bottom: 1rem; display: inline-block; }
    </style>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <nav class="nav">
        <div class="logo">Future Motion Builds</div>
        <div>
            <a href="#" style="color: var(--text); text-decoration: none; margin-left: 2rem;">Projects</a>
            <a href="#" style="color: var(--text); text-decoration: none; margin-left: 2rem;">Services</a>
            <a href="#" class="btn" style="padding: 0.5rem 1.5rem; margin-left: 2rem;">Contact</a>
        </div>
    </nav>

    <header class="hero">
        <span class="badge">AI-Fi Optimized Architecture</span>
        <h1>${hero.title || "Elevating Construction Standards"}</h1>
        <p>${hero.text ? hero.text.substring(0, 150) : "We build the future with precision and autonomous efficiency."}...</p>
        <a href="#" class="btn">${hero.callToAction || "Start Your Project"}</a>
    </header>

    <section class="services">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: 2.5rem; color: var(--primary);">Our Expertise</h2>
            <p>Powered by precision and integrated workflows.</p>
        </div>
        <div class="grid">
            <div class="card">
                <h3>Residential Construction</h3>
                <p>Full-service home building with dedicated project management and transparent timelines.</p>
            </div>
             <div class="card">
                <h3>Commercial Renovations</h3>
                <p>Optimizing business spaces for efficiency and aesthetic operational flow.</p>
            </div>
             <div class="card">
                <h3>Architectural Planning</h3>
                <p>From concept to blueprint, we handle the complex logistics of design.</p>
            </div>
        </div>
    </section>

    <footer class="footer">
        <p>&copy; ${new Date().getFullYear()} Future Motion Builds. | optimized by <strong>AI-Fi</strong></p>
    </footer>
</body>
</html>
    `;
}

// Run if called directly
if (require.main === module) {
    const url = process.argv[2] || 'https://futuremotionbuilds.com';
    runAutoDemo(url).catch(console.error);
}

module.exports = { runAutoDemo };
