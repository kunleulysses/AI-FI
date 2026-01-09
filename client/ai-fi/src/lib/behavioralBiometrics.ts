/**
 * Behavioral Biometrics Collector
 * 
 * Collects typing patterns, mouse movement, and scroll behavior
 * to create a unique behavioral signature for Sigil Resonance auth.
 * 
 * This runs in the browser and submits collected data periodically.
 */

// Typing pattern tracking
let keyTimestamps: number[] = [];
let keyIntervals: number[] = [];

// Mouse movement tracking  
let mouseVelocities: number[] = [];
let lastMouseX = 0;
let lastMouseY = 0;
let lastMouseTime = 0;

// Scroll behavior tracking
let scrollVelocities: number[] = [];
let lastScrollY = 0;
let lastScrollTime = 0;

/**
 * Calculate average key interval (typing rhythm)
 */
function getAvgKeyInterval(): number {
    if (keyIntervals.length < 5) return 0;
    const sum = keyIntervals.reduce((a, b) => a + b, 0);
    return Math.round(sum / keyIntervals.length);
}

/**
 * Generate hash of mouse velocity pattern
 */
function getMouseVelocityHash(): string {
    if (mouseVelocities.length < 10) return '';

    // Normalize velocities to 0-9 range and create pattern
    const normalized = mouseVelocities.slice(-50).map(v => {
        const n = Math.min(9, Math.floor(v / 100));
        return n.toString();
    });

    return normalized.join('');
}

/**
 * Get scroll signature (normalized velocity pattern)
 */
function getScrollSignature(): number[] {
    if (scrollVelocities.length < 5) return [];

    // Return last 20 normalized scroll velocities
    return scrollVelocities.slice(-20).map(v =>
        Math.min(1, Math.abs(v) / 500)
    );
}

/**
 * Initialize behavioral biometrics collection
 */
export function initBehavioralBiometrics() {
    if (typeof window === 'undefined') return;

    // Track keystrokes
    document.addEventListener('keydown', (e) => {
        const now = Date.now();
        if (keyTimestamps.length > 0) {
            const interval = now - keyTimestamps[keyTimestamps.length - 1];
            if (interval < 2000) { // Ignore long pauses
                keyIntervals.push(interval);
                // Keep last 100 intervals
                if (keyIntervals.length > 100) keyIntervals.shift();
            }
        }
        keyTimestamps.push(now);
        if (keyTimestamps.length > 100) keyTimestamps.shift();
    });

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (lastMouseTime > 0) {
            const dt = now - lastMouseTime;
            if (dt > 10 && dt < 500) { // Reasonable movement interval
                const dx = e.clientX - lastMouseX;
                const dy = e.clientY - lastMouseY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const velocity = (distance / dt) * 100; // px per 100ms
                mouseVelocities.push(velocity);
                if (mouseVelocities.length > 200) mouseVelocities.shift();
            }
        }
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        lastMouseTime = now;
    });

    // Track scroll behavior
    document.addEventListener('scroll', () => {
        const now = Date.now();
        const currentScrollY = window.scrollY;
        if (lastScrollTime > 0) {
            const dt = now - lastScrollTime;
            if (dt > 10 && dt < 500) {
                const dy = currentScrollY - lastScrollY;
                const velocity = (dy / dt) * 100; // px per 100ms
                scrollVelocities.push(velocity);
                if (scrollVelocities.length > 100) scrollVelocities.shift();
            }
        }
        lastScrollY = currentScrollY;
        lastScrollTime = now;
    });

    console.log('[BehavioralBiometrics] Collector initialized');
}

/**
 * Get current behavioral signature
 */
export function getBehavioralSignature() {
    return {
        avgKeyInterval: getAvgKeyInterval(),
        mouseVelocityHash: getMouseVelocityHash(),
        scrollSignature: getScrollSignature(),
        sampleSize: {
            keys: keyIntervals.length,
            mouse: mouseVelocities.length,
            scroll: scrollVelocities.length
        }
    };
}

/**
 * Submit behavioral profile to server
 */
export async function submitBehavioralProfile(): Promise<boolean> {
    const sigilToken = localStorage.getItem('sigilToken');
    if (!sigilToken) return false;

    const signature = getBehavioralSignature();

    // Need minimum samples
    if (signature.sampleSize.keys < 20 &&
        signature.sampleSize.mouse < 50 &&
        signature.sampleSize.scroll < 10) {
        console.log('[BehavioralBiometrics] Not enough samples yet');
        return false;
    }

    try {
        const res = await fetch('/api/ai-fi/auth/sigil/behavioral-profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sigilToken,
                ...signature
            })
        });

        const data = await res.json();
        console.log('[BehavioralBiometrics] Profile submitted:', data);
        return data.success;
    } catch (e) {
        console.error('[BehavioralBiometrics] Submit failed:', e);
        return false;
    }
}

/**
 * Reset collected data (e.g., on logout)
 */
export function resetBehavioralData() {
    keyTimestamps = [];
    keyIntervals = [];
    mouseVelocities = [];
    scrollVelocities = [];
    lastMouseX = 0;
    lastMouseY = 0;
    lastMouseTime = 0;
    lastScrollY = 0;
    lastScrollTime = 0;
}
