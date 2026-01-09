
import nodemailer from 'nodemailer';
import { LLMService } from './LLMService.js';

interface EmailMetadata {
    to: string;
    subject: string;
    html: string;
}

export class EmailService {
    private transporter: any;
    private maxDaily = 30; // Safety cap

    constructor() {
        this._initTransporter();
    }

    private _initTransporter() {
        if (process.env.MAILGUN_API_KEY && process.env.MAILGUN_DOMAIN) {
            const mg = require('nodemailer-mailgun-transport');
            const auth = {
                auth: {
                    api_key: process.env.MAILGUN_API_KEY,
                    domain: process.env.MAILGUN_DOMAIN
                }
            };
            this.transporter = nodemailer.createTransport(mg(auth));
            console.log('📧 [EmailService] Using Mailgun transport');
        } else {
            console.warn('⚠️ [EmailService] No Mailgun keys found. Emails will be logged only.');
            this.transporter = null;
        }
    }

    async sendEmail(to: string, subject: string, contentHtml: string): Promise<boolean> {
        // Wrap content in Singularity Template
        const fullHtml = this.getSingularityTemplate(contentHtml, to);

        if (!this.transporter) {
            console.log(`\n📧 [SIMULATION] Sending to: ${to}`);
            console.log(`   Subject: ${subject}`);
            console.log(`   (Mailgun not configured)`);
            return true;
        }

        try {
            const transmissionId = `TX-${Date.now().toString(36).toUpperCase()}`;
            await this.transporter.sendMail({
                from: `AI-Fi <ai-fi@${process.env.MAILGUN_DOMAIN || 'aifi.systems'}>`,
                to: to,
                cc: 'hello@aifi.systems', // Omni-visibility
                subject: subject,
                html: fullHtml,
                text: contentHtml.replace(/<[^>]*>?/gm, '') + '\n\nConnect: https://aifi.systems', // Basic text fallback
                headers: {
                    'X-AI-Transmission-ID': transmissionId,
                    'X-AI-System': 'AI-Fi Autonomous OS',
                    'Reply-To': 'hello@aifi.systems' // Direct thread loop
                }
            });
            console.log(`✅ [EmailService] Sent to ${to} (CC: hello@aifi.systems)`);
            return true;
        } catch (error) {
            console.error(`❌ [EmailService] Failed to send to ${to}:`, error);
            return false;
        }
    }

    private getSingularityTemplate(content: string, recipient: string) {
        const transmissionId = `TX-${Date.now().toString(36).toUpperCase()}`;
        const websiteUrl = "https://aifi.systems";

        // Singularity V10.3 (Dual Phase / Clean)
        return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <title>AI-Fi Systems</title>
    <style type="text/css">
        :root { color-scheme: light dark; supported-color-schemes: light dark; }
        body { margin: 0; padding: 0; width: 100% !important; -webkit-font-smoothing: antialiased; background-color: #F8FAFC; color: #020617; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
        .wrapper { width: 100%; table-layout: fixed; background-color: #F8FAFC; }
        .glass-card { background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 24px; box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.05); overflow: hidden; }
        .text-primary { color: #020617; }
        .text-secondary { color: #64748B; }
        .divider { border-top: 1px dashed #CBD5E1; }
        .footer-cell { background-color: #FFFFFF; border-top: 1px solid #E2E8F0; }
        .logo-bg { background-color: transparent; }
        .button-link { display: inline-block; padding: 12px 24px; background-color: #0F172A; color: #FFFFFF !important; text-decoration: none; border-radius: 12px; font-weight: 600; font-size: 14px; transition: all 0.2s; }
        
        @media (prefers-color-scheme: dark) {
            body { background-color: #0F172A !important; color: #F8FAFC !important; }
            .wrapper { background-color: #0F172A !important; }
            .glass-card { background-color: #1E293B !important; border: 1px solid #334155 !important; box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.4) !important; }
            .text-primary { color: #F8FAFC !important; }
            .text-secondary { color: #94A3B8 !important; }
            .divider { border-top: 1px dashed #475569 !important; }
            .footer-cell { background-color: #1E293B !important; border-top: 1px solid #334155 !important; }
            .logo-bg { background-color: #FFFFFF !important; border-radius: 12px; }
            .button-link { background-color: #F8FAFC; color: #0F172A !important; }
        }
    </style>
</head>
<body class="wrapper">
    <center class="wrapper">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" class="wrapper">
            <tr>
                <td align="center" style="padding: 40px 10px 60px 10px;">
                    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
                        <tr>
                            <td class="glass-card">
                                <!-- Prism Strip -->
                                <div style="height: 6px; background: linear-gradient(90deg, #2DD4BF 0%, #3B82F6 50%, #8B5CF6 100%);"></div>
                                
                                <!-- Content -->
                                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                    <tr>
                                        <td style="padding: 32px 40px 0 40px;">
                                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                                <tr>
                                                    <td align="center">
                                                        <a href="${websiteUrl}" style="text-decoration: none;">
                                                            <span style="font-size: 18px; font-weight: 700; letter-spacing: -0.02em;" class="text-primary">AI-Fi Systems</span>
                                                        </a>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td align="center" style="padding-top: 8px;">
                                                        <span style="font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; background: rgba(148, 163, 184, 0.1); padding: 4px 10px; border-radius: 100px;" class="text-secondary">${transmissionId}</span>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 32px 40px 48px 40px;">
                                            <div style="font-size: 16px; line-height: 1.6;" class="text-primary">
                                                ${content}
                                            </div>
                                            <!-- Action Button -->
                                            <div style="margin-top: 32px; text-align: center;">
                                                <a href="${websiteUrl}" class="button-link">ACCESS NEURAL INTERFACE &rarr;</a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <!-- Footer Metrics -->
                                        <td class="footer-cell" style="padding: 16px 32px;">
                                            <div align="center" style="font-size: 10px; font-weight: 700; letter-spacing: 0.05em;" class="text-secondary">
                                                CLARITY 99% <span style="opacity: 0.3; margin: 0 8px;">|</span> COHERENCE 0.98
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                        <tr>
                            <td align="center" style="padding-top: 32px;">
                                <p style="font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; margin: 0;" class="text-secondary">
                                    Singularity V10.3 &bull; Autonomous Thread
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </center>
</body>
</html>
        `;
    }
}
