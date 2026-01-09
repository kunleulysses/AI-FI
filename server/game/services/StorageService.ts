import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'crypto';

export class StorageService {
    private s3Client: S3Client | null = null;
    private bucketName: string;

    constructor() {
        this.bucketName = process.env.AWS_BUCKET_NAME || 'aion-assets';

        if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && process.env.AWS_REGION) {
            this.s3Client = new S3Client({
                region: process.env.AWS_REGION,
                credentials: {
                    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
                }
            });
            console.log('[StorageService] ☁️ S3 Client initialized');
        } else {
            console.warn('[StorageService] ⚠️ AWS credentials missing. Storage will be mocked.');
        }
    }

    async uploadAsset(data: Buffer | string, mimeType: string, folder: string = 'generated'): Promise<string> {
        const filename = `${folder}/${randomUUID()}.${this.getExtension(mimeType)}`;

        if (this.s3Client) {
            try {
                const command = new PutObjectCommand({
                    Bucket: this.bucketName,
                    Key: filename,
                    Body: data,
                    ContentType: mimeType,
                    ACL: 'public-read' // Assuming public bucket for game assets
                });

                await this.s3Client.send(command);

                // Construct public URL (assuming standard S3 URL format)
                // In prod, this might be a CloudFront URL
                const region = process.env.AWS_REGION || 'us-east-1';
                return `https://${this.bucketName}.s3.${region}.amazonaws.com/${filename}`;

            } catch (error) {
                console.error('[StorageService] ❌ S3 Upload failed:', error);
                throw error;
            }
        } else {
            // Fallback for dev/demo without keys
            console.log(`[StorageService] 💾 Mock upload: ${filename} (${data.length} bytes)`);
            // Return a data URI if it's a string (base64), otherwise a placeholder
            if (typeof data === 'string' && data.startsWith('data:')) {
                return data; // Pass through data URI
            }
            return `https://mock-storage.local/${filename}`;
        }
    }

    private getExtension(mimeType: string): string {
        switch (mimeType) {
            case 'image/png': return 'png';
            case 'image/jpeg': return 'jpg';
            case 'video/mp4': return 'mp4';
            case 'model/gltf-binary': return 'glb';
            default: return 'bin';
        }
    }
}

export const storageService = new StorageService();
