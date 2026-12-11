// SplitGrid v7 Native Netlify Backend (Netlify Functions v2 + Netlify Blobs)
// - Runs 100% inside Netlify (zero Supabase or external database required).
// - Username + Password ONLY (zero email ID or phone number collected).
// - Strict server-side privacy separation:
//     * splitgrid-users    : salted scrypt password hashes (never returned to clients)
//     * splitgrid-private  : member's personal metrics, notes, & full state (ONLY owner can read/write)
//     * splitgrid-progress : strictly non-personal workout & habit continuation summaries (admin-readable)

import { getStore } from '@netlify/blobs';
import { randomBytes, randomUUID, scryptSync, createHmac, timingSafeEqual } from 'node:crypto';

const USERS_STORE = 'splitgrid-users';
const PRIVATE_STORE = 'splitgrid-private';
const PROGRESS_STORE = 'splitgrid-progress';
const SYSTEM_STORE = 'splitgrid-system';

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getEnv(key) {
  try {
    if (typeof Netlify !== 'undefined' && Netlify.env && typeof Netlify.env.get === 'function') {
      const v = Netlify.env.get(key);
      if (v !== undefined) return v;
    }
  } catch {
    // fallback to process.env
  }
  return process.env[key];
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function normalizeUsername(raw) {
  return String(raw ?? '').trim().toLowerCase();
}

function validateUsername(raw) {
  const clean = normalizeUsername(raw);
  if (clean.length < 3 || clean.length > 32) {
    return { ok: false, reason: 'Username must be 3 to 32 characters.' };
  }
  if (clean.includes('@')) {
    return { ok: false, reason: 'Do not enter an email address — choose a simple username (e.g. alex_fit).' };
  }
  if (!/^[a-z0-9._-]+$/.test(clean)) {
    return { ok: false, reason: 'Username can only use letters, numbers, dots, hyphens, or underscores.' };
  }
  return { ok: true, username: clean };
}

function getAdminUsernames() {
  const raw = String(getEnv('ADMIN_USERNAMES') || getEnv('ADMIN_USERNAME') || '');
  return new Set(
    raw
      .split(',')
      .map((s) => normalizeUsername(s))
      .filter(Boolean)
  );
}

function isAdminUser(username) {
  const admins = getAdminUsernames();
  return admins.has(normalizeUsername(username));
}

function hashPassword(password, saltHex = randomBytes(16).toString('hex')) {
  const derived = scryptSync(String(password), saltHex, 64).toString('hex');
  return { saltHex, hashHex: derived };
}

function verifyPassword(password, saltHex, expectedHex) {
  if (!saltHex || !expectedHex) return false;
  const candidate = scryptSync(String(password), saltHex, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (candidate.length !== expected.length) return false;
  return timingSafeEqual(candidate, expected);
}

function b64UrlEncode(strOrBuf) {
  const buf = Buffer.isBuffer(strOrBuf) ? strOrBuf : Buffer.from(String(strOrBuf), 'utf8');
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function b64UrlDecode(str) {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + pad;
  return Buffer.from(b64, 'base64').toString('utf8');
}

async function getSigningSecret() {
  const envSecret = getEnv('SESSION_SECRET');
  if (envSecret && envSecret.length >= 16) return envSecret;

  const sys = getStore(SYSTEM_STORE);
  const existing = await sys.get('hmac_secret', { type: 'text', consistency: 'strong' });
  if (existing && existing.length >= 32) return existing;

  const generated = randomBytes(32).toString('hex');
  await sys.set('hmac_secret', generated, { onlyIfNew: true });
  const stored = await sys.get('hmac_secret', { type: 'text', consistency: 'strong' });
  return stored || generated;
}

async function signSessionToken({ userId, username }) {
  const secret = await getSigningSecret();
  const payload = {
    sub: userId,
    username: normalizeUsername(username),
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const body = b64UrlEncode(JSON.stringify(payload));
  const sig = b64UrlEncode(createHmac('sha256', secret).update(body).digest());
  return { token: `${body}.${sig}`, expiresAt: payload.exp };
}

async function verifyRequestSession(req) {
  const authHeader = req.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const secret = await getSigningSecret();
  const expectedSig = b64UrlEncode(createHmac('sha256', secret).update(body).digest());
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(b64UrlDecode(body));
    if (!payload || !payload.sub || !payload.username || !payload.exp) return null;
    if (Date.now() > Number(payload.exp)) return null;
    return {
      userId: String(payload.sub),
      username: normalizeUsername(payload.username),
      expiresAt: Number(payload.exp),
      isAdmin: isAdminUser(payload.username),
    };
  } catch {
    return null;
  }
}

/**
 * Server-side strict allowlist sanitizer for member_progress_summary.
 * Guarantees ZERO personal metrics (weight, height, notes, exercise kg loads) ever enter the admin-readable store.
 */
function sanitizeNonPersonalSummary(userId, fallbackUsername, rawSummary) {
  const s = rawSummary && typeof rawSummary === 'object' ? rawSummary : {};
  const validGroups = new Set(['chest', 'back', 'shoulders', 'legs', 'arms', 'core']);
  const groups = Array.isArray(s.groups_trained_this_week)
    ? Array.from(new Set(s.groups_trained_this_week.filter((g) => validGroups.has(g))))
    : [];
  const isoPattern = /^\d{4}-\d{2}-\d{2}$/;
  const recentDates = Array.isArray(s.recent_activity_dates)
    ? s.recent_activity_dates.filter((d) => typeof d === 'string' && isoPattern.test(d)).slice(-30)
    : [];
  const lastDate = typeof s.last_workout_date === 'string' && isoPattern.test(s.last_workout_date)
    ? s.last_workout_date
    : null;

  const cleanLabel = String(s.member_label || fallbackUsername || `Member-${userId.slice(0, 6)}`)
    .trim()
    .slice(0, 40);

  return {
    user_id: userId,
    member_label: cleanLabel || `Member-${userId.slice(0, 6)}`,
    current_streak: Math.max(0, Math.min(3650, Math.floor(Number(s.current_streak) || 0))),
    weekly_completion_pct: Math.max(0, Math.min(100, Math.round(Number(s.weekly_completion_pct) || 0))),
    completed_days_this_week: Math.max(0, Math.min(7, Math.floor(Number(s.completed_days_this_week) || 0))),
    active_days_this_week: Math.max(0, Math.min(7, Math.floor(Number(s.active_days_this_week) || 0))),
    groups_trained_this_week: groups,
    total_workouts: Math.max(0, Math.min(100000, Math.floor(Number(s.total_workouts) || 0))),
    last_workout_date: lastDate,
    recent_activity_dates: recentDates,
    updated_at: new Date().toISOString(),
  };
}

async function parseBody(req) {
  try {
    return await req.json();
  } catch {
    return {};
  }
}

export default async function handler(req) {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/?/, '').replace(/\/+$/, '');
  const method = req.method.toUpperCase();

  try {
    // 1. Health check (auto-detected by frontend to activate Netlify-native multi-phone sync)
    if (route === 'health' && method === 'GET') {
      return jsonResponse({
        ok: true,
        backend: 'netlify',
        adminConfigured: getAdminUsernames().size > 0,
      });
    }

    // 2. Username-only Signup (zero email / zero phone)
    if (route === 'auth/signup' && method === 'POST') {
      const body = await parseBody(req);
      const check = validateUsername(body.username);
      if (!check.ok) return jsonResponse({ error: check.reason }, 400);
      const password = String(body.password || '');
      if (password.length < 6) return jsonResponse({ error: 'Password must be at least 6 characters.' }, 400);

      const cleanUser = check.username;
      const users = getStore(USERS_STORE);
      const userId = randomUUID();
      const { saltHex, hashHex } = hashPassword(password);
      const userRec = {
        userId,
        username: cleanUser,
        saltHex,
        hashHex,
        createdAt: new Date().toISOString(),
      };

      const writeRes = await users.set(cleanUser, JSON.stringify(userRec), { onlyIfNew: true });
      if (!writeRes || !writeRes.modified) {
        return jsonResponse({ error: 'That username is already taken. Choose another username or sign in.' }, 409);
      }

      const { token, expiresAt } = await signSessionToken({ userId, username: cleanUser });
      return jsonResponse({
        session: {
          mode: 'netlify',
          userId,
          username: cleanUser,
          accessToken: token,
          expiresAt,
          isAdmin: isAdminUser(cleanUser),
        },
      }, 201);
    }

    // 3. Username-only Login
    if (route === 'auth/login' && method === 'POST') {
      const body = await parseBody(req);
      const check = validateUsername(body.username);
      if (!check.ok) return jsonResponse({ error: 'Invalid username or password.' }, 401);
      const password = String(body.password || '');
      if (!password) return jsonResponse({ error: 'Enter both username and password.' }, 400);

      const users = getStore(USERS_STORE);
      const userRec = await users.get(check.username, { type: 'json', consistency: 'strong' });
      if (!userRec || !verifyPassword(password, userRec.saltHex, userRec.hashHex)) {
        return jsonResponse({ error: 'Invalid username or password.' }, 401);
      }

      const { token, expiresAt } = await signSessionToken({
        userId: userRec.userId,
        username: userRec.username,
      });
      return jsonResponse({
        session: {
          mode: 'netlify',
          userId: userRec.userId,
          username: userRec.username,
          accessToken: token,
          expiresAt,
          isAdmin: isAdminUser(userRec.username),
        },
      });
    }

    // All routes below require a valid signed session token
    const session = await verifyRequestSession(req);
    if (!session) {
      return jsonResponse({ error: 'Authentication required. Please sign in.' }, 401);
    }

    // 4. Verify active session & refresh admin flag
    if (route === 'auth/me' && method === 'GET') {
      const users = getStore(USERS_STORE);
      const userRec = await users.get(session.username, { type: 'json', consistency: 'strong' });
      if (!userRec || userRec.userId !== session.userId) {
        return jsonResponse({ error: 'Session is no longer valid.' }, 401);
      }
      return jsonResponse({
        session: {
          mode: 'netlify',
          userId: session.userId,
          username: session.username,
          expiresAt: session.expiresAt,
          isAdmin: isAdminUser(session.username),
        },
      });
    }

    // 5. Change own password
    if (route === 'auth/password' && method === 'POST') {
      const body = await parseBody(req);
      const currentPassword = String(body.currentPassword || '');
      const newPassword = String(body.newPassword || '');
      if (newPassword.length < 6) {
        return jsonResponse({ error: 'New password must be at least 6 characters.' }, 400);
      }
      const users = getStore(USERS_STORE);
      const userRec = await users.get(session.username, { type: 'json', consistency: 'strong' });
      if (!userRec || userRec.userId !== session.userId) {
        return jsonResponse({ error: 'Account not found.' }, 404);
      }
      if (!verifyPassword(currentPassword, userRec.saltHex, userRec.hashHex)) {
        return jsonResponse({ error: 'Current password is incorrect.' }, 401);
      }
      const { saltHex, hashHex } = hashPassword(newPassword);
      userRec.saltHex = saltHex;
      userRec.hashHex = hashHex;
      userRec.updatedAt = new Date().toISOString();
      await users.set(session.username, JSON.stringify(userRec));
      return jsonResponse({ ok: true });
    }

    // 6. Read own private profile & workout state (STRICTLY owner-only; no admin endpoint reads this store)
    if (route === 'state' && method === 'GET') {
      const priv = getStore(PRIVATE_STORE);
      const state = await priv.get(session.userId, { type: 'json', consistency: 'strong' });
      return jsonResponse({ state: state || null });
    }

    // 7. Save own private state + sanitized non-personal progress summary
    if (route === 'state' && method === 'PUT') {
      const body = await parseBody(req);
      if (!body || typeof body.state !== 'object' || body.state === null) {
        return jsonResponse({ error: 'Missing workout state payload.' }, 400);
      }
      const priv = getStore(PRIVATE_STORE);
      const prog = getStore(PROGRESS_STORE);

      await priv.set(session.userId, JSON.stringify(body.state));
      const cleanSummary = sanitizeNonPersonalSummary(session.userId, session.username, body.summary);
      await prog.set(session.userId, JSON.stringify(cleanSummary));
      return jsonResponse({ ok: true, updatedAt: cleanSummary.updated_at });
    }

    // 8. Delete own account & all associated blobs
    if (route === 'account' && method === 'DELETE') {
      const body = await parseBody(req);
      const password = String(body.password || '');
      const users = getStore(USERS_STORE);
      const userRec = await users.get(session.username, { type: 'json', consistency: 'strong' });
      if (!userRec || userRec.userId !== session.userId || !verifyPassword(password, userRec.saltHex, userRec.hashHex)) {
        return jsonResponse({ error: 'Password verification failed. Account was not deleted.' }, 401);
      }
      const priv = getStore(PRIVATE_STORE);
      const prog = getStore(PROGRESS_STORE);
      await Promise.all([
        users.delete(session.username),
        priv.delete(session.userId),
        prog.delete(session.userId),
      ]);
      return jsonResponse({ ok: true });
    }

    // 9. Admin-only Non-Personal Member Progress Report (reads ONLY splitgrid-progress)
    if (route === 'admin/report' && method === 'GET') {
      if (!isAdminUser(session.username)) {
        return jsonResponse({ error: 'Admin access required.' }, 403);
      }
      const prog = getStore(PROGRESS_STORE);
      const { blobs } = await prog.list();
      const rows = (
        await Promise.all(
          (blobs || []).map((b) => prog.get(b.key, { type: 'json', consistency: 'strong' }))
        )
      ).filter(Boolean);

      rows.sort((a, b) => String(b.updated_at || '').localeCompare(String(a.updated_at || '')));
      return jsonResponse({ rows });
    }

    return jsonResponse({ error: 'Not found.' }, 404);
  } catch (err) {
    return jsonResponse({ error: err && err.message ? err.message : 'Internal server error.' }, 500);
  }
}

export const config = {
  path: '/api/*',
};
