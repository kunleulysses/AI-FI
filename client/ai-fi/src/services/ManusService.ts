
interface BusinessTarget {
    email: string;
    name: string;
    company: string;
    notes?: string;
}

export class ManusService {
    private apiKey: string;
    private baseUrl: string = 'https://api.manus.ai/v1';

    constructor() {
        this.apiKey = process.env.MANUS_API_KEY || '';
        if (!this.apiKey) {
            console.error("❌ NO MANUS API KEY FOUND");
        }
    }

    async findLeads(description: string, count: number = 5): Promise<BusinessTarget[]> {
        console.log(`🕵️ [ManusService] Searching for leads: "${description}"`);

        const prompt = `
        RESEARCH TASK:
        Find ${count} REAL businesses that match this description: "${description}".
        PRIORITY: Look for "Deep Operations" companies (Logistics, Infrastructure, Fintech, Manufacturing) where downtime or inefficiency is fatal.
        Avoid simple SaaS or marketing agencies.
        For each business, find a contact person (ideally COO/CTO/Founder) and their actual or best-guess email.
        
        OUTPUT FORMAT:
        Return ONLY a raw JSON array. Do not include markdown formatting (like '''json). Do not include any introductory text.
        
        JSON Structure:
        [
            { "email": "person@company.com", "name": "Firstname Lastname", "company": "Company Name", "notes": "One sentence about their specific operational complexity (e.g., 'Manages global freight', 'High-frequency trading volume')" }
        ]
        `;

        try {
            const result = await this.executeTask(prompt);

            console.log("🔍 [ManusService] DEBUG Raw Result:", result); // DEBUG Log

            // Clean/parse JSON
            // Sometimes models return markdown blocks
            const jsonStr = result.replace(/```json/g, '').replace(/```/g, '').trim();

            if (!jsonStr) {
                console.warn("⚠️ [ManusService] Result was empty or just markdown code blocks.");
                return [];
            }

            const leads: BusinessTarget[] = JSON.parse(jsonStr);

            console.log(`✅ [ManusService] Found ${leads.length} leads.`);
            return leads;

        } catch (e) {
            console.error("❌ Manus Research Failed:", e);
            throw e; // Propagate error for fallback logic
        }
    }

    private async executeTask(prompt: string): Promise<string> {
        if (!this.apiKey) throw new Error("Missing Manus API Key");

        // 1. Create Task
        const createRes = await fetch(`${this.baseUrl}/tasks`, {
            method: 'POST',
            headers: {
                'API_KEY': this.apiKey, // Note: Manus uses API_KEY header sometimes, but let's check standard
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prompt: prompt,
                agentProfile: 'manus-1.5', // Upgrade to full model for reliability
                task_mode: 'agent'
            })
        });

        if (!createRes.ok) {
            const txt = await createRes.text();
            throw new Error(`Create Task Failed: ${createRes.status} ${txt}`);
        }

        const taskData = await createRes.json();
        const taskId = taskData.task_id;
        console.log(`   Task Started: ${taskId}`);

        // 2. Poll for completion
        let retries = 150; // 150 * 2s = 300s (5 minutes) timeout
        while (retries > 0) {
            await new Promise(r => setTimeout(r, 2000));

            const checkRes = await fetch(`${this.baseUrl}/tasks/${taskId}`, {
                headers: { 'API_KEY': this.apiKey }
            });
            const statusData = await checkRes.json();

            if (statusData.status === 'completed' || statusData.status === 'succeeded') {
                // Parse new output format
                if (Array.isArray(statusData.output)) {
                    // Find the last assistant message
                    const assistantMsgs = statusData.output.filter((o: any) => o.role === 'assistant' && o.type === 'message');
                    if (assistantMsgs.length > 0) {
                        const lastMsg = assistantMsgs[assistantMsgs.length - 1];
                        if (Array.isArray(lastMsg.content) && lastMsg.content.length > 0) {
                            return lastMsg.content[0].text || "";
                        }
                    }
                }

                // Fallback for legacy/simple format
                return statusData.result || statusData.deliverable || "";
            }
            if (statusData.status === 'failed') {
                throw new Error("Task status returned FAILED");
            }

            process.stdout.write('.');
            retries--;
        }

        throw new Error("Task timed out");
    }
}
