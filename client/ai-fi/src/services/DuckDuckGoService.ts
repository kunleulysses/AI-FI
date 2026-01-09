
import * as cheerio from 'cheerio';
// import { LLMService } from './LLMService.js'; // Not needed for simple scraping

interface BusinessTarget {
    email: string;
    name: string;
    company: string;
    notes?: string;
}

export class DuckDuckGoService {
    // DDG blocks automated requests, so we use a curated seed list for high-entropy sectors.
    // This provides a "Free Scout" capability without needing an API key.

    constructor() { }

    async findLeads(query: string, count: number = 5): Promise<BusinessTarget[]> {
        console.log(`🦆 [DuckDuckGo] Fallback Search (Seeded): "${query}"`);

        // Seeds for our target verticals (High-Entropy / Deep Operations)
        const seeds: Record<string, string[]> = {
            'logistics': [
                'https://www.chrobinson.com/en-us/', 'https://www.xpo.com/', 'https://www.maersk.com/',
                'https://www.freightos.com/', 'https://www.flexport.com/', 'https://www.convoy.com/',
                'https://www.dhl.com/', 'https://www.fedex.com/', 'https://www.ups.com/',
                'https://www.dbschenker.com/', 'https://www.kuehne-nagel.com/', 'https://www.geodis.com/',
                'https://www.dsjv.com/', 'https://www.expeditors.com/', 'https://www.hubgroup.com/',
                'https://www.arcbest.com/', 'https://www.olddominion.com/', 'https://www.yrc.com/',
                'https://www.werner.com/', 'https://www.schneider.com/', 'https://www.jbht.com/'
            ],
            'property': [
                'https://www.cbre.com/', 'https://www.jll.com/', 'https://www.cushmanwakefield.com/',
                'https://www.colliers.com/', 'https://www.prologis.com/', 'https://www.avisonyoung.com/',
                'https://www.marcusmillichap.com/', 'https://www.savills.com/', 'https://www.knightfrank.com/',
                'https://www.newmarkrr.com/', 'https://www.lee-associates.com/', 'https://www.transwestern.com/',
                'https://www.kidder.com/', 'https://www.matthews.com/', 'https://www.svn.com/',
                'https://www.berkadia.com/', 'https://www.northmarq.com/', 'https://www.walker dunlop.com/'
            ],
            'manager': [
                'https://www.greystar.com/', 'https://www.lincolnapts.com/', 'https://www.bozzuto.com/',
                'https://www.related.com/', 'https://www.equityapartments.com/', 'https://www.avalonbay.com/',
                'https://www.udr.com/', 'https://www.maac.com/', 'https://www.camdenliving.com/',
                'https://www.essexapartmenthomes.com/', 'https://www.aimco.com/', 'https://www.bellpartnersinc.com/',
                'https://www.fpi.com/', 'https://www.winncompanies.com/', 'https://www.bmg.com/'
            ],
            'cybersecurity': [
                'https://www.paloaltonetworks.com/', 'https://www.crowdstrike.com/', 'https://www.darktrace.com/',
                'https://www.sentinelone.com/', 'https://www.fortinet.com/', 'https://www.checkpoint.com/',
                'https://www.trellix.com/', 'https://www.trendmicro.com/', 'https://www.rapid7.com/',
                'https://www.qualys.com/', 'https://www.tanium.com/', 'https://www.zscaler.com/',
                'https://www.okta.com/', 'https://www.cyberark.com/', 'https://www.proofpoint.com/',
                'https://www.mimecast.com/', 'https://www.varonis.com/', 'https://www.tenable.com/'
            ],
            'healthcare': [
                'https://www.hcahealthcare.com/', 'https://www.tenethealth.com/', 'https://www.mayoclinic.org/',
                'https://www.clevelandclinic.org/', 'https://www.kp.org/', 'https://www.providence.org/',
                'https://www.upmc.com/', 'https://www.ascension.org/', 'https://www.commonspirit.org/',
                'https://www.trinity-health.org/', 'https://www.chs.net/', 'https://www.uhs.com/',
                'https://www.lifepointhealth.net/', 'https://www.primehealthcare.com/', 'https://www.bonsecours.com/'
            ],
            'finance': [
                'https://www.blackrock.com/', 'https://www.vanguard.com/', 'https://www.statestreet.com/',
                'https://www.fidelity.com/', 'https://www.schwab.com/', 'https://www.jpmorgan.com/',
                'https://www.goldmansachs.com/', 'https://www.morganstanley.com/', 'https://www.citi.com/',
                'https://www.bankofamerica.com/', 'https://www.wellsfargo.com/', 'https://www.usbank.com/',
                'https://www.pnc.com/', 'https://www.capitalone.com/', 'https://www.td.com/'
            ]
        };

        let potentialUrls: string[] = [];
        const lowerQuery = query.toLowerCase();

        // 1. Find matching seeds based on query keywords
        for (const [key, urls] of Object.entries(seeds)) {
            if (lowerQuery.includes(key)) {
                potentialUrls.push(...urls);
            }
        }

        // If no semantic match, fallback to some general diverse targets
        if (potentialUrls.length === 0) {
            potentialUrls = [
                'https://www.cbre.com/',
                'https://www.chrobinson.com/en-us/'
            ];
        }

        console.log(`   Found ${potentialUrls.length} seed URLs for this topic. Scanning for contacts...`);

        // 2. Visit sites and scrape emails
        const leads: BusinessTarget[] = [];

        for (const url of potentialUrls) {
            if (leads.length >= count) break;

            try {
                process.stdout.write(`   Scanning ${url}... `);
                const lead = await this.scrapeSite(url);
                if (lead) {
                    leads.push(lead);
                    console.log(`✅ Found: ${lead.email}`);
                } else {
                    console.log(`❌ No email found.`);
                }
            } catch (e) {
                console.log(`❌ Error scanning: ${(e as Error).message}`);
            }
        }

        return leads;
    }

    private async scrapeSite(url: string): Promise<BusinessTarget | null> {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000); // 8s timeout per site

        try {
            const res = await fetch(url, {
                signal: controller.signal,
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                }
            });
            clearTimeout(timeout);

            if (!res.ok) return null;
            const html = await res.text();

            // Regex for email
            const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi;
            const emails = html.match(emailRegex);

            let finalEmail = "";
            let method = "Scraped";

            if (emails && emails.length > 0) {
                // Filter junk emails
                const validEmails = emails.filter(e =>
                    !e.includes('example.com') &&
                    !e.includes('wix.com') &&
                    !e.includes('sentry.io') &&
                    !e.includes('bootstrap') &&
                    !e.includes('react') &&
                    !e.includes('node_modules') &&
                    !e.includes('.png') &&
                    !e.includes('.jpg')
                );
                if (validEmails.length > 0) {
                    finalEmail = validEmails[0];
                }
            }

            // Fallback: Infer email if site is valid but no email found
            if (!finalEmail) {
                const hostname = new URL(url).hostname.replace('www.', '');
                finalEmail = `info@${hostname}`;
                method = "Inferred";
            }

            // Guess Name/Company from URL/Title
            const $ = cheerio.load(html);
            const title = $('title').text().trim();
            const companyName = title.split(/[|-]/)[0].trim() || new URL(url).hostname;

            return {
                email: finalEmail,
                name: "Decision Maker", // Generic fallback
                company: companyName,
                notes: `Scouted via Seeded Lookup (${method}) from ${url}`
            };

        } catch (e) {
            clearTimeout(timeout);
            throw e;
        }
    }
}
