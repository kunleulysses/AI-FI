/**
 * AI-Fi Auth API (HS256, simple user store)
 */
const express = require('express');
const router = express.Router();
const Storage = require('../utils/storage.cjs');
const { signToken, verifyToken, hashPassword, comparePassword } = require('../utils/auth.cjs');

const requireFields = (body, fields) => fields.filter((f) => !body[f]);

// POST /api/ai-fi/auth/register
router.post('/auth/register', async (req, res) => {
  const { email, password, tenantId } = req.body || {};
  const missing = requireFields(req.body || {}, ['email', 'password']);
  if (missing.length) return res.status(400).json({ error: 'Missing fields', fields: missing });

  try {
    const existing = await Storage.getUser(email);
    if (existing) return res.status(409).json({ error: 'User already exists' });

    const passwordHash = await hashPassword(password);
    const now = new Date().toISOString();
    await Storage.saveUser({
      email,
      passwordHash,
      tenantId: tenantId || 'default',
      createdAt: now,
      updatedAt: now
    });

    const token = signToken({ sub: email, tenantId: tenantId || 'default', email });
    res.json({ token, user: { email, tenantId: tenantId || 'default' } });
  } catch (error) {
    console.error('[Auth] register failed', error);
    res.status(500).json({ error: 'Register failed' });
  }
});

// POST /api/ai-fi/auth/login
router.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const missing = requireFields(req.body || {}, ['email', 'password']);
  if (missing.length) return res.status(400).json({ error: 'Missing fields', fields: missing });

  try {
    const user = await Storage.getUser(email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await comparePassword(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = signToken({ sub: email, tenantId: user.tenantId || 'default', email });
    res.json({ token, user: { email, tenantId: user.tenantId || 'default' } });
  } catch (error) {
    console.error('[Auth] login failed', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// GET /api/ai-fi/auth/me
router.get('/auth/me', async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' });
  const token = auth.split(' ')[1];
  const decoded = verifyToken(token);
  if (!decoded) return res.status(401).json({ error: 'Invalid token' });
  res.json({ user: { email: decoded.email, tenantId: decoded.tenantId || 'default' } });
});

module.exports = router;
