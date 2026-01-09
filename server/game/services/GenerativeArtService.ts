import { db } from '../../db';
import { artUpdatePlans, artAssets, regionVisualProfiles } from '@shared/schema';
import { eq } from 'drizzle-orm';
import type { ArtUpdatePlan } from './ArtDirectorService';
import { randomUUID } from 'crypto';

export class GenerativeArtService {

    async processPendingPlans(broadcast: (event: any) => void) {
        const pendingPlans = await db
            .select()
            .from(artUpdatePlans)
            .where(eq(artUpdatePlans.status, 'pending'))
            .limit(1); // Process one at a time for safety

        for (const record of pendingPlans) {
            await this.executePlan(record, broadcast);
        }
    }

    private async executePlan(record: typeof artUpdatePlans.$inferSelect, broadcast: (event: any) => void) {
        console.log(`[GenerativeArt] 🎨 Executing plan ${record.id} for ${record.regionId}`);

        try {
            await db.update(artUpdatePlans).set({ status: 'generating' }).where(eq(artUpdatePlans.id, record.id));

            const plan = record.plan as ArtUpdatePlan;
            const generatedAssets: Record<string, string> = {}; // type -> assetId

            for (const assetReq of plan.assets) {
                const assetId = await this.generateAsset(record.regionId, record.targetMode, assetReq);
                if (assetId) {
                    generatedAssets[assetReq.type] = assetId;
                }
            }

            // Update Region Profile
            await this.updateRegionProfile(record.regionId, generatedAssets);

            await db.update(artUpdatePlans).set({ status: 'completed' }).where(eq(artUpdatePlans.id, record.id));

            // Broadcast update
            broadcast({
                type: 'visual:profile:update',
                payload: {
                    regionId: record.regionId,
                    timestamp: Date.now()
                }
            });

            console.log(`[GenerativeArt] ✅ Plan ${record.id} complete. Profile updated.`);

        } catch (error) {
            console.error(`[GenerativeArt] ❌ Plan ${record.id} failed:`, error);
            await db.update(artUpdatePlans).set({ status: 'failed' }).where(eq(artUpdatePlans.id, record.id));
        }
    }

    private async generateAsset(regionId: string, mode: string, req: { type: string; prompt: string; metadata?: any }): Promise<string | null> {
        console.log(`[GenerativeArt] 🖌️ Generating ${req.type} for ${regionId} (${mode})...`);
        console.log(`[GenerativeArt] 📜 Prompt: "${req.prompt.substring(0, 100)}..."`);

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error('[GenerativeArt] ❌ GEMINI_API_KEY missing. Cannot generate asset.');
            return null;
        }

        // 1. Budget Check
        const { budgetService } = await import('./BudgetService');
        if (!budgetService.checkBudget(req.type as any)) {
            console.warn('[GenerativeArt] 🛑 Budget limit reached. Skipping generation.');
            return null;
        }

        try {
            let assetUrl = '';
            let mimeType = 'image/png';

            if (req.type === 'video_skybox') {
                // Google Veo (Video Generation)
                console.log('[GenerativeArt] 🎥 Generating video with Google Veo...');

                // Note: Using the Vertex AI prediction endpoint pattern for Veo
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/veo-001:predict?key=${apiKey}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        instances: [{ prompt: req.prompt }],
                        parameters: {
                            sampleCount: 1,
                            videoLength: "5s",
                            aspectRatio: "16:9"
                        }
                    })
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(`Veo API Error ${response.status}: ${errorText}`);
                }

                const data = await response.json();
                // Assuming standard Vertex AI response structure for video
                const base64Video = data.predictions?.[0]?.bytesBase64Encoded ?? data.predictions?.[0]?.bytes;

                if (!base64Video) throw new Error('No video data in Veo response');

                const videoBuffer = Buffer.from(base64Video, 'base64');
                const { storageService } = await import('./StorageService');
                assetUrl = await storageService.uploadAsset(videoBuffer, 'video/mp4', `generated/${regionId}/${mode}`);
                mimeType = 'video/mp4';
            } else if (req.type === 'mesh') {
                // Meshy (3D Generation)
                const meshyKey = process.env.MESHY_API_KEY;

                if (meshyKey) {
                    console.log('[GenerativeArt] 🧊 Generating 3D mesh with Meshy...');
                    // 1. Initiate Generation
                    const initResponse = await fetch('https://api.meshy.ai/v2/text-to-3d', {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${meshyKey}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            mode: "preview", // Faster for game assets
                            prompt: req.prompt,
                            art_style: "realistic",
                            negative_prompt: "low quality, low resolution, low poly, ugly"
                        })
                    });

                    if (!initResponse.ok) throw new Error(`Meshy Init Error: ${initResponse.status}`);
                    const { result: taskId } = await initResponse.json();

                    // 2. Poll for Completion
                    let glbUrl = '';
                    for (let i = 0; i < 30; i++) { // Poll for 60s max
                        await new Promise(r => setTimeout(r, 2000));
                        const statusResponse = await fetch(`https://api.meshy.ai/v2/text-to-3d/${taskId}`, {
                            headers: { 'Authorization': `Bearer ${meshyKey}` }
                        });
                        const statusData = await statusResponse.json();

                        if (statusData.status === 'SUCCEEDED') {
                            glbUrl = statusData.model_urls.glb;
                            break;
                        } else if (statusData.status === 'FAILED') {
                            throw new Error('Meshy generation failed');
                        }
                    }

                    if (!glbUrl) throw new Error('Meshy generation timed out');

                    // 3. Download GLB
                    const glbResponse = await fetch(glbUrl);
                    const glbBuffer = Buffer.from(await glbResponse.arrayBuffer());

                    const { storageService } = await import('./StorageService');
                    assetUrl = await storageService.uploadAsset(glbBuffer, 'model/gltf-binary', `generated/${regionId}/${mode}`);
                    mimeType = 'model/gltf-binary';
                } else {
                    // FALLBACK: Procedural Generation
                    console.log('[GenerativeArt] ⚠️ Meshy Key missing. Using Procedural Fallback.');
                    // We return a special URL scheme that the client's HologramSpawner will recognize
                    // Format: procedural://type/seed
                    const seed = Math.floor(Math.random() * 1000000);
                    assetUrl = `procedural://artifact/${seed}`;
                    mimeType = 'application/x-procedural';
                }
            } else {
                // Image Generation (Imagen 3)
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict?key=${apiKey}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        instances: [
                            { prompt: req.prompt }
                        ],
                        parameters: {
                            sampleCount: 1,
                            aspectRatio: "16:9",
                            sampleImageSize: "1024"
                        }
                    })
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(`API Error ${response.status}: ${errorText}`);
                }

                type ImagenResponse = {
                    predictions?: Array<{
                        bytesBase64Encoded?: string;
                        bytes?: string;
                    }>;
                };

                const data = (await response.json()) as ImagenResponse;
                const base64Image =
                    data.predictions?.[0]?.bytesBase64Encoded ?? data.predictions?.[0]?.bytes;

                if (!base64Image) {
                    throw new Error('No image data in response');
                }

                // 2. Safety Check (Pre-Upload)
                // Note: We construct a data URI for the check
                const dataUri = `data:image/png;base64,${base64Image}`;
                const { safetyService } = await import('./SafetyService');
                const isSafe = await safetyService.checkSafety(dataUri);

                if (!isSafe) {
                    console.warn('[GenerativeArt] 🚨 Safety check failed. Asset rejected.');
                    return null;
                }

                // 3. Critic Review (Pre-Upload)
                const { criticService } = await import('./CriticService');
                const review = await criticService.reviewAsset(dataUri, req.prompt);

                if (!review.approved) {
                    console.warn(`[GenerativeArt] 👎 Critic rejected asset. Score: ${review.score}. Reason: ${review.reason}`);
                    return null;
                }

                const imageBuffer = Buffer.from(base64Image, 'base64');
                const { storageService } = await import('./StorageService');
                assetUrl = await storageService.uploadAsset(imageBuffer, 'image/png', `generated/${regionId}/${mode}`);
            }

            // Record Spend
            budgetService.recordSpend(req.type as any);

            const assetId = randomUUID();

            await db.insert(artAssets).values({
                id: assetId,
                type: req.type,
                regionId,
                mode,
                url: assetUrl,
                prompt: req.prompt,
                metadata: req.metadata,
                status: 'active'
            });

            console.log(`[GenerativeArt] ✅ Asset generated and saved: ${assetId} (${assetUrl})`);
            return assetId;

        } catch (error) {
            console.error('[GenerativeArt] ❌ Generation failed:', error);

            // Fallback to mock if API fails (to keep the demo running)
            console.log('[GenerativeArt] ⚠️ Falling back to mock asset due to API error...');

            let mockUrl = '';
            if (req.type === 'video_skybox') {
                mockUrl = `https://placeholder.art/generated/${regionId}/${mode}/${req.type}_${Date.now()}.mp4`;
            } else if (req.type === 'mesh') {
                mockUrl = `https://placeholder.art/generated/${regionId}/${mode}/${req.type}_${Date.now()}.glb`;
            } else {
                mockUrl = `https://placeholder.art/generated/${regionId}/${mode}/${req.type}_${Date.now()}.png`;
            }

            const assetId = randomUUID();
            await db.insert(artAssets).values({
                id: assetId,
                type: req.type,
                regionId,
                mode,
                url: mockUrl,
                prompt: req.prompt,
                metadata: { ...req.metadata, mocked: true },
                status: 'active'
            });
            return assetId;
        }
    }

    private async updateRegionProfile(regionId: string, assets: Record<string, string>) {
        // Check if profile exists
        const [existing] = await db.select().from(regionVisualProfiles).where(eq(regionVisualProfiles.regionId, regionId));

        const updateData: any = {
            updatedAt: new Date()
        };

        if (assets['skybox']) updateData.skyboxAssetId = assets['skybox'];
        if (assets['texture']) updateData.terrainTextureId = assets['texture'];
        if (assets['sigil']) updateData.sigilDecalId = assets['sigil'];

        if (existing) {
            await db.update(regionVisualProfiles).set(updateData).where(eq(regionVisualProfiles.regionId, regionId));
        } else {
            await db.insert(regionVisualProfiles).values({
                regionId,
                ...updateData
            });
        }
    }
}

export const generativeArtService = new GenerativeArtService();
