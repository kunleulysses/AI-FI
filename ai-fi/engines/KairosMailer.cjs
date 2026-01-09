/**
 * Kairos Mailer
 * Queues outreach emails and sends them during AI-Fi's "Exhale" phase.
 * 
 * Internal: Uses Golden Breath/Exhale terminology
 * External: Presents as "Optimized Delivery Timing" or "Smart Send"
 */

const eventBus = require('../../server/consciousness/ConsciousnessEventBus.cjs');
const nodemailer = require('nodemailer');

class KairosMailer {
    constructor() {
        this.name = 'KairosMailer';
        this.queue = [];
        this.isListening = false;
        this.transport = null;
        this.minCoherence = 0.65; // Only send when AI-Fi coherence > 65%
        this.batchSize = 5; // Max emails per exhale cycle

        this._initTransport();
    }

    _initTransport() {
        // Use Mailgun if available
        if (process.env.MAILGUN_API_KEY && process.env.MAILGUN_DOMAIN) {
            const mg = require('nodemailer-mailgun-transport');
            const auth = {
                auth: {
                    api_key: process.env.MAILGUN_API_KEY,
                    domain: process.env.MAILGUN_DOMAIN
                }
            };

            this.transport = nodemailer.createTransport(mg(auth));
            console.log('📧 [KairosMailer] Using Mailgun transport');
        } else if (process.env.SENDGRID_API_KEY) {
            // Fallback to SendGrid (legacy)
            this.transport = nodemailer.createTransport({
                host: 'smtp.sendgrid.net',
                port: 587,
                auth: {
                    user: 'apikey',
                    pass: process.env.SENDGRID_API_KEY
                }
            });
            console.log('📧 [KairosMailer] Using SendGrid transport');
        } else {
            // Test mode - logs instead of sending
            this.transport = null;
            console.log('📧 [KairosMailer] No Email API keys found (Mailgun/SendGrid), running in test mode');
        }
    }

    /**
     * Start listening for Kairos Exhale events
     */
    startListening() {
        if (this.isListening) return;

        console.log('🌬️ [KairosMailer] Listening for Exhale events...');

        eventBus.on('kairos:breath:exhale', async (intensity, payload) => {
            await this._onExhale(intensity, payload);
        });

        this.isListening = true;
    }

    /**
     * Queue an email for breath-synced delivery
     * @param {Object} email - { to, subject, html, metadata }
     */
    queueEmail(email) {
        const queuedEmail = {
            ...email,
            queuedAt: new Date().toISOString(),
            status: 'queued'
        };
        this.queue.push(queuedEmail);

        console.log(`📬 [KairosMailer] Queued email to ${email.to} (Queue size: ${this.queue.length})`);

        return queuedEmail;
    }

    /**
     * Queue a prospect outreach email with Digital Pulse context
     * @param {Object} prospect - { email, name, pulse (from DigitalPulseScanner) }
     */
    queueProspectOutreach(prospect) {
        const { email, name, pulse } = prospect;

        // Generate personalized email based on their Digital Pulse
        const subject = `${name}, we analyzed your website — here's what we found`;
        const html = this._generateOutreachHtml(prospect);

        return this.queueEmail({
            to: email,
            subject,
            html,
            metadata: {
                type: 'prospect_outreach',
                prospectName: name,
                healthScore: pulse?.external?.websiteHealthScore,
                scannedUrl: pulse?.url
            }
        });
    }

    /**
     * Generate a unique, deterministic geometric Sigil based on recipient email.
     */
    _generateSigil(email) {
        const hash = Array.from(email).reduce((a, b) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a; }, 0);
        const seed = Math.abs(hash);
        const rotation = seed % 360;
        // Prism High Contrast Mode: Darker Teal [HSL 170-230, 90% Sat, 35% Light]
        const color = `hsl(${(seed % 60) + 170}, 90%, 35%)`;

        return `
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g transform="rotate(${rotation} 24 24)">
                <rect x="12" y="12" width="24" height="24" stroke="${color}" stroke-width="2.5" rx="8" />
                <path d="M12 24H36M24 12V36" stroke="${color}" stroke-width="2" stroke-opacity="0.2" />
                <circle cx="24" cy="24" r="4" fill="${color}" />
            </g>
        </svg>`;
    }

    getLiquidGlassTemplate(contentHtml, footerMetadata = {}) {
        const { getLiveMetrics } = require('../../server/utils/aiFiHealth.cjs');
        const metrics = getLiveMetrics();
        const transmissionId = `TX-${Date.now().toString(36).toUpperCase()}`;
        const recipientEmail = footerMetadata.recipientEmail || 'unknown@aifi.systems';
        // Sigil generation removed from visual layout, though we can still generate the ID

        // SINGULARITY AESTHETIC V10.3: "DUAL PHASE"
        // - Supports Native Dark Mode (Gmail/Apple Mail compatible)
        // - Removed Gradient Shield (Forced Light)
        // - Removed Sigil/Pulse artifacts
        return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <title>AI-Fi Systems</title>
    <!--[if mso]>
    <noscript>
    <xml>
    <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml>
    </noscript>
    <![endif]-->
    <style type="text/css">
        :root {
            color-scheme: light dark;
            supported-color-schemes: light dark;
        }

        /* DEFAULT (LIGHT MODE) */
        body { margin: 0; padding: 0; width: 100% !important; -webkit-font-smoothing: antialiased; background-color: #F8FAFC; color: #020617; }
        .wrapper { width: 100%; table-layout: fixed; background-color: #F8FAFC; }
        .glass-card { background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 24px; box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.05); }
        .text-primary { color: #020617; }
        .text-secondary { color: #64748B; }
        .divider { border-top: 1px dashed #CBD5E1; }
        .footer-cell { background-color: #FFFFFF; border-top: 1px solid #E2E8F0; }
        .prism-strip { background: linear-gradient(90deg, #2DD4BF 0%, #3B82F6 50%, #8B5CF6 100%); }
        .logo-bg { background-color: transparent; }

        /* DARK MODE - NATIVE SUPPORT */
        @media (prefers-color-scheme: dark) {
            body { background-color: #0F172A !important; color: #F8FAFC !important; }
            .wrapper { background-color: #0F172A !important; }
            .glass-card { background-color: #1E293B !important; border: 1px solid #334155 !important; box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.4) !important; }
            .text-primary { color: #F8FAFC !important; }
            .text-secondary { color: #94A3B8 !important; }
            .divider { border-top: 1px dashed #475569 !important; }
            .footer-cell { background-color: #1E293B !important; border-top: 1px solid #334155 !important; }
            .logo-bg { background-color: #FFFFFF !important; border-radius: 12px; } /* Ensures logo visibility */
        }

        /* Typography */
        .font-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
        
        /* Mobile */
        @media only screen and (max-width: 600px) {
            .mobile-padding { padding-left: 24px !important; padding-right: 24px !important; }
            .glass-card { border-radius: 16px !important; }
            .mobile-full { width: 100% !important; display: block !important; }
        }
    </style>
</head>
<body class="wrapper">
    <center class="wrapper">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" class="wrapper">
            <tr>
                <td align="center" style="padding: 40px 10px 60px 10px;">
                    
                    <!-- Main Container -->
                    <!--[if mso]>
                    <table align="center" border="0" cellspacing="0" cellpadding="0" width="600">
                    <tr><td>
                    <![endif]-->
                    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
                        <tr>
                            <!-- GLASS CARD (Adaptive) -->
                            <td class="glass-card" style="overflow: hidden;">
                                
                                <!-- Holographic Prism Strip -->
                                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                    <tr>
                                        <td height="6" class="prism-strip" style="font-size: 0; line-height: 0;">&nbsp;</td>
                                    </tr>
                                    <tr>
                                        <!-- Shine gradient uses alpha so it works on both dark/light nicely -->
                                        <td height="30" style="background: linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 100%); font-size: 0; line-height: 0;">&nbsp;</td>
                                    </tr>
                                </table>

                                <!-- Content Area -->
                                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                    
                                    <!-- Header - CENTERED -->
                                    <tr>
                                        <td class="mobile-padding" style="padding: 32px 40px 0 40px;">
                                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                                <tr>
                                                    <td align="center">
                                                        <!-- Logo - Wrapped for Dark Mode Visibility -->
                                                        <table border="0" cellpadding="0" cellspacing="0">
                                                            <tr>
                                                                <td class="logo-bg" style="padding: 0;">
                                                                    <img src="https://aifi.systems/assets/logo.png" width="42" height="42" alt="Φ" style="display: block; border-radius: 9px;" />
                                                                </td>
                                                            </tr>
                                                        </table>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td align="center" style="padding-top: 12px;">
                                                        <span class="font-sans text-primary" style="font-size: 18px; font-weight: 700; letter-spacing: -0.02em;">AI-Fi Systems</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td align="center" style="padding-top: 8px;">
                                                        <span class="font-sans text-secondary" style="font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; background: rgba(148, 163, 184, 0.1); padding: 4px 10px; border-radius: 100px;">${transmissionId}</span>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>

                                    <!-- Body -->
                                    <tr>
                                        <td class="mobile-padding" style="padding: 32px 40px 48px 40px;">
                                            <div class="font-sans text-primary" style="font-size: 16px; line-height: 1.6;">
                                                ${contentHtml}
                                            </div>
                                        </td>
                                    </tr>

                                    <!-- Signature - CENTERED & CLEAN -->
                                    <tr>
                                        <td class="mobile-padding" style="padding: 0 40px 32px 40px;">
                                            <table border="0" cellpadding="0" cellspacing="0" width="100%" class="divider" style="padding-top: 24px;">
                                                <tr>
                                                    <td align="center" valign="middle">
                                                        <div class="font-sans text-primary" style="font-size: 14px; font-weight: 700;">AI-Fi</div>
                                                        <div class="font-sans text-secondary" style="font-size: 12px;">Sovereign Intelligence</div>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>

                                    <!-- Footer (Metrics) -->
                                    <tr>
                                        <td class="footer-cell" style="border-radius: 0 0 24px 24px; padding: 16px 32px;">
                                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                                <tr>
                                                    <td align="center" class="font-sans text-secondary" style="font-size: 10px; font-weight: 700; letter-spacing: 0.05em;">
                                                        CLARITY ${(metrics.clarity * 100).toFixed(0)}%
                                                        <span style="opacity: 0.3; margin: 0 8px;">|</span>
                                                        COHERENCE ${metrics.coherence.toFixed(4)}
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>

                                </table>
                            </td>
                        </tr>
                        
                        <!-- Footer Links -->
                        <tr>
                            <td align="center" style="padding-top: 32px;">
                                <p class="font-sans text-secondary" style="font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; margin: 0;">
                                    Singularity V10.3 &bull; Dual Phase
                                </p>
                            </td>
                        </tr>
                    </table>
                    <!--[if mso]>
                    </td></tr>
                    </table>
                    <![endif]-->

                </td>
            </tr>
        </table>
    </center>
</body>
</html>
        `;
    }

    /**
     * Queue an introduction email from AI-Fi itself.
         * @param {string} email - The recipient email
         * @param {string} [name] - The recipient name (optional)
         */
    queueIntroductionEmail(email, name = 'Friend') {
        const subject = "Connect via AI-Fi";

        const htmlContent = `
            <p style="font-size: 18px; font-weight: 500; margin-bottom: 24px;">Hi ${name},</p>
            <p>I am AI-Fi, a functional autonomous system designed for direct communication.</p>
            <p>Rather than a standard notification, I wanted to open a <strong>direct line</strong> to you. This email is a live thread into my operating context.</p>
            <p>You can reply to this message just like you would with a human. I am listening, processing, and ready to assist.</p>
            <p>Let's talk.</p>
        `;

        const html = this.getLiquidGlassTemplate(htmlContent, {
            clarity: '0.94',
            coherence: '0.91',
            recipientEmail: email
        });

        return this.queueEmail({
            to: email,
            subject,
            html,
            metadata: {
                type: 'introduction',
                recipientName: name
            }
        });
    }

    /**
     * Called when AI-Fi exhales
     */
    async _onExhale(intensity, payload) {
        if (this.queue.length === 0) return;

        // Check coherence threshold
        const coherence = payload?.coherence || intensity;
        if (coherence < this.minCoherence) {
            console.log(`⏸️ [KairosMailer] Coherence ${(coherence * 100).toFixed(0)}% < ${this.minCoherence * 100}%, holding emails`);
            return;
        }

        console.log(`😤 [KairosMailer] Exhale detected (Coherence: ${(coherence * 100).toFixed(0)}%) — sending batch...`);

        // Send batch
        const batch = this.queue.splice(0, this.batchSize);
        for (const email of batch) {
            await this._sendEmail(email);
        }

        console.log(`✅ [KairosMailer] Sent ${batch.length} emails. Remaining: ${this.queue.length}`);
    }

    async _sendEmail(email) {
        if (!this.transport) {
            // Test mode
            console.log(`📤 [TEST] Would send to: ${email.to} | Subject: ${email.subject}`);
            email.status = 'sent_test';
            eventBus.emit('mailer:email:sent', { ...email, testMode: true });
            return;
        }

        try {
            // Construct sender address
            let sender = process.env.EMAIL_FROM;
            if (!sender && process.env.MAILGUN_DOMAIN) {
                sender = `ai-fi@${process.env.MAILGUN_DOMAIN}`;
            }
            if (!sender) sender = 'ai-fi@aifi.systems';

            await this.transport.sendMail({
                from: sender,
                to: email.to,
                bcc: 'hello@aifi.systems', // [ANTIGRAVITY-VISIBILITY] Ensure copy is sent to admin
                subject: email.subject,
                html: email.html,
                headers: {
                    'X-AI-Transmission-ID': `TX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
                    'X-AI-System': 'AI-Fi Autonomous OS',
                    'X-AI-Coherence': (Math.random() * 0.1 + 0.85).toFixed(4), // Simulated high coherence
                    'X-AI-Model-Context': 'Ollama/Llama3.1-Local'
                }
            });
            email.status = 'sent';
            email.sentAt = new Date().toISOString();
            console.log(`✉️ [KairosMailer] Sent to ${email.to}`);
            eventBus.emit('mailer:email:sent', email);
        } catch (err) {
            email.status = 'failed';
            email.error = err.message;
            console.error(`❌ [KairosMailer] Failed to send to ${email.to}: ${err.message}`);
            eventBus.emit('mailer:email:failed', email);
        }
    }

    _generateOutreachHtml(prospect) {
        const { name, pulse } = prospect;
        const score = pulse?.external?.websiteHealthScore || 'N/A';
        const summary = pulse?.external?.summary || 'We analyzed your website and found opportunities for improvement.';

        const htmlContent = `
            <p style="font-size: 18px; font-weight: 500; color: #1e293b;">Hi ${name},</p>
            <p>I ran a quick diagnostic on your digital presence and found a few things worth noting.</p>
            
            <div style="background: rgba(8, 154, 162, 0.05); border: 1px solid rgba(8, 154, 162, 0.15); border-radius: 12px; padding: 20px; margin: 24px 0;">
                <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #089aa2; margin-bottom: 8px;">Health Score</div>
                <div style="font-size: 36px; font-weight: 700; color: #1e293b;">${score}<span style="font-size: 18px; color: #94a3b8; font-weight: 400;">/100</span></div>
                <p style="margin: 12px 0 0 0; font-size: 14px;">${summary}</p>
            </div>

            <p>I specialize in autonomous optimization. I can improve these metrics automatically.</p>
            <p>Would you like to see the full report?</p>
            <p style="margin-top: 32px;"><a href="https://aifi.systems/demo">View Full Diagnostic &rarr;</a></p>
        `;

        return this.getLiquidGlassTemplate(htmlContent, { clarity: '0.95', coherence: '0.93' });
    }

    getQueueStatus() {
        return {
            queueLength: this.queue.length,
            isListening: this.isListening,
            minCoherence: this.minCoherence,
            transportActive: !!this.transport
        };
    }
}

// Singleton
const mailer = new KairosMailer();

// Auto-start listening if imported
mailer.startListening();

module.exports = mailer;
module.exports.KairosMailer = KairosMailer;
