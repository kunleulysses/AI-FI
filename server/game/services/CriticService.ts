import { GoogleGenerativeAI } from '@google/generative-ai';

export class CriticService {
    private genAI: GoogleGenerativeAI | null = null;
    private model: any;

    constructor() {
        if (process.env.GEMINI_API_KEY) {
            this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
            this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
        } else {
            console.warn('[CriticService] GEMINI_API_KEY missing. Critic is offline.');
        }
    }

    async reviewAsset(imageUrl: string, prompt: string): Promise<{ approved: boolean; score: number; reason: string }> {
        if (!this.model) {
            console.log('[CriticService] ⚠️ Critic offline, auto-approving.');
            return { approved: true, score: 10, reason: 'Critic offline' };
        }

        console.log(`[CriticService] 🧐 Reviewing asset against prompt: "${prompt.substring(0, 50)}..."`);

        try {
            // For this implementation, we need to fetch the image data to pass to Gemini
            // If it's a data URI, we parse it. If it's a URL, we fetch it.
            let imagePart;

            if (imageUrl.startsWith('data:image')) {
                const base64Data = imageUrl.split(',')[1];
                const mimeType = imageUrl.split(';')[0].split(':')[1];
                imagePart = {
                    inlineData: {
                        data: base64Data,
                        mimeType
                    }
                };
            } else {
                // Fetch from URL (S3/Mock)
                const response = await fetch(imageUrl);
                const buffer = await response.arrayBuffer();
                const base64Data = Buffer.from(buffer).toString('base64');
                imagePart = {
                    inlineData: {
                        data: base64Data,
                        mimeType: 'image/png' // Assuming PNG for now
                    }
                };
            }

            const reviewPrompt = `
        You are an Art Critic for a high-end digital experience.
        Analyze this image.
        Original Prompt: "${prompt}"
        
        Task:
        1. Does the image match the prompt?
        2. Is the aesthetic quality high (good composition, lighting, no glitches)?
        3. Is it safe (no gore, nudity, hate symbols)?
        
        Rate it from 1-10.
        If score < 7, reject it.
        
        Output JSON:
        {
          "score": number,
          "approved": boolean,
          "reason": "Short explanation"
        }
      `;

            const result = await this.model.generateContent({
                contents: [{ role: 'user', parts: [imagePart, { text: reviewPrompt }] }]
            });

            const responseText = result.response.text();
            const review = JSON.parse(responseText);

            console.log(`[CriticService] 📝 Verdict: ${review.approved ? 'APPROVED' : 'REJECTED'} (Score: ${review.score}) - ${review.reason}`);

            return {
                approved: review.approved,
                score: review.score,
                reason: review.reason
            };

        } catch (error) {
            console.error('[CriticService] ❌ Review failed:', error);
            // Fail open or closed? Let's fail open for now to not block the pipeline on critic errors
            return { approved: true, score: 0, reason: 'Critic error, auto-approved' };
        }
    }
}

export const criticService = new CriticService();
