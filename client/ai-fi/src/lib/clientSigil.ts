/**
 * Client-Side Sigil Computation
 * 
 * Generates a unique, deterministic Sigil DNA component using WebCrypto.
 * This part of the Sigil is computed in the browser and combined with
 * server-side components for the final Sigil DNA.
 * 
 * Components used:
 * - Canvas fingerprint
 * - WebGL fingerprint
 * - Audio fingerprint
 * - User agent + language
 * - Timezone
 */

/**
 * Generate a canvas fingerprint
 */
async function getCanvasFingerprint(): Promise<string> {
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return '';

        canvas.width = 200;
        canvas.height = 50;

        // Draw some text with specific styling
        ctx.textBaseline = 'top';
        ctx.font = '14px Arial';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#f60';
        ctx.fillRect(125, 1, 62, 20);
        ctx.fillStyle = '#069';
        ctx.fillText('Sigil DNA 🔮', 2, 15);
        ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
        ctx.fillText('Sigil DNA 🔮', 4, 17);

        // Get data URL and hash it
        const dataUrl = canvas.toDataURL();
        return await sha256(dataUrl);
    } catch {
        return '';
    }
}

/**
 * Generate a WebGL fingerprint
 */
function getWebGLFingerprint(): string {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext | null;
        if (!gl) return '';

        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (!debugInfo) return '';

        const vendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);

        return `${vendor}|${renderer}`;
    } catch {
        return '';
    }
}

/**
 * Generate an audio fingerprint
 */
async function getAudioFingerprint(): Promise<string> {
    try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return '';

        const ctx = new AudioContext();
        const oscillator = ctx.createOscillator();
        const analyser = ctx.createAnalyser();
        const gain = ctx.createGain();
        const scriptProcessor = ctx.createScriptProcessor(4096, 1, 1);

        gain.gain.value = 0; // Mute output
        oscillator.type = 'triangle';
        oscillator.connect(analyser);
        analyser.connect(scriptProcessor);
        scriptProcessor.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start(0);

        // Get frequency data
        const frequencyData = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(frequencyData);

        oscillator.stop();
        ctx.close();

        // Create signature from frequency data
        const sample = Array.from(frequencyData.slice(0, 30));
        return sample.join(',');
    } catch {
        return '';
    }
}

/**
 * SHA-256 hash using WebCrypto
 */
async function sha256(message: string): Promise<string> {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Generate the client-side Sigil component
 */
export async function generateClientSigil(): Promise<{
    sigilComponent: string;
    entropy: number;
    components: {
        canvas: boolean;
        webgl: boolean;
        audio: boolean;
        meta: boolean;
    };
}> {
    // Collect fingerprint components
    const [canvasFp, audioFp] = await Promise.all([
        getCanvasFingerprint(),
        getAudioFingerprint()
    ]);
    const webglFp = getWebGLFingerprint();

    // Collect meta info
    const meta = [
        navigator.userAgent,
        navigator.language,
        Intl.DateTimeFormat().resolvedOptions().timeZone,
        screen.width + 'x' + screen.height,
        screen.colorDepth.toString(),
        navigator.hardwareConcurrency?.toString() || '',
        new Date().getTimezoneOffset().toString()
    ].join('|');

    // Combine all components
    const combined = `${canvasFp}::${webglFp}::${audioFp}::${meta}`;

    // Generate final hash
    const sigilComponent = await sha256(combined);

    // Calculate entropy (how many unique components we have)
    const components = {
        canvas: canvasFp.length > 0,
        webgl: webglFp.length > 0,
        audio: audioFp.length > 0,
        meta: meta.length > 50
    };
    const entropy = Object.values(components).filter(Boolean).length;

    console.log(`[ClientSigil] Generated with entropy ${entropy}/4`);

    return {
        sigilComponent: sigilComponent.slice(0, 32), // First 32 chars
        entropy,
        components
    };
}

/**
 * Combine client and server Sigil components
 */
export async function combineSigils(
    clientSigil: string,
    serverToken: string
): Promise<string> {
    const combined = `${clientSigil}::${serverToken}`;
    const finalHash = await sha256(combined);
    return `SIG-${finalHash.slice(0, 16)}-${finalHash.slice(16, 32)}`;
}

/**
 * Verify a Sigil matches the current device
 */
export async function verifySigilMatch(storedSigil: string): Promise<{
    matches: boolean;
    confidence: number;
}> {
    const { sigilComponent, entropy } = await generateClientSigil();

    // Extract the expected component from stored sigil
    // This is a simplified check - in production you'd verify properly
    const matches = storedSigil.includes(sigilComponent.slice(0, 8));
    const confidence = matches ? (entropy / 4) : 0;

    return { matches, confidence };
}
