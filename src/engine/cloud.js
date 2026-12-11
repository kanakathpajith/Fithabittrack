// SplitGrid Cloud Engine (v7 — Native All-in-Netlify Functions + Blobs Backend, plus optional Supabase fallback)
// Username + Password ONLY (zero email ID or phone number collected).
// Strictly separates member private data (owner-only) from non-personal workout & habit continuation reports.
import { computeWorkoutStats, getIsoDate } from './scheduler.js';

export const CLOUD_SESSION_KEY = 'splitgrid_cloud_session_v7';
export const SYNTHETIC_AUTH_DOMAIN = 'users.splitgrid.app';

let detectedBackend = 'local'; // 'netlify' | 'supabase' | 'local'

export function getCloudConfig() {
  const cfg = (typeof window !== 'undefined' && window.SPLITGRID_CONFIG) || {};
  const supabaseUrl = String(cfg.supabaseUrl || '').trim().replace(/\/+$/, '');
  const supabaseAnonKey = String(cfg.supabaseAnonKey || '').trim();
  const supabaseEnabled = Boolean(supabaseUrl && supabaseAnonKey && /^https?:\/\//i.test(supabaseUrl));
  return { supabaseEnabled, supabaseUrl, supabaseAnonKey };
}

export function getActiveBackend() {
  return detectedBackend;
}

export function isCloudEnabled() {
  return detectedBackend === 'netlify' || detectedBackend === 'supabase';
}

/**
 * Auto-detects whether SplitGrid is running with its built-in Netlify Functions + Blobs backend.
 * Falls back cleanly to Supabase (if config.js is set) or Local Encrypted Vault Mode.
 */
export async function detectCloudBackend() {
  try {
    if (typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;
      try {
        const resp = await fetch('./api/health', {
          method: 'GET',
          cache: 'no-store',
          signal: controller ? controller.signal : undefined,
        });
        if (resp.ok) {
          const data = await resp.json().catch(() => null);
          if (data && data.ok && data.backend === 'netlify') {
            detectedBackend = 'netlify';
            return detectedBackend;
          }
        }
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
  } catch {
    // Not deployed with Netlify Functions; fall through
  }

  const { supabaseEnabled } = getCloudConfig();
  detectedBackend = supabaseEnabled ? 'supabase' : 'local';
  return detectedBackend;
}

export function normalizeCloudUsername(raw) {
  return String(raw ?? '').trim().toLowerCase();
}

export function validateCloudUsername(raw) {
  const clean = normalizeCloudUsername(raw);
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

export function usernameToInternalAuthEmail(username) {
  const v = validateCloudUsername(username);
  if (!v.ok) throw new Error(v.reason);
  return `${v.username}@${SYNTHETIC_AUTH_DOMAIN}`;
}

export function internalAuthEmailToUsername(value) {
  const s = String(value || '').trim().toLowerCase();
  const suffix = `@${SYNTHETIC_AUTH_DOMAIN}`;
  return s.endsWith(suffix) ? s.slice(0, -suffix.length) : s.split('@')[0];
}

/**
 * Pure builder: produces ONLY non-personal workout completion & habit continuation data.
 * Explicitly excludes email, phone, weightKg, heightCm, goal, notes, equipment, and exercise kg loads.
 */
export function buildNonPersonalProgressSummary(userId, state, referenceDate = new Date()) {
  const stats = computeWorkoutStats(state?.logs || {}, state?.schedule, referenceDate);
  const completedDates = Object.entries(state?.logs || {})
    .filter(([, entry]) => entry && entry.completed)
    .map(([iso]) => iso)
    .sort();

  const lastWorkoutDate = completedDates.length ? completedDates[completedDates.length - 1] : null;
  const recentActivityDates = completedDates.slice(-30);
  const memberLabel =
    String(state?.profile?.reportAlias || '').trim() ||
    String(state?.profile?.displayName || '').trim() ||
    String(state?.profile?.username || '').trim() ||
    `Member-${String(userId || '').slice(0, 6)}`;

  return {
    user_id: userId,
    member_label: memberLabel,
    current_streak: stats.streak,
    weekly_completion_pct: stats.weeklyPct,
    completed_days_this_week: stats.completedTrainingDaysThisWeek,
    active_days_this_week: stats.activeTrainingDays,
    groups_trained_this_week: stats.trainedGroupsThisWeek,
    total_workouts: stats.totalWorkouts,
    last_workout_date: lastWorkoutDate,
    recent_activity_dates: recentActivityDates,
    updated_at: new Date().toISOString(),
  };
}

export function classifyHabitStatus(row, referenceDate = new Date()) {
  const total = Number(row?.total_workouts || 0);
  if (total === 0 || !row?.last_workout_date) {
    return { code: 'new', label: 'No Workouts Yet', badgeClass: '' };
  }
  const todayMidnight = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  const parts = String(row.last_workout_date).split('-').map(Number);
  const lastDate = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : null;
  const daysSince = lastDate ? Math.round((todayMidnight - lastDate) / 86400000) : 999;

  if (daysSince >= 7) {
    return { code: 'inactive', label: `Inactive (${daysSince}d)`, badgeClass: 'badge-missed' };
  }
  if (daysSince >= 3 || (Number(row.current_streak || 0) === 0 && Number(row.weekly_completion_pct || 0) < 40)) {
    return { code: 'at_risk', label: `Streak at Risk (${daysSince}d ago)`, badgeClass: 'badge-amber' };
  }
  return { code: 'on_track', label: 'On Track', badgeClass: 'badge-lime' };
}

export function buildLast14DaysActivity(recentDates = [], referenceDate = new Date()) {
  const set = new Set(Array.isArray(recentDates) ? recentDates : []);
  const out = [];
  for (let offset = 13; offset >= 0; offset--) {
    const d = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate() - offset);
    const iso = getIsoDate(d);
    out.push({ iso, done: set.has(iso) });
  }
  return out;
}

export function exportAdminReportCsv(rows = [], referenceDate = new Date()) {
  const header = [
    'Member',
    'Habit Status',
    'Current Streak (Active Days)',
    'Weekly Completion %',
    'Completed Days This Week',
    'Scheduled Days This Week',
    'Muscle Groups Trained This Week',
    'Total Workouts',
    'Last Workout Date',
  ];
  const lines = [header.join(',')];
  for (const r of rows) {
    const st = classifyHabitStatus(r, referenceDate);
    const groups = Array.isArray(r.groups_trained_this_week) ? r.groups_trained_this_week.join(' + ') : '';
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    lines.push([
      esc(r.member_label),
      esc(st.label),
      String(r.current_streak ?? 0),
      String(r.weekly_completion_pct ?? 0),
      String(r.completed_days_this_week ?? 0),
      String(r.active_days_this_week ?? 0),
      esc(groups),
      String(r.total_workouts ?? 0),
      esc(r.last_workout_date || 'Never'),
    ].join(','));
  }
  return lines.join('\n');
}

async function netlifyRequest(path, { method = 'GET', body, accessToken } = {}) {
  const headers = {};
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const resp = await fetch(`./api/${path.replace(/^\/+/, '')}`, {
    method,
    headers,
    cache: 'no-store',
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await resp.text();
  let json = null;
  if (text) {
    try { json = JSON.parse(text); } catch { json = null; }
  }
  if (!resp.ok) {
    const err = new Error((json && json.error) || `Request failed (${resp.status})`);
    err.status = resp.status;
    throw err;
  }
  return json;
}

async function sbRequest(path, { method = 'GET', body, accessToken, extraHeaders = {} } = {}) {
  const { supabaseEnabled, supabaseUrl, supabaseAnonKey } = getCloudConfig();
  if (!supabaseEnabled) throw new Error('Cloud sync is not configured.');
  const headers = {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${accessToken || supabaseAnonKey}`,
    ...extraHeaders,
  };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const resp = await fetch(`${supabaseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await resp.text();
  let json = null;
  if (text) {
    try { json = JSON.parse(text); } catch { json = null; }
  }
  if (!resp.ok) {
    const rawMsg =
      (json && (json.error_description || json.msg || json.message || json.error)) ||
      `Cloud request failed (${resp.status})`;
    const err = new Error(rawMsg);
    err.status = resp.status;
    throw err;
  }
  return json;
}

export function saveCloudSession(session, store = window.sessionStorage) {
  try {
    if (!session) return;
    store.setItem(CLOUD_SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }
}

export function clearCloudSession(store = window.sessionStorage) {
  try {
    store.removeItem(CLOUD_SESSION_KEY);
  } catch {
    // ignore
  }
}

export async function cloudSignUp({ username, password, displayName }) {
  const check = validateCloudUsername(username);
  if (!check.ok) return { ok: false, reason: check.reason };
  if (typeof password !== 'string' || password.length < 6) {
    return { ok: false, reason: 'Password must be at least 6 characters.' };
  }
  const cleanUser = check.username;
  const cleanDisplay = String(displayName || '').trim() || cleanUser;

  if (detectedBackend === 'netlify') {
    try {
      const data = await netlifyRequest('auth/signup', {
        method: 'POST',
        body: { username: cleanUser, password, displayName: cleanDisplay },
      });
      return { ok: true, session: data.session };
    } catch (err) {
      return { ok: false, reason: err.message || 'Sign up failed.' };
    }
  }

  const internalEmail = usernameToInternalAuthEmail(cleanUser);
  try {
    const data = await sbRequest('/auth/v1/signup', {
      method: 'POST',
      body: {
        email: internalEmail,
        password,
        data: { username: cleanUser, display_name: cleanDisplay },
      },
    });
    const user = data?.user || data;
    if (!data?.access_token) {
      return {
        ok: false,
        reason: 'Setup required: Turn OFF "Confirm email" in Supabase → Authentication → Providers → Email.',
      };
    }
    const session = {
      mode: 'supabase',
      userId: user.id,
      username: cleanUser,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000,
      isAdmin: false,
    };
    session.isAdmin = await cloudCheckIsAdmin(session);
    return { ok: true, session };
  } catch (err) {
    const msg = String(err?.message || '');
    if (/already registered|already exists/i.test(msg)) {
      return { ok: false, reason: 'That username is already taken. Choose another username or sign in.' };
    }
    return { ok: false, reason: msg || 'Sign up failed.' };
  }
}

export async function cloudSignIn({ username, password }) {
  const check = validateCloudUsername(username);
  if (!check.ok) return { ok: false, reason: check.reason };
  if (!password) return { ok: false, reason: 'Enter both username and password.' };
  const cleanUser = check.username;

  if (detectedBackend === 'netlify') {
    try {
      const data = await netlifyRequest('auth/login', {
        method: 'POST',
        body: { username: cleanUser, password },
      });
      return { ok: true, session: data.session };
    } catch (err) {
      return { ok: false, reason: err.message || 'Invalid username or password.' };
    }
  }

  const internalEmail = usernameToInternalAuthEmail(cleanUser);
  try {
    const data = await sbRequest('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: { email: internalEmail, password },
    });
    const user = data?.user;
    if (!data?.access_token || !user?.id) {
      return { ok: false, reason: 'Invalid username or password.' };
    }
    const resolvedUser = user.user_metadata?.username || internalAuthEmailToUsername(user.email) || cleanUser;
    const session = {
      mode: 'supabase',
      userId: user.id,
      username: resolvedUser,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000,
      isAdmin: false,
    };
    session.isAdmin = await cloudCheckIsAdmin(session);
    return { ok: true, session };
  } catch (err) {
    const msg = String(err?.message || '');
    if (/invalid login credentials/i.test(msg)) {
      return { ok: false, reason: 'Invalid username or password.' };
    }
    return { ok: false, reason: msg || 'Invalid username or password.' };
  }
}

export async function cloudRefreshSession(session) {
  if (!session) return null;
  if (session.mode === 'netlify') {
    try {
      const data = await netlifyRequest('auth/me', { accessToken: session.accessToken });
      if (!data?.session) return null;
      const next = { ...data.session, accessToken: session.accessToken };
      saveCloudSession(next);
      return next;
    } catch {
      return null;
    }
  }
  if (!session.refreshToken) return null;
  try {
    const data = await sbRequest('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: session.refreshToken },
    });
    if (!data?.access_token || !data?.user?.id) return null;
    const resolvedUser =
      data.user.user_metadata?.username ||
      internalAuthEmailToUsername(data.user.email) ||
      session.username;
    const next = {
      mode: 'supabase',
      userId: data.user.id,
      username: resolvedUser,
      accessToken: data.access_token,
      refreshToken: data.refresh_token || session.refreshToken,
      expiresAt: data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000,
      isAdmin: false,
    };
    next.isAdmin = await cloudCheckIsAdmin(next);
    saveCloudSession(next);
    return next;
  } catch {
    return null;
  }
}

export async function ensureFreshCloudSession(session) {
  if (!session || session.mode === 'local') return session;
  if (session.mode === 'netlify') return session;
  if (session.expiresAt && Date.now() < session.expiresAt - 60000) return session;
  const refreshed = await cloudRefreshSession(session);
  return refreshed || session;
}

export async function restoreCloudTabSession(store = window.sessionStorage) {
  try {
    const raw = store.getItem(CLOUD_SESSION_KEY);
    if (!raw) return null;
    let session = JSON.parse(raw);
    if (!session || !session.userId || !session.accessToken) return null;
    if (session.mode !== detectedBackend) return null;

    if (session.mode === 'netlify') {
      const verified = await cloudRefreshSession(session);
      if (!verified) {
        store.removeItem(CLOUD_SESSION_KEY);
        return null;
      }
      session = verified;
    } else {
      session = await ensureFreshCloudSession(session);
      if (!session) {
        store.removeItem(CLOUD_SESSION_KEY);
        return null;
      }
      session.isAdmin = await cloudCheckIsAdmin(session);
      saveCloudSession(session, store);
    }
    const state = await cloudLoadMemberState(session);
    return { session, state };
  } catch {
    try { store.removeItem(CLOUD_SESSION_KEY); } catch { /* ignore */ }
    return null;
  }
}

export async function cloudSignOut(session) {
  try {
    if (session?.mode === 'supabase' && session?.accessToken) {
      await sbRequest('/auth/v1/logout', { method: 'POST', accessToken: session.accessToken });
    }
  } catch {
    // ignore
  }
  clearCloudSession();
}

export async function cloudUpdatePassword(session, { currentPassword, newPassword }) {
  if (typeof newPassword !== 'string' || newPassword.length < 6) {
    return { ok: false, reason: 'New password must be at least 6 characters.' };
  }
  try {
    if (session.mode === 'netlify') {
      await netlifyRequest('auth/password', {
        method: 'POST',
        accessToken: session.accessToken,
        body: { currentPassword, newPassword },
      });
      return { ok: true, session };
    }
    const active = await ensureFreshCloudSession(session);
    await sbRequest('/auth/v1/user', {
      method: 'PUT',
      accessToken: active.accessToken,
      body: { password: newPassword },
    });
    return { ok: true, session: active };
  } catch (err) {
    return { ok: false, reason: err.message || 'Could not update password.' };
  }
}

export async function cloudCheckIsAdmin(session) {
  if (session.mode === 'netlify') return Boolean(session.isAdmin);
  try {
    const rows = await sbRequest(
      `/rest/v1/admin_users?user_id=eq.${encodeURIComponent(session.userId)}&select=user_id`,
      { accessToken: session.accessToken }
    );
    return Array.isArray(rows) && rows.length > 0;
  } catch {
    return false;
  }
}

export async function cloudLoadMemberState(session) {
  if (session.mode === 'netlify') {
    const data = await netlifyRequest('state', { accessToken: session.accessToken });
    return data?.state || null;
  }
  const active = await ensureFreshCloudSession(session);
  const rows = await sbRequest(
    `/rest/v1/member_private_data?user_id=eq.${encodeURIComponent(active.userId)}&select=app_state,updated_at`,
    { accessToken: active.accessToken }
  );
  if (Array.isArray(rows) && rows[0] && rows[0].app_state) {
    return rows[0].app_state;
  }
  return null;
}

export async function cloudSaveMemberStateAndSummary(session, stateObj) {
  const summary = buildNonPersonalProgressSummary(session.userId, stateObj);

  if (session.mode === 'netlify') {
    await netlifyRequest('state', {
      method: 'PUT',
      accessToken: session.accessToken,
      body: { state: stateObj, summary },
    });
    return session;
  }

  const active = await ensureFreshCloudSession(session);
  const nowIso = new Date().toISOString();
  await sbRequest('/rest/v1/member_private_data?on_conflict=user_id', {
    method: 'POST',
    accessToken: active.accessToken,
    extraHeaders: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: { user_id: active.userId, app_state: stateObj, updated_at: nowIso },
  });
  await sbRequest('/rest/v1/member_progress_summary?on_conflict=user_id', {
    method: 'POST',
    accessToken: active.accessToken,
    extraHeaders: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: summary,
  });
  return active;
}

export async function cloudDeleteMemberData(session, { password } = {}) {
  if (session.mode === 'netlify') {
    await netlifyRequest('account', {
      method: 'DELETE',
      accessToken: session.accessToken,
      body: { password },
    });
    return { ok: true };
  }
  const active = await ensureFreshCloudSession(session);
  await sbRequest(`/rest/v1/member_private_data?user_id=eq.${encodeURIComponent(active.userId)}`, {
    method: 'DELETE',
    accessToken: active.accessToken,
  });
  await sbRequest(`/rest/v1/member_progress_summary?user_id=eq.${encodeURIComponent(active.userId)}`, {
    method: 'DELETE',
    accessToken: active.accessToken,
  });
  return { ok: true };
}

export async function cloudFetchAdminProgressReport(session) {
  if (session.mode === 'netlify') {
    const data = await netlifyRequest('admin/report', { accessToken: session.accessToken });
    return Array.isArray(data?.rows) ? data.rows : [];
  }
  const active = await ensureFreshCloudSession(session);
  const rows = await sbRequest(
    '/rest/v1/member_progress_summary?select=user_id,member_label,current_streak,weekly_completion_pct,completed_days_this_week,active_days_this_week,groups_trained_this_week,total_workouts,last_workout_date,recent_activity_dates,updated_at&order=updated_at.desc',
    { accessToken: active.accessToken }
  );
  return Array.isArray(rows) ? rows : [];
}
