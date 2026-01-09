const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const SpiralMemory = require('../consciousness/core/SpiralMemoryFacade.cjs');

// Helper to hash passwords (scrypt)
const scryptAsync = require('util').promisify(crypto.scrypt);

async function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const buf = await scryptAsync(password, salt, 64);
    return `${buf.toString('hex')}.${salt}`;
}

async function comparePasswords(supplied, stored) {
    const [hashed, salt] = stored.split('.');
    const hashedBuf = Buffer.from(hashed, 'hex');
    const suppliedBuf = await scryptAsync(supplied, salt, 64);
    return crypto.timingSafeEqual(hashedBuf, suppliedBuf);
}

// POST /api/register
router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        const userKey = `user_email_${email}`;
        const existing = await SpiralMemory.retrieveRaw(userKey);
        if (existing && existing.data) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const hashedPassword = await hashPassword(password);
        const newUser = {
            id: Date.now(),
            email,
            password: hashedPassword,
            profile: { created: Date.now() }
        };

        await SpiralMemory.storeRaw(userKey, newUser);
        console.log(`[LegacyAuth] Registered user: ${email}`);

        res.json({ success: true, user: { email, id: newUser.id } });
    } catch (err) {
        console.error('[LegacyAuth] Register error:', err);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// POST /api/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        const userKey = `user_email_${email}`;
        const stored = await SpiralMemory.retrieveRaw(userKey);

        if (!stored || !stored.data) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const user = stored.data;
        const isValid = await comparePasswords(password, user.password);

        if (!isValid) {
            console.warn(`[LegacyAuth] Failed login attempt for ${email}`);
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        console.log(`[LegacyAuth] Successful login for ${email}`);

        // Return user info (frontend expects this)
        res.json({
            id: user.id,
            email: user.email,
            profile: user.profile
        });

    } catch (err) {
        console.error('[LegacyAuth] Login error:', err);
        res.status(500).json({ error: 'Login failed' });
    }
});

module.exports = router;
