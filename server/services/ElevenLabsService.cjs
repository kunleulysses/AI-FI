const https = require('https');

class ElevenLabsService {
    constructor() {
        this.apiKey = process.env.ELEVEN_LABS_API_KEY;
        this.defaultVoiceId = '21m00Tcm4TlvDq8ikWAM'; // "Rachel" (Stable/Popular default)
    }

    /**
     * Synthesize text to speech
     * Returns a Buffer of MP3 audio
     */
    async synthesize(text, voiceId = null) {
        if (!this.apiKey) {
            throw new Error('ELEVEN_LABS_API_KEY not configured');
        }

        const selectedVoice = voiceId || this.defaultVoiceId;

        console.log(`🎙️ [ElevenLabs] Synthesizing: "${text.substring(0, 30)}..." (${selectedVoice})`);

        return new Promise((resolve, reject) => {
            const options = {
                hostname: 'api.elevenlabs.io',
                path: `/v1/text-to-speech/${selectedVoice}`,
                method: 'POST',
                headers: {
                    'Accept': 'audio/mpeg',
                    'Content-Type': 'application/json',
                    'xi-api-key': this.apiKey
                }
            };

            const req = https.request(options, (res) => {
                const chunks = [];

                res.on('data', (chunk) => chunks.push(chunk));

                res.on('end', () => {
                    if (res.statusCode !== 200) {
                        try {
                            const errBody = Buffer.concat(chunks).toString();
                            console.error('ElevenLabs Error Body:', errBody);
                        } catch (e) { }
                        return reject(new Error(`ElevenLabs API Error: ${res.statusCode}`));
                    }
                    resolve(Buffer.concat(chunks));
                });
            });

            req.on('error', (e) => {
                console.error('ElevenLabs Request Error:', e);
                reject(e);
            });

            req.write(JSON.stringify({
                text: text,
                model_id: "eleven_monolingual_v1",
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75
                }
            }));

            req.end();
        });
    }
}

module.exports = new ElevenLabsService();
