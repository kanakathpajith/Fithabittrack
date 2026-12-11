// SplitGrid Production Web PWA Controller (v8 — Mobile-First PWA Layout, Bottom Tab Nav, Bottom Sheets, All-in-Netlify Sync & Privacy-Safe Admin Report)
import { EQUIPMENT, MUSCLE_GROUPS, CARDIO_GROUP, EXERCISES } from './data/exercises.js';
import {
  DAY_NAMES,
  ALL_GROUPS,
  ALL_WORKOUT_GROUPS,
  LEVEL_CONFIG,
  SPLIT_PRESETS,
  validateSchedule,
  normalizeSchedule,
  getUnassignedGroups,
  getDayActiveSections,
  moveGroupToDay,
  toggleGroupForDay,
  skipDayAndDoubleNext,
  markDayAsRest,
  splitPairedDay,
  swapDays,
  getSynergistHints,
  generateDayExercises,
  swapExercise,
  pickExerciseForSlot,
  addExerciseToDay,
  removeExerciseFromDay,
  getDayFinishers,
  getPrescription,
  estimateSessionMinutes,
  getIsoDate,
  getWeekDates,
  computeWorkoutStats,
} from './engine/scheduler.js';
import { renderDiagramSvg } from './engine/diagrams.js';
import { renderAnatomyMap, SUB_LABELS } from './engine/anatomyMap.js';
import {
  GOAL_CONFIG,
  createDefaultState,
  computeProteinTargets,
  migrateAndSanitizeState,
  exportStateAsJson,
  parseImportedBackup,
  exportLogsAsCsv,
} from './engine/storage.js';
import {
  getRegisteredUserCount,
  hasLegacyUnencryptedData,
  claimLegacyUnencryptedData,
  saveUserVault,
  registerUser,
  loginUser,
  changeUserPassword,
  deleteUserAccount,
  persistTabSession,
  restoreTabSession,
  clearTabSession,
} from './engine/auth.js';
import {
  detectCloudBackend,
  getActiveBackend,
  isCloudEnabled,
  classifyHabitStatus,
  buildLast14DaysActivity,
  exportAdminReportCsv,
  saveCloudSession,
  clearCloudSession,
  cloudSignUp,
  cloudSignIn,
  restoreCloudTabSession,
  cloudSignOut,
  cloudUpdatePassword,
  cloudLoadMemberState,
  cloudSaveMemberStateAndSummary,
  cloudDeleteMemberData,
  cloudFetchAdminProgressReport,
} from './engine/cloud.js';

const EX_BY_ID = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));
const EQUIP_BY_ID = Object.fromEntries(EQUIPMENT.map((e) => [e.id, e]));

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTodayMonIndex() {
  const jsDay = new Date().getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

function getInitials(name, fallback = 'U') {
  const clean = String(name || '').trim();
  if (!clean) return fallback;
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

const ui = {
  cloudMode: isCloudEnabled(),
  authReady: false,
  session: null, // Local: { mode:'local', userId, username, cryptoKey, isAdmin:false } | Cloud: { mode:'cloud', userId, email, username, accessToken, refreshToken, expiresAt, isAdmin }
  state: null,   // Strictly scoped to ui.session.userId
  authMode: isCloudEnabled() ? 'login' : (getRegisteredUserCount() > 0 ? 'login' : 'register'),
  authBusy: false,
  authError: '',
  authInfo: '',
  syncStatus: '', // '', 'saving', 'saved', 'error'
  // Admin Progress Report state (STRICTLY non-personal summary rows)
  adminReportRows: [],
  adminLoading: false,
  adminError: '',
  adminFilter: 'all', // 'all' | 'on_track' | 'at_risk' | 'inactive'
  adminSort: 'streak', // 'streak' | 'weekly' | 'last_active' | 'name'
  adminSearch: '',
  // Active workspace state
  activeTab: 'workout', // 'plan' | 'workout' | 'habits' | 'profile' | 'admin'
  selectedDayIndex: getTodayMonIndex(),
  selectedMapGroup: null,
  showCustomizer: false,
  showTodaySelector: typeof window !== 'undefined' ? window.innerWidth > 768 : true,
  modalExercise: null,
  pickerModal: null,
  showSettings: false,
  legalTab: 'privacy',
  confirmResetPlan: false,
  calMonth: new Date().getMonth(),
  calYear: new Date().getFullYear(),
  selectedCalIso: getIsoDate(new Date()),
  toastMsg: '',
  toastTimer: null,
  deferredInstallPrompt: null,
  restTimer: { totalSec: 60, remainingSec: 60, running: false, intervalId: null },
  inactivityTimerId: null,
  saveChain: Promise.resolve(),
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => { if (reg && reg.update) reg.update(); }).catch(() => {});
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  ui.deferredInstallPrompt = e;
  render();
});

if (window.location.hash === '#plan') ui.activeTab = 'plan';
if (window.location.hash === '#habits') ui.activeTab = 'habits';
if (window.location.hash === '#workout') ui.activeTab = 'workout';
if (window.location.hash === '#profile') ui.activeTab = 'profile';
if (window.location.hash === '#admin') ui.activeTab = 'admin';

function showToast(msg) {
  ui.toastMsg = msg;
  clearTimeout(ui.toastTimer);
  render();
  ui.toastTimer = setTimeout(() => {
    ui.toastMsg = '';
    render();
  }, 3400);
}

/**
 * Serialized persistence:
 * - Cloud Mode: saves full private state to member_private_data + non-personal habit summary to member_progress_summary.
 * - Local Mode: encrypts state into the user's AES-256-GCM local vault.
 */
function persist() {
  if (!ui.session || !ui.state) return;
  const snapshot = JSON.parse(JSON.stringify(ui.state));

  if (ui.session.mode === 'netlify' || ui.session.mode === 'supabase') {
    const activeSession = ui.session;
    ui.syncStatus = 'saving';
    ui.saveChain = ui.saveChain
      .then(async () => {
        const refreshed = await cloudSaveMemberStateAndSummary(activeSession, snapshot);
        if (ui.session && ui.session.userId === refreshed.userId) {
          ui.session = refreshed;
          ui.syncStatus = 'saved';
        }
      })
      .catch(() => {
        ui.syncStatus = 'error';
      });
    return;
  }

  const { userId, cryptoKey } = ui.session;
  ui.saveChain = ui.saveChain
    .then(() => saveUserVault(userId, snapshot, cryptoKey))
    .catch(() => {});
}

function resetInactivityTimer() {
  clearTimeout(ui.inactivityTimerId);
  if (!ui.session || !ui.state) return;
  const mins = Number(ui.state.profile?.autoLockMinutes ?? 30);
  if (!mins || mins <= 0) return;
  ui.inactivityTimerId = setTimeout(() => {
    logoutUserSession('Session automatically locked after inactivity.');
  }, mins * 60 * 1000);
}

async function loadAdminReport(silent = false) {
  if (!ui.session || ui.session.mode === 'local' || !ui.session.isAdmin) return;
  ui.adminLoading = true;
  ui.adminError = '';
  if (!silent) render();
  try {
    ui.adminReportRows = await cloudFetchAdminProgressReport(ui.session);
    ui.adminLoading = false;
    render();
  } catch (err) {
    ui.adminLoading = false;
    ui.adminError = err && err.message ? err.message : 'Unable to fetch member progress report.';
    render();
  }
}

function activateSession(session, rawState) {
  const sanitized = migrateAndSanitizeState(rawState || createDefaultState());
  sanitized.profile.userId = session.userId;
  sanitized.profile.username = session.username;
  if (!sanitized.profile.displayName) {
    sanitized.profile.displayName = session.username.split('@')[0];
  }
  ui.session = session;
  ui.state = sanitized;
  ui.authError = '';
  ui.authInfo = '';
  ui.authBusy = false;
  ui.modalExercise = null;
  ui.pickerModal = null;
  ui.showSettings = false;
  ui.selectedMapGroup = null;
  if (ui.activeTab === 'admin' && !session.isAdmin) ui.activeTab = 'workout';
  document.documentElement.setAttribute('data-theme', ui.state.theme || 'dark');
  if (session.mode === 'netlify' || session.mode === 'supabase') {
    saveCloudSession(session);
  } else {
    persistTabSession(session);
  }
  resetInactivityTimer();
}

async function logoutUserSession(message = 'Signed out. Your private profile is locked.') {
  clearInterval(ui.restTimer.intervalId);
  clearTimeout(ui.inactivityTimerId);
  const prevSession = ui.session;
  ui.restTimer.running = false;
  ui.restTimer.intervalId = null;
  ui.session = null;
  ui.state = null;
  ui.adminReportRows = [];
  ui.adminError = '';
  ui.modalExercise = null;
  ui.pickerModal = null;
  ui.showSettings = false;
  ui.selectedMapGroup = null;
  ui.confirmResetPlan = false;
  ui.authMode = ui.cloudMode ? 'login' : (getRegisteredUserCount() > 0 ? 'login' : 'register');
  ui.authError = '';
  ui.authInfo = '';
  ui.syncStatus = '';
  if (prevSession && (prevSession.mode === 'netlify' || prevSession.mode === 'supabase')) {
    await cloudSignOut(prevSession);
  } else {
    clearTabSession();
    clearCloudSession();
  }
  document.documentElement.setAttribute('data-theme', 'dark');
  showToast(message);
}

function ensureDayPlan(dayIndex, forceRegen = false) {
  if (!ui.state) return [];
  const day = ui.state.schedule[dayIndex];
  const sections = getDayActiveSections(day);
  if (!day || sections.length === 0) {
    ui.state.dayPlans[dayIndex] = [];
    return [];
  }
  const equipSet = new Set(['bodyweight', ...ui.state.equipment]);
  const existingIds = ui.state.dayPlans[dayIndex];
  const hasCustomCount = Boolean(ui.state.customDayCounts?.[dayIndex]);

  const strengthCount = day.groups.length;
  const expectedStrength = strengthCount === 2
    ? (ui.state.balancedLength ? 6 : 8)
    : strengthCount === 1
      ? (ui.state.dailyExerciseCount === 5 ? 5 : 6)
      : 0;
  const expectedCardio = day.cardio ? (strengthCount === 0 ? 4 : 3) : 0;
  const expectedTotal = expectedStrength + expectedCardio;

  if (!forceRegen && Array.isArray(existingIds) && existingIds.length > 0) {
    const valid = existingIds
      .map((id) => EX_BY_ID[id])
      .filter((ex) => ex && sections.includes(ex.group) && (hasCustomCount || equipSet.has(ex.equipment)));
    const uniqueCount = new Set(valid.map((e) => e.id)).size;
    const everySectionHasOne = sections.every((sec) => valid.some((e) => e.group === sec));
    if (
      valid.length === existingIds.length &&
      uniqueCount === valid.length &&
      everySectionHasOne &&
      (hasCustomCount || valid.length === expectedTotal)
    ) {
      return valid;
    }
  }

  const generated = generateDayExercises(day.groups, ui.state.equipment, {
    postureSafeMode: ui.state.postureSafeMode,
    balancedLength: ui.state.balancedLength,
    dailyExerciseCount: ui.state.dailyExerciseCount,
    includeCardio: day.cardio,
  });
  ui.state.dayPlans[dayIndex] = generated.map((e) => e.id);
  ui.state.customDayCounts[dayIndex] = false;
  ui.state.swapHistory[dayIndex] = [];
  persist();
  return generated;
}

function rebuildAllDayPlans() {
  if (!ui.state) return;
  for (let i = 0; i < 7; i++) {
    ui.state.customDayCounts[i] = false;
    ensureDayPlan(i, true);
  }
}

function getIsoForDayIndex(dayIndex) {
  const week = getWeekDates(new Date());
  return week[dayIndex]?.iso || getIsoDate(new Date());
}

function getOrCreateLog(iso) {
  if (!ui.state.logs[iso]) {
    ui.state.logs[iso] = { completed: false, checkedIds: [], completedGroups: [], completedFinishers: [] };
  }
  return ui.state.logs[iso];
}

function syncDayCompletionFromChecks(dayIndex, iso) {
  const day = ui.state.schedule[dayIndex];
  const sections = getDayActiveSections(day);
  const log = getOrCreateLog(iso);
  const exercises = ensureDayPlan(dayIndex);
  const checkedSet = new Set(log.checkedIds || []);
  const completedSections = [];

  for (const sec of sections) {
    const secEx = exercises.filter((e) => e.group === sec);
    if (secEx.length > 0 && secEx.every((e) => checkedSet.has(e.id))) {
      completedSections.push(sec);
    }
  }
  log.completedGroups = completedSections.filter((s) => Boolean(MUSCLE_GROUPS[s]));
  log.completed = sections.length > 0 && completedSections.length === sections.length;
  persist();
}

function playBeep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(784, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
    if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
  } catch {
    // ignore
  }
}

function setRestTimer(seconds, autoStart = false) {
  clearInterval(ui.restTimer.intervalId);
  ui.restTimer.totalSec = seconds;
  ui.restTimer.remainingSec = seconds;
  ui.restTimer.running = false;
  ui.restTimer.intervalId = null;
  if (autoStart) toggleRestTimer();
  else render();
}

function toggleRestTimer() {
  if (ui.restTimer.running) {
    clearInterval(ui.restTimer.intervalId);
    ui.restTimer.running = false;
    ui.restTimer.intervalId = null;
    render();
    return;
  }
  if (ui.restTimer.remainingSec <= 0) {
    ui.restTimer.remainingSec = ui.restTimer.totalSec;
  }
  ui.restTimer.running = true;
  ui.restTimer.intervalId = setInterval(() => {
    ui.restTimer.remainingSec--;
    if (ui.restTimer.remainingSec <= 0) {
      clearInterval(ui.restTimer.intervalId);
      ui.restTimer.remainingSec = 0;
      ui.restTimer.running = false;
      ui.restTimer.intervalId = null;
      playBeep();
      showToast('Rest complete — ready for your next set!');
    } else {
      const clock = document.getElementById('rest-clock');
      if (clock) clock.textContent = formatClock(ui.restTimer.remainingSec);
    }
  }, 1000);
  render();
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDayTitle(day) {
  if (!day) return 'Rest';
  const parts = (day.groups || []).map((g) => MUSCLE_GROUPS[g]?.label || g);
  if (day.cardio) parts.push('Cardio');
  if (parts.length === 0) return day.missed ? 'Missed / Rest Day' : 'Rest & Active Recovery';
  return parts.join(' + ');
}

function formatDayPillSub(day) {
  if (!day) return 'Rest';
  const parts = (day.groups || []).map((g) => (MUSCLE_GROUPS[g]?.label || g).slice(0, 4));
  if (day.cardio) parts.push('Card');
  if (parts.length === 0) return day.missed ? 'Miss' : 'Rest';
  return parts.join('+');
}

function performSwap(dayIndex, slotIndex) {
  const exercises = ensureDayPlan(dayIndex);
  const oldEx = exercises[slotIndex];
  const recent = ui.state.swapHistory[dayIndex] || [];
  const res = swapExercise(exercises, slotIndex, ui.state.equipment, {
    postureSafeMode: ui.state.postureSafeMode,
    recentlySwappedIds: recent,
  });
  if (!res.swapped) {
    showToast(res.reason || 'No more unique swaps available for current equipment.');
    return;
  }
  ui.state.dayPlans[dayIndex] = res.exercises.map((e) => e.id);
  ui.state.swapHistory[dayIndex] = [oldEx.id, ...recent].slice(0, 8);
  const iso = getIsoForDayIndex(dayIndex);
  const log = ui.state.logs[iso];
  if (log && Array.isArray(log.checkedIds)) {
    log.checkedIds = log.checkedIds.filter((id) => id !== oldEx.id);
    syncDayCompletionFromChecks(dayIndex, iso);
  }
  persist();
  if (ui.modalExercise && ui.modalExercise.dayIndex === dayIndex && ui.modalExercise.slotIndex === slotIndex) {
    ui.modalExercise = { dayIndex, slotIndex, exercise: res.replacedWith };
  }
  showToast(`Swapped to ${res.replacedWith.name} (0 repeats in today's set)`);
}

function renderAuthGate() {
  const cloud = ui.cloudMode;
  const legacyAvailable = !cloud && hasLegacyUnencryptedData();
  const hasCrypto = cloud || Boolean(window.crypto && window.crypto.subtle);
  const isRegister = ui.authMode === 'register';

  return `
    <div class="auth-shell">
      <div class="card">
        <div class="brand" style="justify-content:center;margin-bottom:8px;">
          <div class="brand-mark" aria-hidden="true">
            <span style="background:#a3e635"></span><span style="background:#38bdf8"></span><span style="background:#a3e635"></span>
            <span style="background:#38bdf8"></span><span style="background:#a3e635"></span><span style="background:#34d399"></span>
          </div>
          <div>
            <div class="brand-title">SplitGrid</div>
            <div class="brand-sub">${cloud ? 'Multi-Phone Cloud Sync · Protected Member Profiles' : 'Private, Login-Protected Fitness Profiles'}</div>
          </div>
        </div>

        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px;">
          <span class="badge badge-lime">No Email ID or Phone Required</span>
          <span class="badge ${cloud ? 'badge-safe' : 'badge-sky'}">
            ${getActiveBackend() === 'netlify' ? 'All-in-Netlify Cloud Active' : (cloud ? 'Cloud Sync Active' : 'Local Device Vault Mode')}
          </span>
        </div>

        ${!hasCrypto ? `
          <div class="auth-error" style="margin-top:12px;">
            Secure encryption requires HTTPS (e.g. Netlify) or localhost. Please open SplitGrid over HTTPS to sign in.
          </div>
        ` : ''}

        <div class="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button class="auth-tab ${!isRegister ? 'is-active' : ''}" role="tab" aria-selected="${!isRegister}" data-action="set-auth-mode" data-mode="login">Sign In</button>
          <button class="auth-tab ${isRegister ? 'is-active' : ''}" role="tab" aria-selected="${isRegister}" data-action="set-auth-mode" data-mode="register">Create Profile</button>
        </div>

        ${ui.authError ? `<div class="auth-error" role="alert" style="margin-bottom:12px;">${escapeHtml(ui.authError)}</div>` : ''}
        ${ui.authInfo ? `<div class="auth-success" role="status" style="margin-bottom:12px;">${escapeHtml(ui.authInfo)}</div>` : ''}

        ${isRegister ? `
          <form id="auth-register-form" class="form-stack" autocomplete="on">
            <label class="field-label">
              Display Name
              <input class="text-input" type="text" name="displayName" placeholder="e.g. Alex" required maxlength="40" />
            </label>
            <label class="field-label">
              Username / Member ID (no email or phone needed)
              <input class="text-input" type="text" name="username" placeholder="e.g. alex_fit or member04" required minlength="3" maxlength="32" autocomplete="username" autocapitalize="none" spellcheck="false" />
            </label>
            <label class="field-label">
              Password (min 6 characters)
              <input class="text-input" type="password" name="password" placeholder="Choose a strong password" required minlength="6" autocomplete="new-password" />
            </label>
            <label class="field-label">
              Confirm Password
              <input class="text-input" type="password" name="confirmPassword" placeholder="Re-enter password" required minlength="6" autocomplete="new-password" />
            </label>
            ${legacyAvailable ? `
              <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.84rem;color:var(--text-soft);cursor:pointer;">
                <input type="checkbox" name="claimLegacy" checked style="width:20px;height:20px;accent-color:var(--accent);margin-top:2px;" />
                <span>Import existing unencrypted workouts on this device into this private profile (and erase the old unencrypted copy).</span>
              </label>
            ` : ''}
            <button type="submit" class="btn btn-primary" ${ui.authBusy || !hasCrypto ? 'disabled' : ''}>
              ${ui.authBusy ? 'Creating Private Profile…' : 'Create Private Profile'}
            </button>
          </form>
        ` : `
          <form id="auth-login-form" class="form-stack" autocomplete="on">
            <label class="field-label">
              Username / Member ID
              <input class="text-input" type="text" name="username" placeholder="Enter your username" required minlength="3" maxlength="32" autocomplete="username" autocapitalize="none" spellcheck="false" />
            </label>
            <label class="field-label">
              Password
              <input class="text-input" type="password" name="password" placeholder="Enter your password" required autocomplete="current-password" />
            </label>
            <button type="submit" class="btn btn-primary" ${ui.authBusy || !hasCrypto ? 'disabled' : ''}>
              ${ui.authBusy ? 'Signing In…' : 'Sign In & Unlock My Workouts'}
            </button>
          </form>
        `}

        <div class="security-note">
          ${cloud
            ? `<strong>Zero Email / Zero Phone Privacy:</strong> Sign up with just a username and password — no email ID or phone number is ever collected. Personal metrics (weight, height, protein targets, posture notes, and exercise kg loads) are locked by Row Level Security to your login only. Admins see only non-personal workout completion and habit streaks.`
            : `<strong>Zero Email / Zero Phone Privacy (Local Mode):</strong> Sign up with just a username and password — each profile is encrypted separately with <strong>AES-256-GCM</strong>. Deploy this project to Netlify (via Git or logged-in Netlify upload) to activate the built-in <strong>Netlify Functions + Blobs</strong> multi-phone sync &amp; privacy-safe <strong>Admin Report</strong> with zero external database.`
          }
        </div>
      </div>
    </div>
  `;
}

function renderOnboarding() {
  const equipSet = new Set(ui.state.equipment);
  const displayName = ui.state.profile?.displayName || ui.session?.username || 'Athlete';
  return `
    <div class="card" style="max-width:920px;margin:20px auto;">
      <div class="section-head">
        <div class="brand">
          <div class="brand-mark">
            <span style="background:#a3e635"></span><span style="background:#38bdf8"></span><span style="background:#a3e635"></span>
            <span style="background:#38bdf8"></span><span style="background:#a3e635"></span><span style="background:#34d399"></span>
          </div>
          <div>
            <div class="brand-title">Welcome, ${escapeHtml(displayName)}</div>
            <div class="brand-sub">Private profile ready (@${escapeHtml(ui.session?.username || '')}) · Set up your gear &amp; split</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" data-action="toggle-theme">${ui.state.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</button>
          <button class="btn btn-sm btn-danger" data-action="logout">Log Out</button>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:14px;">1. Select Your Available Equipment (${ui.state.equipment.length}/14)</h2>
      <div style="display:flex;gap:8px;margin:8px 0 12px;flex-wrap:wrap;">
        <button class="btn btn-sm btn-sky" data-action="equip-all">Select All 14 Gym Equipment</button>
        <button class="btn btn-sm" data-action="equip-bw">Bodyweight Only</button>
      </div>
      <div class="grid-equip">
        ${EQUIPMENT.map((eq) => {
          const on = equipSet.has(eq.id);
          return `<button class="equip-card ${on ? 'is-selected' : ''}" data-action="toggle-equip" data-id="${eq.id}" ${eq.locked ? 'aria-disabled="true"' : ''}>
            <div>
              <span class="equip-cat">${escapeHtml(eq.category)}</span>
              <span class="equip-name">${escapeHtml(eq.label)}</span>
            </div>
            <span class="badge ${on ? 'badge-lime' : ''}">${eq.locked ? 'Base' : (on ? 'On' : 'Off')}</span>
          </button>`;
        }).join('')}
      </div>

      <h2 class="section-title" style="margin-top:22px;">2. Choose Weekly Split (Change Any Day Anytime)</h2>
      <div class="grid-presets" style="margin-top:10px;">
        ${Object.values(SPLIT_PRESETS).map((p) => `
          <button class="preset-card ${ui.state.splitPresetId === p.id ? 'is-selected' : ''}" data-action="select-preset" data-id="${p.id}">
            <div style="font-weight:800;margin-bottom:4px;">${escapeHtml(p.label)}</div>
            <div class="muted">${escapeHtml(p.subtitle)}</div>
          </button>
        `).join('')}
      </div>

      <h2 class="section-title" style="margin-top:22px;">3. Fitness Level &amp; Training Preferences</h2>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
        ${Object.entries(LEVEL_CONFIG).map(([k, v]) => `
          <button class="btn ${ui.state.level === k ? 'btn-primary' : ''}" data-action="set-level" data-id="${k}">
            ${v.label} (${v.sets}×${v.reps})
          </button>
        `).join('')}
        <button class="btn ${ui.state.postureSafeMode ? 'btn-sky' : ''}" data-action="toggle-posture">
          Posture &amp; Spine-Safe Mode: ${ui.state.postureSafeMode ? 'ON' : 'OFF'}
        </button>
      </div>

      <div style="margin-top:22px;display:flex;justify-content:flex-end;">
        <button class="btn btn-primary" style="padding:0 24px;font-size:1rem;" data-action="finish-onboarding">
          Save &amp; Start My Plan &rarr;
        </button>
      </div>
    </div>
  `;
}

const NAV_ICONS = {
  plan: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  workout: '<path d="M2 12h4m12 0h4M6 8v8m12-8v8M9 12h6"/>',
  habits: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  profile: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  admin: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
};

function navIconSvg(type) {
  const inner = NAV_ICONS[type] || NAV_ICONS.admin;
  return `<svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

function renderTopbar() {
  const displayName = ui.state.profile?.displayName || ui.session?.username || 'User';
  const initials = getInitials(displayName);
  const isAdmin = Boolean(ui.session?.isAdmin);
  const syncBadge = (ui.session?.mode === 'netlify' || ui.session?.mode === 'supabase')
    ? (ui.syncStatus === 'saving'
        ? '<span class="badge badge-sky topbar-sync">Syncing…</span>'
        : ui.syncStatus === 'error'
          ? '<span class="badge badge-missed topbar-sync">Sync Error</span>'
          : '<span class="badge badge-safe topbar-sync">Synced</span>')
    : '';

  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">
          <span style="background:#a3e635"></span><span style="background:#38bdf8"></span><span style="background:#a3e635"></span>
          <span style="background:#38bdf8"></span><span style="background:#a3e635"></span><span style="background:#34d399"></span>
        </div>
        <div class="brand-text">
          <div class="brand-title">SplitGrid ${isAdmin ? '<span class="badge badge-amber" style="vertical-align:middle;margin-left:4px;">Admin</span>' : ''}</div>
          <div class="brand-sub">${ui.state.equipment.length}/14 gear · ${LEVEL_CONFIG[ui.state.level]?.label || 'Intermediate'}${ui.state.postureSafeMode ? ' · Posture-Safe' : ''}</div>
        </div>
      </div>
      <div class="topbar-actions">
        ${syncBadge}
        ${ui.deferredInstallPrompt ? `<button class="btn btn-sm btn-primary" data-action="install-pwa">Install</button>` : ''}
        <button class="user-chip hide-on-mobile" data-action="set-tab" data-tab="profile" title="Open your private profile">
          <span class="user-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
          <span>${escapeHtml(displayName)}</span>
        </button>
        <button class="btn btn-sm" data-action="toggle-theme" aria-label="Toggle color theme">${ui.state.theme === 'dark' ? 'Light' : 'Dark'}</button>
        <button class="btn btn-sm" data-action="open-settings">Gear</button>
        <button class="btn btn-sm btn-danger" data-action="logout">Log Out</button>
      </div>
    </header>
    <nav class="nav-tabs ${isAdmin ? 'has-5-tabs' : 'has-4-tabs'}" role="tablist" aria-label="Main navigation">
      <button class="nav-tab ${ui.activeTab === 'plan' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'plan'}" data-action="set-tab" data-tab="plan">
        ${navIconSvg('plan')}
        <span class="nav-label-full">Weekly Plan &amp; Map</span>
        <span class="nav-label-short">Plan</span>
      </button>
      <button class="nav-tab ${ui.activeTab === 'workout' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'workout'}" data-action="set-tab" data-tab="workout">
        ${navIconSvg('workout')}
        <span class="nav-label-full">Today's Workout</span>
        <span class="nav-label-short">Workout</span>
      </button>
      <button class="nav-tab ${ui.activeTab === 'habits' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'habits'}" data-action="set-tab" data-tab="habits">
        ${navIconSvg('habits')}
        <span class="nav-label-full">Habit Tracker</span>
        <span class="nav-label-short">Habits</span>
      </button>
      <button class="nav-tab ${ui.activeTab === 'profile' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'profile'}" data-action="set-tab" data-tab="profile">
        ${navIconSvg('profile')}
        <span class="nav-label-full">My Profile</span>
        <span class="nav-label-short">Profile</span>
      </button>
      ${isAdmin ? `<button class="nav-tab ${ui.activeTab === 'admin' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'admin'}" data-action="set-tab" data-tab="admin">
        ${navIconSvg('admin')}
        <span class="nav-label-full">Admin Report</span>
        <span class="nav-label-short">Admin</span>
      </button>` : ''}
    </nav>
  `;
}

function renderAdminTab() {
  if (!ui.session || !ui.session.isAdmin) {
    return `<section class="card"><h2 class="section-title">Access Restricted</h2><p class="muted">Admin privileges are required to view member progress summaries.</p></section>`;
  }

  const now = new Date();
  const rows = Array.isArray(ui.adminReportRows) ? ui.adminReportRows : [];
  const enriched = rows.map((r) => ({
    row: r,
    status: classifyHabitStatus(r, now),
    strip14: buildLast14DaysActivity(r.recent_activity_dates, now),
  }));

  const totalMembers = enriched.length;
  const onTrackCount = enriched.filter((x) => x.status.code === 'on_track').length;
  const atRiskOrInactive = enriched.filter((x) => x.status.code === 'at_risk' || x.status.code === 'inactive').length;
  const avgWeeklyPct = totalMembers > 0
    ? Math.round(enriched.reduce((acc, x) => acc + Number(x.row.weekly_completion_pct || 0), 0) / totalMembers)
    : 0;

  const q = ui.adminSearch.trim().toLowerCase();
  const filtered = enriched
    .filter((item) => {
      if (ui.adminFilter !== 'all' && item.status.code !== ui.adminFilter) return false;
      if (q && !String(item.row.member_label || '').toLowerCase().includes(q)) return false;
      return true;
    })
    .sort((a, b) => {
      if (ui.adminSort === 'weekly') return (b.row.weekly_completion_pct || 0) - (a.row.weekly_completion_pct || 0);
      if (ui.adminSort === 'last_active') return String(b.row.last_workout_date || '').localeCompare(String(a.row.last_workout_date || ''));
      if (ui.adminSort === 'name') return String(a.row.member_label || '').localeCompare(String(b.row.member_label || ''));
      return (b.row.current_streak || 0) - (a.row.current_streak || 0);
    });

  return `
    <div class="privacy-shield">
      <strong>Privacy-Safe Admin View (Server-Enforced):</strong> This dashboard reads strictly from the non-personal progress summary store and displays <strong>only workout completion and habit continuation</strong> across individual member phones. Personal details (body weight, height, protein targets, exercise kg loads, and private posture notes — and zero email/phone) stay isolated in each member's private store and are never accessible here.
    </div>

    <div class="grid-kpi">
      <div class="kpi-card">
        <div class="kpi-val">${totalMembers}</div>
        <div class="kpi-label">Total Members Tracked</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--accent);">${onTrackCount}</div>
        <div class="kpi-label">On Track (Active Habit)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--amber);">${atRiskOrInactive}</div>
        <div class="kpi-label">At Risk / Inactive (3+ Days)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--sky);">${avgWeeklyPct}%</div>
        <div class="kpi-label">Avg Weekly Completion</div>
      </div>
    </div>

    <section class="card">
      <div class="section-head">
        <div>
          <h2 class="section-title">Member Workout &amp; Habit Continuation Report</h2>
          <div class="muted">14-day continuation strip shows oldest (left) to today (right)</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-sky" data-action="refresh-admin-report" ${ui.adminLoading ? 'disabled' : ''}>
            ${ui.adminLoading ? 'Refreshing…' : '&#8635; Refresh Report'}
          </button>
          <button class="btn btn-sm btn-primary" data-action="export-admin-csv" ${rows.length === 0 ? 'disabled' : ''}>
            Export All Members CSV
          </button>
        </div>
      </div>

      ${ui.adminError ? `<div class="auth-error" style="margin-bottom:12px;">${escapeHtml(ui.adminError)}</div>` : ''}

      <div class="admin-controls">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${[
            ['all', `All (${totalMembers})`],
            ['on_track', `On Track (${onTrackCount})`],
            ['at_risk', 'At Risk'],
            ['inactive', 'Inactive 7+d'],
          ].map(([code, label]) => `
            <button class="btn btn-sm ${ui.adminFilter === code ? 'btn-primary' : ''}" data-action="set-admin-filter" data-id="${code}">${label}</button>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input
            type="search"
            id="admin-search-input"
            class="select-sm"
            style="min-width:190px;"
            placeholder="Filter member name…"
            value="${escapeHtml(ui.adminSearch)}"
          />
          <select class="select-sm" data-action="set-admin-sort" aria-label="Sort member report">
            <option value="streak" ${ui.adminSort === 'streak' ? 'selected' : ''}>Sort: Highest Streak</option>
            <option value="weekly" ${ui.adminSort === 'weekly' ? 'selected' : ''}>Sort: Weekly %</option>
            <option value="last_active" ${ui.adminSort === 'last_active' ? 'selected' : ''}>Sort: Most Recent</option>
            <option value="name" ${ui.adminSort === 'name' ? 'selected' : ''}>Sort: Name (A–Z)</option>
          </select>
        </div>
      </div>

      ${ui.adminLoading && rows.length === 0 ? `
        <p class="muted" style="text-align:center;padding:28px 0;">Loading non-personal member progress summaries…</p>
      ` : filtered.length === 0 ? `
        <p class="muted" style="text-align:center;padding:28px 0;">No member workout records match this filter yet.</p>
      ` : `
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Habit Status</th>
                <th>Streak</th>
                <th>This Week</th>
                <th>Groups Trained</th>
                <th>Last 14 Days</th>
                <th>Total</th>
                <th>Last Workout</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(({ row, status, strip14 }) => {
                const groups = Array.isArray(row.groups_trained_this_week) ? row.groups_trained_this_week : [];
                const pct = Math.min(100, Math.max(0, Number(row.weekly_completion_pct || 0)));
                return `
                  <tr>
                    <td data-label="Member" class="admin-cell-member"><strong>${escapeHtml(row.member_label)}</strong></td>
                    <td data-label="Status"><span class="badge ${status.badgeClass}">${escapeHtml(status.label)}</span></td>
                    <td data-label="Streak"><strong>${Number(row.current_streak || 0)}</strong> <span class="muted">days</span></td>
                    <td data-label="This Week">
                      <div class="admin-week-cell">
                        <div><strong>${pct}%</strong> <span class="muted">(${Number(row.completed_days_this_week || 0)}/${Number(row.active_days_this_week || 0)})</span></div>
                        <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%"></div></div>
                      </div>
                    </td>
                    <td data-label="Groups">
                      <div class="admin-groups-cell">
                        <span class="badge ${groups.length === 6 ? 'badge-lime' : ''}">${groups.length}/6</span>
                        ${groups.map((g) => `<span class="badge badge-sky">${escapeHtml(MUSCLE_GROUPS[g]?.label || g)}</span>`).join('')}
                      </div>
                    </td>
                    <td data-label="Last 14 Days">
                      <div class="strip-14" title="Last 14 days activity (oldest to today)">
                        ${strip14.map((d) => `<span class="strip-dot ${d.done ? 'is-done' : ''}" title="${d.iso}: ${d.done ? 'Completed' : 'No log'}"></span>`).join('')}
                      </div>
                    </td>
                    <td data-label="Total"><strong>${Number(row.total_workouts || 0)}</strong></td>
                    <td data-label="Last Workout" class="muted" style="white-space:nowrap;">${escapeHtml(row.last_workout_date || 'Never')}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `}
    </section>
  `;
}

function renderProfileTab(stats) {
  const p = ui.state.profile || {};
  const displayName = p.displayName || ui.session.username;
  const initials = getInitials(displayName);
  const protein = computeProteinTargets(p.weightKg, p.goal);
  const joined = p.createdAt ? new Date(p.createdAt).toLocaleDateString() : 'Active';
  const isCloud = ui.session.mode === 'netlify' || ui.session.mode === 'supabase';
  const isNetlify = ui.session.mode === 'netlify';

  return `
    <div class="grid-2">
      <section class="card">
        <div class="profile-header">
          <div class="profile-avatar-lg" aria-hidden="true">${escapeHtml(initials)}</div>
          <div>
            <h2 class="section-title" style="font-size:1.25rem;">${escapeHtml(displayName)}</h2>
            <div class="muted">@${escapeHtml(ui.session.username)} · Member since ${escapeHtml(joined)}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
              <span class="badge badge-safe">${isNetlify ? 'Netlify Private Vault' : (isCloud ? 'Cloud Owner-Only Vault' : 'AES-256-GCM Local Vault')}</span>
              <span class="badge badge-lime">${stats.totalWorkouts} Workouts Logged</span>
            </div>
          </div>
        </div>

        <form id="profile-details-form" class="form-stack">
          <div class="field-row-2">
            <label class="field-label">
              Display Name (Private)
              <input class="text-input" type="text" name="displayName" value="${escapeHtml(displayName)}" required maxlength="40" />
            </label>
            <label class="field-label">
              Report Alias (Shown on Admin Habit Report)
              <input class="text-input" type="text" name="reportAlias" value="${escapeHtml(p.reportAlias || '')}" placeholder="Optional e.g. Member-04" maxlength="32" />
            </label>
          </div>

          <div class="field-row-2">
            <label class="field-label">
              Body Weight (kg · Private Only)
              <input class="text-input" type="number" name="weightKg" step="0.5" min="25" max="250" value="${escapeHtml(p.weightKg ?? '')}" placeholder="e.g. 70" />
            </label>
            <label class="field-label">
              Height (cm · Private Only)
              <input class="text-input" type="number" name="heightCm" step="1" min="100" max="240" value="${escapeHtml(p.heightCm ?? '')}" placeholder="e.g. 170" />
            </label>
          </div>

          <div class="field-row-2">
            <label class="field-label">
              Primary Fitness Goal (Private)
              <select class="text-input" name="goal">
                ${Object.entries(GOAL_CONFIG).map(([k, cfg]) => `
                  <option value="${k}" ${p.goal === k ? 'selected' : ''}>${escapeHtml(cfg.label)}</option>
                `).join('')}
              </select>
            </label>
            <label class="field-label">
              Auto-Lock Inactivity Timeout
              <select class="text-input" name="autoLockMinutes">
                ${[
                  [15, '15 minutes'],
                  [30, '30 minutes (Recommended)'],
                  [60, '60 minutes'],
                  [0, 'Off (Lock on tab close / logout)'],
                ].map(([val, label]) => `
                  <option value="${val}" ${Number(p.autoLockMinutes ?? 30) === val ? 'selected' : ''}>${label}</option>
                `).join('')}
              </select>
            </label>
          </div>

          <label class="field-label">
            Private Training / Posture Notes (never shared with admins)
            <textarea class="text-area" name="notes" placeholder="e.g. Keep right scapula depressed on presses; finish with 30s dead hang...">${escapeHtml(p.notes || '')}</textarea>
          </label>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">Save Private Profile</button>
          </div>
        </form>

        ${protein ? `
          <div class="protein-box">
            <div style="font-weight:800;font-size:0.94rem;">Your Daily Protein Target (${escapeHtml(String(p.weightKg))} kg · Private)</div>
            <div class="muted" style="margin-top:4px;">
              Goal: <strong>${escapeHtml(protein.goalLabel)}</strong><br/>
              Minimum Active Target: <strong>${protein.minG} g/day</strong> · Optimal Recovery Range: <strong>${protein.optLowG}–${protein.optHighG} g/day</strong>
            </div>
          </div>
        ` : ''}
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Account Security &amp; Access Control</h2>
            <div class="muted">Changes apply strictly to @${escapeHtml(ui.session.username)}</div>
          </div>
          <button class="btn btn-sm btn-danger" data-action="logout">Lock &amp; Log Out</button>
        </div>

        <form id="change-password-form" class="form-stack" style="padding-bottom:16px;border-bottom:1px solid var(--border);">
          <div style="font-weight:800;font-size:0.92rem;">Change Password</div>
          ${(!isCloud || isNetlify) ? `
            <label class="field-label">
              Current Password
              <input class="text-input" type="password" name="currentPassword" required autocomplete="current-password" />
            </label>
          ` : ''}
          <label class="field-label">
            New Password (min 6 characters)
            <input class="text-input" type="password" name="newPassword" required minlength="6" autocomplete="new-password" />
          </label>
          <label class="field-label">
            Confirm New Password
            <input class="text-input" type="password" name="confirmNewPassword" required minlength="6" autocomplete="new-password" />
          </label>
          <button type="submit" class="btn btn-sky">Update Password</button>
        </form>

        <div style="margin-top:16px;padding-bottom:16px;border-bottom:1px solid var(--border);">
          <div style="font-weight:800;font-size:0.92rem;margin-bottom:8px;">My Data Portability (Only Your Account)</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" data-action="export-json">Export My JSON Backup</button>
            <button class="btn btn-sm" data-action="export-csv">Export My Logs CSV</button>
            <label class="btn btn-sm" style="cursor:pointer;">
              Import Into My Account
              <input type="file" accept="application/json" id="import-json-input" style="display:none;" />
            </label>
          </div>
        </div>

        <form id="delete-account-form" class="form-stack" style="margin-top:16px;">
          <div style="font-weight:800;font-size:0.92rem;color:var(--danger);">${isCloud ? 'Erase My Cloud Profile & Progress Data' : 'Delete My Account & Encrypted Vault'}</div>
          <p class="muted" style="margin:0;">Permanently removes your profile and workout logs. Other members remain untouched.</p>
          ${(!isCloud || isNetlify) ? `
            <label class="field-label">
              Confirm with Your Password
              <input class="text-input" type="password" name="deletePassword" placeholder="Enter your password to permanently delete" required autocomplete="current-password" />
            </label>
          ` : `
            <label class="field-label">
              Type DELETE to confirm
              <input class="text-input" type="text" name="deleteConfirmText" placeholder="DELETE" required />
            </label>
          `}
          <button type="submit" class="btn btn-danger">${isCloud ? 'Erase My Cloud Data & Log Out' : 'Permanently Delete My Account'}</button>
        </form>
      </section>
    </div>
  `;
}

function renderPlanTab(stats) {
  const weekDates = getWeekDates(new Date());
  const todayIso = getIsoDate(new Date());
  const trainedSet = new Set(stats.trainedGroupsThisWeek);
  const unassigned = getUnassignedGroups(ui.state.schedule);
  const check = validateSchedule(ui.state.schedule);
  const hints = getSynergistHints(ui.state.schedule);

  const selectedDayForMap = ui.selectedMapGroup
    ? ui.state.schedule.find((d) => d.groups.includes(ui.selectedMapGroup))
    : null;

  return `
    <div class="grid-2">
      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">7-Day Flexible Schedule</h2>
            <div class="muted">${check.valid ? '6 / 6 unique muscle groups · 0 weekly repeats' : `${6 - unassigned.length} / 6 assigned · ${unassigned.length} unassigned`}</div>
          </div>
          <button class="btn btn-sm ${ui.showCustomizer ? 'btn-sky' : ''}" data-action="toggle-customizer">
            ${ui.showCustomizer ? 'Hide Customizer' : 'Customize Split'}
          </button>
        </div>

        ${unassigned.length ? `
          <div class="hint-box" style="margin-top:0;margin-bottom:12px;">
            <strong>Unassigned this week:</strong> ${unassigned.map((g) => MUSCLE_GROUPS[g].label).join(', ')}.
            Open any day in <strong>Today's Workout</strong> (or use Customize Split) to place them.
          </div>
        ` : ''}

        ${ui.showCustomizer ? `
          <div style="padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border-strong);margin-bottom:14px;">
            <div style="font-weight:800;font-size:0.88rem;margin-bottom:8px;">Quick Presets</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
              ${Object.values(SPLIT_PRESETS).map((p) => `
                <button class="btn btn-sm ${ui.state.splitPresetId === p.id ? 'btn-primary' : ''}" data-action="apply-preset" data-id="${p.id}">
                  ${escapeHtml(p.label)}
                </button>
              `).join('')}
            </div>
            <div style="font-weight:800;font-size:0.88rem;margin-bottom:6px;">Pair or Reassign Any Muscle Group (Max 2 Strength/Day)</div>
            <div class="customizer-grid">
              ${ALL_GROUPS.map((g) => {
                const assigned = ui.state.schedule.find((d) => d.groups.includes(g))?.dayIndex ?? -1;
                return `<div class="cust-row">
                  <span style="font-weight:700;">${MUSCLE_GROUPS[g].label}</span>
                  <select class="select-sm" data-action="move-group" data-group="${g}" aria-label="Assign day for ${MUSCLE_GROUPS[g].label}">
                    ${assigned === -1 ? `<option value="-1" selected>Unassigned</option>` : ''}
                    ${DAY_NAMES.map((dn, idx) => {
                      const dGroups = ui.state.schedule[idx].groups;
                      const full = dGroups.length >= 2 && !dGroups.includes(g);
                      const tag = dGroups.length ? ` (${dGroups.map((x) => MUSCLE_GROUPS[x].label).join(' + ')})` : (ui.state.schedule[idx].cardio ? ' (Cardio)' : ' (Rest)');
                      return `<option value="${idx}" ${idx === assigned ? 'selected' : ''} ${full ? 'disabled' : ''}>${dn}${tag}</option>`;
                    }).join('')}
                  </select>
                </div>`;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div class="week-list">
          ${ui.state.schedule.map((day, idx) => {
            const wd = weekDates[idx];
            const log = ui.state.logs[wd.iso];
            const isToday = wd.iso === todayIso;
            const isDone = Boolean(log && log.completed);
            const isDouble = day.groups.length === 2;
            const hasAny = day.groups.length > 0 || day.cardio;
            return `<div class="day-row ${isToday ? 'is-today' : ''} ${isDone ? 'is-done' : ''} ${day.missed ? 'is-missed' : ''}">
              <span class="day-name">${DAY_NAMES[idx]}</span>
              <div class="day-groups">
                ${!hasAny
                  ? `<span class="badge ${day.missed ? 'badge-missed' : ''}">${day.missed ? 'Missed / Rescheduled' : 'Rest / Recovery'}</span>`
                  : `${day.groups.map((g) => `<span class="badge ${trainedSet.has(g) ? 'badge-lime' : 'badge-sky'}">${MUSCLE_GROUPS[g].label}</span>`).join('')}
                     ${day.cardio ? `<span class="badge badge-amber">Cardio</span>` : ''}`
                }
                ${isDouble ? `<span class="badge badge-amber">Double Muscle</span>` : ''}
                ${isToday ? `<span class="badge">Today</span>` : ''}
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                ${isDouble && ui.showCustomizer ? `<button class="btn btn-sm" data-action="split-day" data-day="${idx}">Split</button>` : ''}
                ${ui.showCustomizer ? `<button class="btn btn-sm ${day.cardio ? 'btn-sky' : ''}" data-action="toggle-day-focus" data-day="${idx}" data-group="cardio">+Cardio</button>` : ''}
                ${idx < 6 && ui.showCustomizer ? `<button class="btn btn-sm" data-action="swap-days" data-day-a="${idx}" data-day-b="${idx + 1}" title="Swap with ${DAY_NAMES[idx + 1]}">&#8645;</button>` : ''}
                <button class="btn btn-sm ${isToday ? 'btn-primary' : ''}" data-action="open-day" data-day="${idx}">
                  ${hasAny ? (isDone ? 'Done ✓' : 'Open') : 'Edit'}
                </button>
              </div>
            </div>`;
          }).join('')}
        </div>

        ${hints.length ? `
          <div class="hint-box">
            <strong>Synergist Recovery Hint:</strong> ${escapeHtml(hints[0].message)}
          </div>
        ` : ''}
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Interactive Muscle Coverage Map</h2>
            <div class="muted">Tap any muscle region to inspect &amp; jump to its workout day</div>
          </div>
          <span class="badge badge-lime">${stats.trainedGroupsThisWeek.length} / 6 Trained</span>
        </div>

        ${renderAnatomyMap({
          mode: 'weekly',
          trainedGroups: trainedSet,
          selectedGroup: ui.selectedMapGroup,
          interactive: true,
        })}

        <div class="map-legend">
          <span><i class="legend-dot" style="background:#a3e635"></i>Trained This Week</span>
          <span><i class="legend-dot" style="background:#38bdf8"></i>Scheduled This Week</span>
        </div>

        ${ui.selectedMapGroup && selectedDayForMap ? `
          <div style="margin-top:14px;padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div>
              <div style="font-weight:800;">${MUSCLE_GROUPS[ui.selectedMapGroup].label} · ${DAY_NAMES[selectedDayForMap.dayIndex]}</div>
              <div class="muted">
                ${escapeHtml(formatDayTitle(selectedDayForMap))} ·
                ${trainedSet.has(ui.selectedMapGroup) ? 'Trained ✓' : 'Scheduled'}
              </div>
            </div>
            <button class="btn btn-sm btn-primary" data-action="open-day" data-day="${selectedDayForMap.dayIndex}">
              Go to ${DAY_NAMES[selectedDayForMap.dayIndex]} Workout &rarr;
            </button>
          </div>
        ` : ''}

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px;">
          ${ALL_GROUPS.map((g) => `
            <button class="badge ${trainedSet.has(g) ? 'badge-lime' : ''}" style="cursor:pointer;padding:6px 10px;" data-action="select-map-group" data-group="${g}">
              ${MUSCLE_GROUPS[g].label} ${trainedSet.has(g) ? '✓' : '·'}
            </button>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderTodaySelectorPanel(dayIndex, stats) {
  const day = ui.state.schedule[dayIndex];
  const trainedSet = new Set(stats.trainedGroupsThisWeek);
  const unassigned = new Set(getUnassignedGroups(ui.state.schedule));
  const nextDayName = DAY_NAMES[(dayIndex + 1) % 7];
  const hasAny = day.groups.length > 0 || day.cardio;

  return `
    <section class="focus-panel">
      <div class="section-head" style="margin-bottom:${ui.showTodaySelector ? '8px' : '0'};">
        <div>
          <h2 class="section-title" style="font-size:0.98rem;">Choose Workout for ${DAY_NAMES[dayIndex]}</h2>
          <div class="muted">Tap 1 or 2 muscle groups (+ optional Cardio), or mark missed to double up ${nextDayName}</div>
        </div>
        <button class="btn btn-sm" data-action="toggle-today-selector">
          ${ui.showTodaySelector ? 'Hide Selector' : 'Change Today’s Workout'}
        </button>
      </div>

      ${ui.showTodaySelector ? `
        <div class="focus-chips" role="group" aria-label="Select muscle groups for ${DAY_NAMES[dayIndex]}">
          ${ALL_GROUPS.map((g) => {
            const isOnToday = day.groups.includes(g);
            const assignedDay = ui.state.schedule.find((d) => d.groups.includes(g));
            const isTrained = trainedSet.has(g);
            const isUnassigned = unassigned.has(g);
            let sub = '';
            if (isOnToday) sub = '✓';
            else if (isTrained) sub = 'Done';
            else if (isUnassigned) sub = 'Unassigned';
            else if (assignedDay) sub = DAY_NAMES[assignedDay.dayIndex];
            return `<button class="focus-chip ${isOnToday ? 'is-on' : ''} ${isUnassigned ? 'is-unassigned' : ''}" data-action="toggle-day-focus" data-day="${dayIndex}" data-group="${g}">
              <span>${MUSCLE_GROUPS[g].label}</span>
              ${sub ? `<span class="focus-chip-sub">(${sub})</span>` : ''}
            </button>`;
          }).join('')}

          <button class="focus-chip is-cardio ${day.cardio ? 'is-on' : ''}" data-action="toggle-day-focus" data-day="${dayIndex}" data-group="cardio">
            <span>+ Cardio</span>
            ${day.cardio ? `<span class="focus-chip-sub">(On)</span>` : ''}
          </button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          ${hasAny ? `
            <button class="btn btn-sm btn-sky" data-action="skip-double-next" data-day="${dayIndex}">
              Couldn't Attend ${DAY_NAMES[dayIndex]} &rarr; Double Up ${nextDayName}
            </button>
            <button class="btn btn-sm" data-action="mark-day-rest" data-day="${dayIndex}">
              Make ${DAY_NAMES[dayIndex]} Rest Day
            </button>
          ` : `
            <span class="muted">${DAY_NAMES[dayIndex]} is currently ${day.missed ? 'marked Missed / Rest' : 'a Rest Day'}. Tap any muscle chip or +Cardio above to train today.</span>
          `}
        </div>

        ${unassigned.size > 0 ? `
          <div class="hint-box" style="margin-top:10px;">
            <strong>Unassigned this week:</strong> ${Array.from(unassigned).map((g) => MUSCLE_GROUPS[g].label).join(', ')} — tap any highlighted chip above to add it to ${DAY_NAMES[dayIndex]}.
          </div>
        ` : ''}
      ` : ''}
    </section>
  `;
}

function renderWorkoutTab(stats) {
  const dayIndex = ui.selectedDayIndex;
  const day = ui.state.schedule[dayIndex];
  const sections = getDayActiveSections(day);
  const weekDates = getWeekDates(new Date());
  const iso = weekDates[dayIndex].iso;
  const log = ui.state.logs[iso] || { completed: false, checkedIds: [], completedGroups: [], completedFinishers: [] };
  const checkedSet = new Set(log.checkedIds || []);
  const finChecked = new Set(log.completedFinishers || []);

  const exercises = ensureDayPlan(dayIndex);
  const finishers = getDayFinishers(ui.state.equipment, ui.state.postureSafeMode);
  const isDoubleStrength = day.groups.length === 2;
  const rx = getPrescription(ui.state.level, isDoubleStrength, ui.state.balancedLength);
  const estMin = sections.length ? estimateSessionMinutes(exercises.length, rx.sets, rx.restSec, day.cardio ? 1 : finishers.length) : 15;

  return `
    <div class="day-strip" role="tablist" aria-label="Select weekday">
      ${ui.state.schedule.map((d, idx) => {
        const dIso = weekDates[idx].iso;
        const done = Boolean(ui.state.logs[dIso]?.completed);
        return `<button class="day-pill ${idx === dayIndex ? 'is-active' : ''} ${done ? 'is-done' : ''} ${d.missed ? 'is-missed' : ''}" data-action="open-day" data-day="${idx}">
          <span class="day-pill-name">${DAY_NAMES[idx]} ${done ? '✓' : ''}</span>
          <span class="day-pill-sub">${escapeHtml(formatDayPillSub(d))}</span>
        </button>`;
      }).join('')}
    </div>

    ${renderTodaySelectorPanel(dayIndex, stats)}

    <div class="timer-bar">
      <div class="timer-top">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="muted" style="font-weight:700;font-size:0.78rem;letter-spacing:0.04em;">REST</span>
          <span id="rest-clock" class="timer-clock">${formatClock(ui.restTimer.remainingSec)}</span>
        </div>
        <div class="timer-controls">
          <button class="btn btn-sm btn-primary" data-action="toggle-timer">${ui.restTimer.running ? 'Pause' : 'Start'}</button>
          <button class="btn btn-sm" data-action="reset-timer">Reset</button>
        </div>
      </div>
      <div class="timer-presets" role="group" aria-label="Rest timer presets">
        ${[30, 45, 60, 90, 120].map((s) => `
          <button class="btn btn-sm ${ui.restTimer.totalSec === s ? 'btn-sky' : ''}" data-action="set-timer" data-sec="${s}">${s}s</button>
        `).join('')}
      </div>
    </div>

    <section class="card">
      <div class="section-head">
        <div>
          <h2 class="section-title">
            ${DAY_NAMES[dayIndex]} · ${escapeHtml(formatDayTitle(day))}
          </h2>
          <div class="muted">
            ${sections.length
              ? `${exercises.length} exercises selected · ~${estMin} min · ${rx.sets} sets × ${rx.reps} reps · ${rx.restSec}s rest`
              : (day.missed
                  ? 'Marked as Missed / Rescheduled — your muscle groups were moved so your week stays complete.'
                  : 'Scheduled Rest Day — preserves your Habit Streak while letting joints and spine recover.')}
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${day.groups.length === 1 ? `
            <button class="btn btn-sm" data-action="toggle-daily-count">
              Default: ${ui.state.dailyExerciseCount} (Switch to ${ui.state.dailyExerciseCount === 6 ? 5 : 6})
            </button>
          ` : ''}
          ${isDoubleStrength ? `
            <button class="btn btn-sm ${ui.state.balancedLength ? 'btn-sky' : ''}" data-action="toggle-balanced">
              Balanced Length: ${ui.state.balancedLength ? 'ON' : 'OFF'}
            </button>
          ` : ''}
          ${sections.length ? `
            <button class="btn btn-sm ${log.completed ? 'btn-primary' : ''}" data-action="toggle-day-complete" data-day="${dayIndex}">
              ${log.completed ? 'Day Completed ✓' : 'Mark Day Complete'}
            </button>
          ` : ''}
        </div>
      </div>

      ${sections.length === 0 ? `
        <div style="padding:16px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);">
          <p style="margin:0 0 8px;font-weight:700;">${day.missed ? 'Missed Day Handled Cleanly' : 'Active Recovery Suggestions'}</p>
          <p class="muted" style="margin:0;">${day.missed
            ? 'Your missed workout has been shifted so you can double up on your next gym day without losing weekly muscle coverage or breaking your streak.'
            : '10–15 min easy walk or indoor spin, gentle doorway chest stretch, half-kneeling hip-flexor stretch, and a 25-second Dead Hang for spinal decompression.'}</p>
        </div>
      ` : `
        ${sections.map((groupId, sIdx) => {
          const groupMeta = ALL_WORKOUT_GROUPS[groupId];
          const groupEx = exercises
            .map((ex, slotIndex) => ({ ex, slotIndex }))
            .filter((item) => item.ex.group === groupId);
          const doneCount = groupEx.filter((item) => checkedSet.has(item.ex.id)).length;
          const pct = groupEx.length ? Math.round((doneCount / groupEx.length) * 100) : 0;
          const isCardioSec = groupId === 'cardio';

          return `
            <div style="margin-top:${sIdx > 0 ? '22px' : '6px'};">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <div style="font-weight:800;font-size:0.96rem;">
                  ${sections.length > 1 ? `Part ${sIdx + 1} · ` : ''}${escapeHtml(groupMeta?.label || groupId)}
                  <span class="muted">(${doneCount}/${groupEx.length} done)</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <button class="btn btn-sm" data-action="open-add-picker" data-day="${dayIndex}" data-group="${groupId}">+ Add Exercise</button>
                  <span class="badge ${pct === 100 ? 'badge-lime' : ''}">${pct === 100 ? 'Done ✓' : `${pct}%`}</span>
                </div>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div class="ex-list">
                ${groupEx.map(({ ex, slotIndex }) => {
                  const checked = checkedSet.has(ex.id);
                  const savedWt = ui.state.weightHistory[ex.id]?.weightKg ?? ex.defaultWeightKg;
                  const savedReps = ui.state.weightHistory[ex.id]?.reps ?? (ex.defaultReps || rx.reps);
                  return `
                    <article class="ex-card ${checked ? 'is-checked' : ''}">
                      <label class="ex-check-wrap" aria-label="Mark ${escapeHtml(ex.name)} complete">
                        <input type="checkbox" class="ex-check" ${checked ? 'checked' : ''} data-action="toggle-ex" data-day="${dayIndex}" data-ex="${ex.id}" />
                      </label>
                      <button class="diagram-thumb" data-action="open-modal" data-day="${dayIndex}" data-slot="${slotIndex}" aria-label="Open Form Guide for ${escapeHtml(ex.name)}">
                        ${renderDiagramSvg(ex.diagram)}
                      </button>
                      <div class="ex-body">
                        <h3 class="ex-title">${escapeHtml(ex.name)}</h3>
                        <div class="ex-meta">
                          <span class="badge ${isCardioSec ? 'badge-amber' : 'badge-sky'}">${escapeHtml(SUB_LABELS[ex.sub] || ex.sub)}</span>
                          <span class="badge">${escapeHtml(EQUIP_BY_ID[ex.equipment]?.label || ex.equipment)}</span>
                          ${isCardioSec ? '' : `<span class="badge">${rx.sets} sets · ${rx.restSec}s</span>`}
                          ${ui.state.postureSafeMode && ex.postureSafe ? `<span class="badge badge-safe">Posture-Safe</span>` : ''}
                        </div>
                        <p class="ex-cue">${escapeHtml(ex.cue)}</p>
                        <div class="ex-log-row">
                          ${isCardioSec ? '' : `
                            <label class="log-field"><span class="muted">kg</span>
                              <input type="number" inputmode="decimal" step="0.5" min="0" class="log-input" value="${savedWt}" data-action="log-weight" data-ex="${ex.id}" aria-label="Weight in kg for ${escapeHtml(ex.name)}" />
                            </label>
                          `}
                          <label class="log-field ${isCardioSec ? 'is-wide' : ''}"><span class="muted">${isCardioSec ? 'Target' : 'Reps'}</span>
                            <input type="text" class="log-input" value="${escapeHtml(savedReps)}" data-action="log-reps" data-ex="${ex.id}" aria-label="Target for ${escapeHtml(ex.name)}" />
                          </label>
                        </div>
                      </div>
                      <div class="ex-actions-grid ${groupEx.length > 1 ? 'has-4' : 'has-3'}">
                        <button class="btn btn-sm" data-action="swap-ex" data-day="${dayIndex}" data-slot="${slotIndex}">&#8635; Swap</button>
                        <button class="btn btn-sm" data-action="open-replace-picker" data-day="${dayIndex}" data-slot="${slotIndex}" data-group="${ex.group}">&#9776; Pick</button>
                        <button class="btn btn-sm btn-sky" data-action="open-modal" data-day="${dayIndex}" data-slot="${slotIndex}">Guide</button>
                        ${groupEx.length > 1 ? `<button class="btn btn-sm btn-danger" data-action="remove-ex" data-day="${dayIndex}" data-slot="${slotIndex}" aria-label="Remove ${escapeHtml(ex.name)}">Remove</button>` : ''}
                      </div>
                    </article>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      `}

      <div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border);">
        <div class="section-head">
          <h3 class="section-title">Cooldown &amp; Spinal Decompression Finishers</h3>
          <span class="muted">Matched to your selected gear</span>
        </div>
        <div class="ex-list">
          ${finishers.map((f) => {
            const done = finChecked.has(f.id);
            return `<div class="day-row ${done ? 'is-done' : ''}">
              <label style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1;">
                <input type="checkbox" class="ex-check" ${done ? 'checked' : ''} data-action="toggle-finisher" data-day="${dayIndex}" data-fin="${f.id}" />
                <div>
                  <div style="font-weight:800;font-size:0.92rem;">${escapeHtml(f.name)} <span class="badge badge-lime">${escapeHtml(f.duration)}</span></div>
                  <div class="muted">${escapeHtml(f.prescription)} · ${escapeHtml(f.cue)}</div>
                </div>
              </label>
              <span class="badge">${escapeHtml(EQUIP_BY_ID[f.equipment]?.label || f.equipment)}</span>
            </div>`;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPickerModal() {
  if (!ui.pickerModal) return '';
  const { mode, dayIndex, slotIndex, groupId, search = '', showAllGear = false } = ui.pickerModal;
  const groupMeta = ALL_WORKOUT_GROUPS[groupId];
  const currentDayEx = ensureDayPlan(dayIndex);
  const activeIds = new Set(currentDayEx.map((e) => e.id));
  const currentSlotId = mode === 'replace' ? currentDayEx[slotIndex]?.id : null;
  const equipSet = new Set(['bodyweight', ...ui.state.equipment]);
  const q = search.trim().toLowerCase();

  const candidates = EXERCISES.filter((ex) => {
    if (ex.group !== groupId) return false;
    if (!showAllGear && !equipSet.has(ex.equipment)) return false;
    if (q) {
      const equipLabel = (EQUIP_BY_ID[ex.equipment]?.label || ex.equipment).toLowerCase();
      const subLabel = (SUB_LABELS[ex.sub] || ex.sub).toLowerCase();
      return ex.name.toLowerCase().includes(q) || equipLabel.includes(q) || subLabel.includes(q);
    }
    return true;
  });

  const subs = groupMeta?.subs || [];

  return `
    <div class="modal-backdrop" data-action="close-picker-backdrop" role="dialog" aria-modal="true" aria-label="Choose ${escapeHtml(groupMeta?.label || groupId)} Exercise">
      <div class="modal-panel">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="section-head modal-head-sticky">
          <div>
            <h2 class="section-title">${mode === 'replace' ? 'Pick Exercise for Today' : `Add ${escapeHtml(groupMeta?.label || groupId)} Exercise`}</h2>
            <div class="muted">${DAY_NAMES[dayIndex]} · ${escapeHtml(groupMeta?.label || groupId)} · Duplicates already in today's set are locked</div>
          </div>
          <button class="btn btn-sm" data-action="close-picker">Close ✕</button>
        </div>

        <input
          type="search"
          id="picker-search-input"
          class="picker-search"
          placeholder="Search exercise, muscle, or equipment (e.g. dumbbell, cable, lat pull)..."
          value="${escapeHtml(search)}"
        />

        <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:8px;">
          <span class="muted">${candidates.length} matching exercises</span>
          <button class="btn btn-sm ${showAllGear ? 'btn-sky' : ''}" data-action="toggle-picker-gear">
            ${showAllGear ? 'Showing All 14 Gear (Switch to My Gear)' : 'My Gear Only (Show All 14 Gear)'}
          </button>
        </div>

        ${subs.map((sub) => {
          const items = candidates.filter((e) => e.sub === sub.id);
          if (!items.length) return '';
          return `
            <div class="picker-group-title">${escapeHtml(sub.label)}</div>
            ${items.map((ex) => {
              const isCurrent = ex.id === currentSlotId;
              const isAlreadyInDay = activeIds.has(ex.id) && !isCurrent;
              return `
                <button
                  class="picker-item ${isCurrent ? 'is-current' : ''}"
                  data-action="choose-picker-ex"
                  data-ex="${ex.id}"
                  ${isAlreadyInDay ? 'disabled' : ''}
                >
                  <div>
                    <div style="font-weight:800;font-size:0.92rem;">${escapeHtml(ex.name)}</div>
                    <div class="muted" style="font-size:0.78rem;">${escapeHtml(EQUIP_BY_ID[ex.equipment]?.label || ex.equipment)} · ${escapeHtml(ex.cue)}</div>
                  </div>
                  <span class="badge ${isCurrent ? 'badge-sky' : (isAlreadyInDay ? '' : 'badge-lime')}">
                    ${isCurrent ? 'Current' : (isAlreadyInDay ? 'In Today' : (mode === 'replace' ? 'Select' : '+ Add'))}
                  </span>
                </button>
              `;
            }).join('')}
          `;
        }).join('')}

        ${candidates.length === 0 ? `<p class="muted" style="text-align:center;padding:20px 0;">No exercises match "${escapeHtml(search)}". Try clearing search or toggling "Show All 14 Gear".</p>` : ''}
      </div>
    </div>
  `;
}

function renderHabitsTab(stats) {
  const weekDates = getWeekDates(new Date());
  const todayIso = getIsoDate(new Date());
  const firstDay = new Date(ui.calYear, ui.calMonth, 1);
  const daysInMonth = new Date(ui.calYear, ui.calMonth + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;
  const monthLabel = firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const selectedLog = ui.state.logs[ui.selectedCalIso];

  return `
    <div class="grid-kpi">
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--accent);">${stats.streak}</div>
        <div class="kpi-label">Current Streak (Active Days)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--sky);">${stats.weeklyPct}%</div>
        <div class="kpi-label">Weekly Completion (${stats.completedTrainingDaysThisWeek}/${stats.activeTrainingDays})</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val">${stats.totalWorkouts}</div>
        <div class="kpi-label">Total Workouts Logged</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--success);">${stats.trainedGroupsThisWeek.length} / 6</div>
        <div class="kpi-label">Weekly Groups Trained</div>
      </div>
    </div>

    <div class="grid-2">
      <section class="card">
        <div class="section-head">
          <h2 class="section-title">This Week's Habit Strip</h2>
          <span class="muted">Private to @${escapeHtml(ui.session.username)}</span>
        </div>
        <div class="week-list">
          ${weekDates.map((wd) => {
            const d = ui.state.schedule[wd.dayIndex];
            const hasAny = d.groups.length > 0 || d.cardio;
            const log = ui.state.logs[wd.iso];
            const done = Boolean(log?.completed);
            return `<div class="day-row ${done ? 'is-done' : ''} ${wd.iso === todayIso ? 'is-today' : ''} ${d.missed ? 'is-missed' : ''}">
              <label style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1;">
                <input type="checkbox" class="ex-check" ${done ? 'checked' : ''} ${!hasAny ? 'disabled' : ''} data-action="toggle-day-checkbox" data-day="${wd.dayIndex}" />
                <span class="day-name">${wd.dayName}</span>
                <span class="muted" style="font-variant-numeric:tabular-nums;">${wd.iso.slice(5)}</span>
                <div class="day-groups">
                  ${!hasAny
                    ? `<span class="badge ${d.missed ? 'badge-missed' : ''}">${d.missed ? 'Missed' : 'Rest'}</span>`
                    : `${d.groups.map((g) => `<span class="badge ${done ? 'badge-lime' : ''}">${MUSCLE_GROUPS[g].label}</span>`).join('')}
                       ${d.cardio ? `<span class="badge badge-amber">Cardio</span>` : ''}`
                  }
                </div>
              </label>
            </div>`;
          }).join('')}
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <h2 class="section-title">${escapeHtml(monthLabel)}</h2>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" data-action="cal-prev" aria-label="Previous month">&larr;</button>
            <button class="btn btn-sm" data-action="cal-next" aria-label="Next month">&rarr;</button>
          </div>
        </div>
        <div class="cal-grid">
          ${DAY_NAMES.map((dn) => `<div class="cal-dow">${dn}</div>`).join('')}
          ${Array.from({ length: startOffset }, () => `<div></div>`).join('')}
          ${Array.from({ length: daysInMonth }, (_, i) => {
            const dayNum = i + 1;
            const iso = `${ui.calYear}-${String(ui.calMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const done = Boolean(ui.state.logs[iso]?.completed);
            return `<button class="cal-cell ${done ? 'is-done' : ''} ${iso === todayIso ? 'is-today' : ''} ${iso === ui.selectedCalIso ? 'is-selected' : ''}" data-action="select-cal-date" data-iso="${iso}">
              <span>${dayNum}</span>
              ${done ? '<span class="cal-dot"></span>' : ''}
            </button>`;
          }).join('')}
        </div>

        <div style="margin-top:14px;padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);">
          <div style="font-weight:800;font-size:0.9rem;">${ui.selectedCalIso}</div>
          ${selectedLog && (selectedLog.completed || (selectedLog.completedGroups?.length || 0) > 0)
            ? `<div class="muted" style="margin-top:4px;">Status: ${selectedLog.completed ? 'Completed ✓' : 'Partial'} · Groups: ${(selectedLog.completedGroups || []).map((g) => ALL_WORKOUT_GROUPS[g]?.label || g).join(', ') || 'Cardio / Logged'}</div>`
            : `<div class="muted" style="margin-top:4px;">No completed workout logged for this date.</div>`
          }
        </div>
      </section>
    </div>
  `;
}

function renderFormModal() {
  if (!ui.modalExercise) return '';
  const { dayIndex, slotIndex, exercise: ex } = ui.modalExercise;
  const ytQuery = encodeURIComponent(`${ex.name} proper form tutorial`);
  const mwQuery = encodeURIComponent(ex.name);
  const exrxQuery = encodeURIComponent(`site:exrx.net ${ex.name}`);

  return `
    <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true" aria-label="Form and Reference Guide for ${escapeHtml(ex.name)}">
      <div class="modal-panel">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="section-head modal-head-sticky">
          <div>
            <h2 class="section-title">${escapeHtml(ex.name)}</h2>
            <div class="ex-meta" style="margin-top:6px;">
              <span class="badge badge-lime">${escapeHtml(ALL_WORKOUT_GROUPS[ex.group]?.label || ex.group)} · ${escapeHtml(SUB_LABELS[ex.sub] || ex.sub)}</span>
              <span class="badge">${escapeHtml(EQUIP_BY_ID[ex.equipment]?.label || ex.equipment)}</span>
              ${ex.postureSafe ? `<span class="badge badge-safe">Posture-Safe</span>` : ''}
            </div>
          </div>
          <button class="btn btn-sm" data-action="close-modal" aria-label="Close modal">Close ✕</button>
        </div>

        <div class="modal-visuals">
          <div>${renderDiagramSvg(ex.diagram)}</div>
          <div>
            ${renderAnatomyMap({
              mode: 'exercise',
              primarySubs: new Set(ex.primary || [ex.sub]),
              secondarySubs: new Set(ex.secondary || []),
              interactive: false,
            })}
            <div class="map-legend">
              <span><i class="legend-dot" style="background:#a3e635"></i>Primary</span>
              <span><i class="legend-dot" style="background:#38bdf8"></i>Secondary</span>
            </div>
          </div>
        </div>

        <div class="guide-grid">
          <div class="guide-item"><h4>Setup</h4><p>${escapeHtml(ex.setup)}</p></div>
          <div class="guide-item"><h4>Execution</h4><p>${escapeHtml(ex.execution)}</p></div>
          <div class="guide-item"><h4>Breathing</h4><p>${escapeHtml(ex.breathing)}</p></div>
          <div class="guide-item"><h4>Common Mistakes</h4><p>${escapeHtml(ex.mistakes)}</p></div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-action="swap-ex" data-day="${dayIndex}" data-slot="${slotIndex}">
              &#8635; Swap (Zero Repeat)
            </button>
            <button class="btn" data-action="open-replace-picker" data-day="${dayIndex}" data-slot="${slotIndex}" data-group="${ex.group}">
              &#9776; Pick Specific Exercise
            </button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-sm" href="https://www.youtube.com/results?search_query=${ytQuery}" target="_blank" rel="noopener noreferrer">YouTube Form &nearr;</a>
            <a class="btn btn-sm" href="https://musclewiki.com/exercises?search=${mwQuery}" target="_blank" rel="noopener noreferrer">MuscleWiki &nearr;</a>
            <a class="btn btn-sm" href="https://www.google.com/search?q=${exrxQuery}" target="_blank" rel="noopener noreferrer">ExRx.net &nearr;</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSettingsModal() {
  if (!ui.showSettings) return '';
  const equipSet = new Set(ui.state.equipment);
  const legalContent = {
    privacy: `SplitGrid separates personal profile data (body weight, height, posture notes, exercise kg loads) from aggregate workout continuation summaries. In Cloud Mode, Postgres Row Level Security locks personal data strictly to your own login — even admins can only view non-personal workout completion and habit streaks.`,
    terms: `SplitGrid is provided as a self-directed workout planning and habit-tracking tool. You are responsible for ensuring safe equipment setup, appropriate load selection, and proper technique. External reference links (YouTube, MuscleWiki, ExRx.net) lead to third-party sites governed by their own terms.`,
    disclaimer: `Fitness & Health Disclaimer: SplitGrid provides general strength-training organization and form cues for informational purposes only and is not a substitute for medical advice, physical therapy, or individualized clinical guidance. Consult a qualified physician or physiotherapist before starting or modifying an exercise program, especially if managing scoliosis, spinal conditions, or prior injuries. Stop immediately if you experience sharp pain, dizziness, or numbness.`,
  };

  return `
    <div class="modal-backdrop" data-action="close-settings-backdrop" role="dialog" aria-modal="true" aria-label="Equipment and Compliance Settings">
      <div class="modal-panel">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="section-head modal-head-sticky">
          <h2 class="section-title">Equipment &amp; Settings (@${escapeHtml(ui.session.username)})</h2>
          <button class="btn btn-sm" data-action="close-settings">Done ✕</button>
        </div>

        <p class="muted" style="margin-top:0;">Changes apply only to your private profile and preserve your habit streaks and weight history.</p>

        <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-sky" data-action="equip-all">Select All 14 Gym Equipment</button>
          <button class="btn btn-sm" data-action="equip-bw">Bodyweight Only</button>
          <button class="btn btn-sm ${ui.state.postureSafeMode ? 'btn-primary' : ''}" data-action="toggle-posture">
            Posture-Safe Mode: ${ui.state.postureSafeMode ? 'ON' : 'OFF'}
          </button>
        </div>

        <div class="grid-equip">
          ${EQUIPMENT.map((eq) => {
            const on = equipSet.has(eq.id);
            return `<button class="equip-card ${on ? 'is-selected' : ''}" data-action="toggle-equip" data-id="${eq.id}" ${eq.locked ? 'aria-disabled="true"' : ''}>
              <div><span class="equip-name">${escapeHtml(eq.label)}</span></div>
              <span class="badge ${on ? 'badge-lime' : ''}">${eq.locked ? 'Base' : (on ? 'On' : 'Off')}</span>
            </button>`;
          }).join('')}
        </div>

        <div style="margin-top:16px;">
          <div style="font-weight:800;margin-bottom:8px;">Fitness Level</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${Object.entries(LEVEL_CONFIG).map(([k, v]) => `
              <button class="btn btn-sm ${ui.state.level === k ? 'btn-primary' : ''}" data-action="set-level" data-id="${k}">${v.label}</button>
            `).join('')}
          </div>
        </div>

        <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);">
          <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
            <button class="btn btn-sm ${ui.legalTab === 'privacy' ? 'btn-sky' : ''}" data-action="set-legal" data-id="privacy">Privacy Policy</button>
            <button class="btn btn-sm ${ui.legalTab === 'terms' ? 'btn-sky' : ''}" data-action="set-legal" data-id="terms">Terms of Use</button>
            <button class="btn btn-sm ${ui.legalTab === 'disclaimer' ? 'btn-sky' : ''}" data-action="set-legal" data-id="disclaimer">Health Disclaimer</button>
          </div>
          <p class="muted" style="margin:0;line-height:1.55;">${escapeHtml(legalContent[ui.legalTab])}</p>
        </div>

        <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="muted">Reset only my workout logs &amp; split (to erase account, open My Profile)</span>
          ${ui.confirmResetPlan
            ? `<div style="display:flex;gap:6px;">
                <button class="btn btn-sm btn-danger" data-action="confirm-reset-my-data">Confirm Reset My Logs</button>
                <button class="btn btn-sm" data-action="cancel-reset-my-data">Cancel</button>
              </div>`
            : `<button class="btn btn-sm btn-danger" data-action="ask-reset-my-data">Reset My Logs</button>`
          }
        </div>
      </div>
    </div>
  `;
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  // STRICT AUTH GUARD: Never render any user details, plans, logs, or admin data unless authenticated
  if (!ui.session || !ui.state) {
    root.innerHTML = renderAuthGate() + (ui.toastMsg ? `<div class="toast" role="status">${escapeHtml(ui.toastMsg)}</div>` : '');
    return;
  }

  if (!ui.state.onboarded) {
    root.innerHTML = renderOnboarding() + (ui.toastMsg ? `<div class="toast" role="status">${escapeHtml(ui.toastMsg)}</div>` : '');
    return;
  }

  const stats = computeWorkoutStats(ui.state.logs, ui.state.schedule, new Date());
  let body = '';
  if (ui.activeTab === 'plan') body = renderPlanTab(stats);
  else if (ui.activeTab === 'habits') body = renderHabitsTab(stats);
  else if (ui.activeTab === 'profile') body = renderProfileTab(stats);
  else if (ui.activeTab === 'admin' && ui.session.isAdmin) body = renderAdminTab();
  else body = renderWorkoutTab(stats);

  root.innerHTML = `
    ${renderTopbar()}
    <main>${body}</main>
    ${renderFormModal()}
    ${renderPickerModal()}
    ${renderSettingsModal()}
    ${ui.toastMsg ? `<div class="toast" role="status">${escapeHtml(ui.toastMsg)}</div>` : ''}
  `;

  if (typeof window !== 'undefined' && window.innerWidth <= 768) {
    const activePill = root.querySelector('.day-strip .day-pill.is-active');
    if (activePill && typeof activePill.scrollIntoView === 'function') {
      activePill.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
    }
  }
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Form submission handler
document.addEventListener('submit', async (e) => {
  const form = e.target;
  if (!form || !form.id) return;

  if (form.id === 'auth-login-form') {
    e.preventDefault();
    const fd = new FormData(form);
    const username = String(fd.get('username') || '');
    const password = String(fd.get('password') || '');
    ui.authBusy = true;
    ui.authError = '';
    ui.authInfo = '';
    render();
    try {
      if (ui.cloudMode) {
        const res = await cloudSignIn({ username, password });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        const remoteState = await cloudLoadMemberState(res.session);
        const stateToUse = remoteState || createDefaultState();
        activateSession(res.session, stateToUse);
        if (!remoteState) persist();
        if (res.session.isAdmin) loadAdminReport(true);
        showToast(`Welcome back, ${ui.state.profile.displayName}!`);
      } else {
        const res = await loginUser({ username, password });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        activateSession({ ...res.session, mode: 'local', isAdmin: false }, res.state);
        showToast(`Welcome back, ${ui.state.profile.displayName}!`);
      }
    } catch (err) {
      ui.authBusy = false;
      ui.authError = err && err.message ? err.message : 'Unable to sign in.';
      render();
    }
    return;
  }

  if (form.id === 'auth-register-form') {
    e.preventDefault();
    const fd = new FormData(form);
    const displayName = String(fd.get('displayName') || '').trim();
    const username = String(fd.get('username') || '');
    const password = String(fd.get('password') || '');
    const confirmPassword = String(fd.get('confirmPassword') || '');
    const claimLegacy = fd.get('claimLegacy') === 'on';

    if (password !== confirmPassword) {
      ui.authError = 'Passwords do not match.';
      render();
      return;
    }

    ui.authBusy = true;
    ui.authError = '';
    ui.authInfo = '';
    render();
    try {
      if (ui.cloudMode) {
        const res = await cloudSignUp({ username, password, displayName });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        const baseState = createDefaultState();
        baseState.profile.displayName = displayName || res.session.username;
        baseState.profile.createdAt = new Date().toISOString();
        activateSession(res.session, baseState);
        persist();
        showToast(`Cloud profile created for ${ui.state.profile.displayName}!`);
      } else {
        let baseState = createDefaultState();
        if (claimLegacy && hasLegacyUnencryptedData()) {
          const legacy = claimLegacyUnencryptedData();
          if (legacy) baseState = migrateAndSanitizeState(legacy);
        }
        const res = await registerUser({ username, password, displayName, initialState: baseState });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        activateSession({ ...res.session, mode: 'local', isAdmin: false }, res.state);
        showToast(`Private profile created for ${ui.state.profile.displayName}!`);
      }
    } catch (err) {
      ui.authBusy = false;
      ui.authError = err && err.message ? err.message : 'Unable to create profile.';
      render();
    }
    return;
  }

  if (form.id === 'profile-details-form' && ui.session && ui.state) {
    e.preventDefault();
    const fd = new FormData(form);
    ui.state.profile.displayName = String(fd.get('displayName') || '').trim() || ui.session.username;
    ui.state.profile.reportAlias = String(fd.get('reportAlias') || '').trim();
    ui.state.profile.weightKg = Number(fd.get('weightKg')) || '';
    ui.state.profile.heightCm = Number(fd.get('heightCm')) || '';
    ui.state.profile.goal = String(fd.get('goal') || 'general_recovery');
    ui.state.profile.autoLockMinutes = Number(fd.get('autoLockMinutes') || 0);
    ui.state.profile.notes = String(fd.get('notes') || '').trim();
    persist();
    resetInactivityTimer();
    showToast('Private profile saved.');
    return;
  }

  if (form.id === 'change-password-form' && ui.session && ui.state) {
    e.preventDefault();
    const fd = new FormData(form);
    const currentPassword = String(fd.get('currentPassword') || '');
    const newPassword = String(fd.get('newPassword') || '');
    const confirmNewPassword = String(fd.get('confirmNewPassword') || '');
    if (newPassword !== confirmNewPassword) {
      showToast('New passwords do not match.');
      return;
    }
    try {
      if (ui.session.mode === 'netlify' || ui.session.mode === 'supabase') {
        const res = await cloudUpdatePassword(ui.session, { currentPassword, newPassword });
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        ui.session = res.session;
        saveCloudSession(ui.session);
        showToast('Cloud password updated.');
      } else {
        const res = await changeUserPassword({
          username: ui.session.username,
          currentPassword,
          newPassword,
          currentState: ui.state,
        });
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        ui.session = { ...res.session, mode: 'local', isAdmin: false };
        await persistTabSession(ui.session);
        showToast('Password updated and vault re-encrypted.');
      }
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not update password.');
    }
    return;
  }

  if (form.id === 'delete-account-form' && ui.session) {
    e.preventDefault();
    const fd = new FormData(form);
    try {
      if (ui.session.mode === 'netlify') {
        const deletePassword = String(fd.get('deletePassword') || '');
        await cloudDeleteMemberData(ui.session, { password: deletePassword });
        await logoutUserSession('Your Netlify profile and workout logs have been permanently deleted.');
      } else if (ui.session.mode === 'supabase') {
        const confirmTxt = String(fd.get('deleteConfirmText') || '').trim();
        if (confirmTxt !== 'DELETE') {
          showToast('Type DELETE in all caps to confirm.');
          return;
        }
        await cloudDeleteMemberData(ui.session);
        await logoutUserSession('Your cloud profile and workout logs have been erased.');
      } else {
        const deletePassword = String(fd.get('deletePassword') || '');
        const res = await deleteUserAccount({ username: ui.session.username, password: deletePassword });
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        await logoutUserSession('Your account and encrypted vault have been permanently deleted.');
      }
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not delete account.');
    }
  }
});

// Unified Click Delegation
document.addEventListener('click', async (e) => {
  if (ui.session) resetInactivityTimer();

  const region = e.target.closest('.anatomy-interactive .muscle-region');
  if (region && ui.session && ui.state) {
    ui.selectedMapGroup = region.getAttribute('data-group');
    render();
    return;
  }

  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');

  if (action === 'set-auth-mode') {
    ui.authMode = btn.getAttribute('data-mode') === 'register' ? 'register' : 'login';
    ui.authError = '';
    ui.authInfo = '';
    render();
    return;
  }

  if (action === 'logout') {
    await logoutUserSession();
    return;
  }

  if (!ui.session || !ui.state) return;

  if (action === 'close-modal-backdrop' && e.target !== btn) return;
  if (action === 'close-picker-backdrop' && e.target !== btn) return;
  if (action === 'close-settings-backdrop' && e.target !== btn) return;

  switch (action) {
    case 'toggle-theme':
      ui.state.theme = ui.state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', ui.state.theme);
      persist();
      render();
      break;
    case 'install-pwa':
      if (ui.deferredInstallPrompt) {
        ui.deferredInstallPrompt.prompt();
        await ui.deferredInstallPrompt.userChoice;
        ui.deferredInstallPrompt = null;
        render();
      }
      break;
    case 'toggle-equip': {
      const id = btn.getAttribute('data-id');
      if (id === 'bodyweight') return;
      const set = new Set(ui.state.equipment);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      ui.state.equipment = Array.from(set);
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      render();
      break;
    }
    case 'equip-all':
      ui.state.equipment = EQUIPMENT.map((x) => x.id);
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      showToast('All 14 gym equipment types enabled.');
      break;
    case 'equip-bw':
      ui.state.equipment = ['bodyweight'];
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      showToast('Switched to Bodyweight Only.');
      break;
    case 'select-preset': {
      const id = btn.getAttribute('data-id');
      if (SPLIT_PRESETS[id]) {
        ui.state.splitPresetId = id;
        ui.state.schedule = normalizeSchedule(SPLIT_PRESETS[id].schedule);
        persist();
        render();
      }
      break;
    }
    case 'apply-preset': {
      const id = btn.getAttribute('data-id');
      if (SPLIT_PRESETS[id]) {
        ui.state.splitPresetId = id;
        ui.state.schedule = normalizeSchedule(SPLIT_PRESETS[id].schedule);
        rebuildAllDayPlans();
        persist();
        showToast(`Applied ${SPLIT_PRESETS[id].label}`);
      }
      break;
    }
    case 'set-level':
      ui.state.level = btn.getAttribute('data-id');
      persist();
      render();
      break;
    case 'toggle-posture':
      ui.state.postureSafeMode = !ui.state.postureSafeMode;
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      render();
      break;
    case 'finish-onboarding':
      ui.state.onboarded = true;
      rebuildAllDayPlans();
      persist();
      ui.activeTab = 'workout';
      showToast('Private SplitGrid plan ready!');
      break;
    case 'set-tab': {
      const tab = btn.getAttribute('data-tab');
      if (tab === 'admin' && !ui.session.isAdmin) break;
      ui.activeTab = tab;
      render();
      if (tab === 'admin') loadAdminReport(false);
      break;
    }
    case 'refresh-admin-report':
      loadAdminReport(false);
      break;
    case 'set-admin-filter':
      ui.adminFilter = btn.getAttribute('data-id') || 'all';
      render();
      break;
    case 'export-admin-csv':
      if (ui.session.isAdmin) {
        downloadFile(`splitgrid-member-progress-${getIsoDate()}.csv`, exportAdminReportCsv(ui.adminReportRows, new Date()), 'text/csv');
        showToast('Non-personal member progress CSV downloaded.');
      }
      break;
    case 'open-day':
      ui.selectedDayIndex = Number(btn.getAttribute('data-day'));
      ui.activeTab = 'workout';
      render();
      break;
    case 'select-map-group':
      ui.selectedMapGroup = btn.getAttribute('data-group');
      render();
      break;
    case 'toggle-customizer':
      ui.showCustomizer = !ui.showCustomizer;
      render();
      break;
    case 'toggle-today-selector':
      ui.showTodaySelector = !ui.showTodaySelector;
      render();
      break;
    case 'toggle-day-focus': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const groupId = btn.getAttribute('data-group');
      const res = toggleGroupForDay(ui.state.schedule, dayIdx, groupId);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        const label = ALL_WORKOUT_GROUPS[groupId]?.label || groupId;
        showToast(
          res.action === 'added'
            ? `${DAY_NAMES[dayIdx]} updated: ${formatDayTitle(ui.state.schedule[dayIdx])}`
            : `Removed ${label} from ${DAY_NAMES[dayIdx]}`
        );
      }
      break;
    }
    case 'skip-double-next': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const res = skipDayAndDoubleNext(ui.state.schedule, dayIdx);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        if (res.targetDayIndex !== null && res.targetDayIndex !== undefined) {
          ui.selectedDayIndex = res.targetDayIndex;
          showToast(`Marked ${DAY_NAMES[dayIdx]} missed → ${DAY_NAMES[res.targetDayIndex]} is now ${formatDayTitle(ui.state.schedule[res.targetDayIndex])}!`);
        } else {
          showToast(`Marked ${DAY_NAMES[dayIdx]} as Missed / Rest.`);
        }
      }
      break;
    }
    case 'mark-day-rest': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const res = markDayAsRest(ui.state.schedule, dayIdx, false);
      if (res.ok) {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        showToast(`${DAY_NAMES[dayIdx]} set to Rest Day.${res.clearedGroups.length ? ' Tap another day to pick up ' + res.clearedGroups.map((g) => MUSCLE_GROUPS[g].label).join(' & ') + '.' : ''}`);
      }
      break;
    }
    case 'split-day': {
      const idx = Number(btn.getAttribute('data-day'));
      const res = splitPairedDay(ui.state.schedule, idx);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        showToast(`Split ${MUSCLE_GROUPS[res.movedGroup].label} to ${DAY_NAMES[res.toDay]}.`);
      }
      break;
    }
    case 'swap-days': {
      const a = Number(btn.getAttribute('data-day-a'));
      const b = Number(btn.getAttribute('data-day-b'));
      ui.state.schedule = swapDays(ui.state.schedule, a, b);
      ui.state.splitPresetId = 'custom';
      rebuildAllDayPlans();
      persist();
      render();
      break;
    }
    case 'toggle-daily-count':
      ui.state.dailyExerciseCount = ui.state.dailyExerciseCount === 6 ? 5 : 6;
      rebuildAllDayPlans();
      persist();
      showToast(`Daily single-group set updated to ${ui.state.dailyExerciseCount} diversified exercises.`);
      break;
    case 'toggle-balanced':
      ui.state.balancedLength = !ui.state.balancedLength;
      rebuildAllDayPlans();
      persist();
      render();
      break;
    case 'swap-ex': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      performSwap(dayIdx, slotIdx);
      break;
    }
    case 'open-replace-picker': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      const groupId = btn.getAttribute('data-group');
      ui.modalExercise = null;
      ui.pickerModal = { mode: 'replace', dayIndex: dayIdx, slotIndex: slotIdx, groupId, search: '', showAllGear: false };
      render();
      break;
    }
    case 'open-add-picker': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const groupId = btn.getAttribute('data-group');
      ui.pickerModal = { mode: 'add', dayIndex: dayIdx, slotIndex: -1, groupId, search: '', showAllGear: false };
      render();
      break;
    }
    case 'toggle-picker-gear':
      if (ui.pickerModal) {
        ui.pickerModal.showAllGear = !ui.pickerModal.showAllGear;
        render();
      }
      break;
    case 'choose-picker-ex': {
      if (!ui.pickerModal) break;
      const exId = btn.getAttribute('data-ex');
      const { mode, dayIndex, slotIndex } = ui.pickerModal;
      const current = ensureDayPlan(dayIndex);
      if (mode === 'replace') {
        const oldEx = current[slotIndex];
        const res = pickExerciseForSlot(current, slotIndex, exId);
        if (!res.ok) {
          showToast(res.reason);
        } else {
          ui.state.dayPlans[dayIndex] = res.exercises.map((e) => e.id);
          ui.state.customDayCounts[dayIndex] = true;
          const iso = getIsoForDayIndex(dayIndex);
          const log = ui.state.logs[iso];
          if (log && Array.isArray(log.checkedIds) && oldEx && oldEx.id !== exId) {
            log.checkedIds = log.checkedIds.filter((id) => id !== oldEx.id);
            syncDayCompletionFromChecks(dayIndex, iso);
          }
          persist();
          ui.pickerModal = null;
          showToast(`Selected ${res.chosen.name} for ${DAY_NAMES[dayIndex]}!`);
        }
      } else {
        const res = addExerciseToDay(current, exId);
        if (!res.ok) {
          showToast(res.reason);
        } else {
          ui.state.dayPlans[dayIndex] = res.exercises.map((e) => e.id);
          ui.state.customDayCounts[dayIndex] = true;
          const iso = getIsoForDayIndex(dayIndex);
          syncDayCompletionFromChecks(dayIndex, iso);
          persist();
          ui.pickerModal = null;
          showToast(`Added ${res.chosen.name} to ${DAY_NAMES[dayIndex]}!`);
        }
      }
      break;
    }
    case 'remove-ex': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      const current = ensureDayPlan(dayIdx);
      const res = removeExerciseFromDay(current, slotIdx);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.dayPlans[dayIdx] = res.exercises.map((e) => e.id);
        ui.state.customDayCounts[dayIdx] = true;
        const iso = getIsoForDayIndex(dayIdx);
        const log = ui.state.logs[iso];
        if (log && Array.isArray(log.checkedIds)) {
          log.checkedIds = log.checkedIds.filter((id) => id !== res.removed.id);
          syncDayCompletionFromChecks(dayIdx, iso);
        }
        persist();
        showToast(`Removed ${res.removed.name} from ${DAY_NAMES[dayIdx]}.`);
      }
      break;
    }
    case 'close-picker':
    case 'close-picker-backdrop':
      ui.pickerModal = null;
      render();
      break;
    case 'open-modal': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      const list = ensureDayPlan(dayIdx);
      if (list[slotIdx]) {
        ui.modalExercise = { dayIndex: dayIdx, slotIndex: slotIdx, exercise: list[slotIdx] };
        render();
      }
      break;
    }
    case 'close-modal':
    case 'close-modal-backdrop':
      ui.modalExercise = null;
      render();
      break;
    case 'open-settings':
      ui.showSettings = true;
      ui.confirmResetPlan = false;
      render();
      break;
    case 'close-settings':
    case 'close-settings-backdrop':
      ui.showSettings = false;
      ui.confirmResetPlan = false;
      render();
      break;
    case 'set-legal':
      ui.legalTab = btn.getAttribute('data-id');
      render();
      break;
    case 'set-timer':
      setRestTimer(Number(btn.getAttribute('data-sec')), false);
      break;
    case 'toggle-timer':
      toggleRestTimer();
      break;
    case 'reset-timer':
      setRestTimer(ui.restTimer.totalSec, false);
      break;
    case 'toggle-day-complete': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const day = ui.state.schedule[dayIdx];
      const sections = getDayActiveSections(day);
      if (!day || !sections.length) return;
      const iso = getIsoForDayIndex(dayIdx);
      const log = getOrCreateLog(iso);
      const exercises = ensureDayPlan(dayIdx);
      if (log.completed) {
        log.completed = false;
        log.checkedIds = [];
        log.completedGroups = [];
      } else {
        log.completed = true;
        log.checkedIds = exercises.map((x) => x.id);
        log.completedGroups = [...day.groups];
      }
      persist();
      render();
      break;
    }
    case 'cal-prev':
      ui.calMonth--;
      if (ui.calMonth < 0) { ui.calMonth = 11; ui.calYear--; }
      render();
      break;
    case 'cal-next':
      ui.calMonth++;
      if (ui.calMonth > 11) { ui.calMonth = 0; ui.calYear++; }
      render();
      break;
    case 'select-cal-date':
      ui.selectedCalIso = btn.getAttribute('data-iso');
      render();
      break;
    case 'export-json':
      downloadFile(`splitgrid-my-backup-${getIsoDate()}.json`, exportStateAsJson(ui.state), 'application/json');
      showToast('Your private backup JSON downloaded.');
      break;
    case 'export-csv':
      downloadFile(`splitgrid-my-logs-${getIsoDate()}.csv`, exportLogsAsCsv(ui.state), 'text/csv');
      showToast('Your workout log CSV downloaded.');
      break;
    case 'ask-reset-my-data':
      ui.confirmResetPlan = true;
      render();
      break;
    case 'cancel-reset-my-data':
      ui.confirmResetPlan = false;
      render();
      break;
    case 'confirm-reset-my-data': {
      const keptProfile = { ...ui.state.profile };
      const fresh = createDefaultState();
      fresh.profile = keptProfile;
      fresh.onboarded = true;
      ui.state = fresh;
      rebuildAllDayPlans();
      persist();
      ui.showSettings = false;
      ui.confirmResetPlan = false;
      showToast('Your workout logs & split were reset.');
      break;
    }
  }
});

// Live search inside Exercise Picker & Admin Report
document.addEventListener('input', (e) => {
  if (ui.session) resetInactivityTimer();
  if (e.target && e.target.id === 'picker-search-input' && ui.pickerModal) {
    const pos = e.target.selectionStart;
    ui.pickerModal.search = e.target.value;
    render();
    const nextInput = document.getElementById('picker-search-input');
    if (nextInput) {
      nextInput.focus();
      if (typeof pos === 'number') nextInput.setSelectionRange(pos, pos);
    }
    return;
  }
  if (e.target && e.target.id === 'admin-search-input' && ui.session?.isAdmin) {
    const pos = e.target.selectionStart;
    ui.adminSearch = e.target.value;
    render();
    const nextInput = document.getElementById('admin-search-input');
    if (nextInput) {
      nextInput.focus();
      if (typeof pos === 'number') nextInput.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener('change', (e) => {
  if (!ui.session || !ui.state) return;
  resetInactivityTimer();
  const el = e.target;

  if (el.id === 'import-json-input' && el.files && el.files[0]) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        ui.state = parseImportedBackup(String(reader.result), ui.session);
        persist();
        document.documentElement.setAttribute('data-theme', ui.state.theme);
        showToast('Backup imported into your private profile!');
      } catch {
        showToast('Invalid backup file. Please choose a valid SplitGrid JSON export.');
      }
    };
    reader.readAsText(el.files[0]);
    return;
  }

  const action = el.getAttribute('data-action');
  if (!action) return;

  if (action === 'set-admin-sort') {
    ui.adminSort = el.value || 'streak';
    render();
    return;
  }

  if (action === 'move-group') {
    const groupId = el.getAttribute('data-group');
    const targetDay = Number(el.value);
    if (targetDay < 0) return;
    const res = moveGroupToDay(ui.state.schedule, groupId, targetDay);
    if (!res.ok) {
      showToast(res.reason);
      render();
    } else {
      ui.state.schedule = res.schedule;
      ui.state.splitPresetId = 'custom';
      rebuildAllDayPlans();
      persist();
      showToast(`Moved ${MUSCLE_GROUPS[groupId].label} to ${DAY_NAMES[targetDay]}.`);
    }
    return;
  }

  if (action === 'toggle-day-checkbox') {
    const dayIdx = Number(el.getAttribute('data-day'));
    const day = ui.state.schedule[dayIdx];
    const sections = getDayActiveSections(day);
    if (!day || !sections.length) return;
    const iso = getIsoForDayIndex(dayIdx);
    const log = getOrCreateLog(iso);
    const exercises = ensureDayPlan(dayIdx);
    if (el.checked) {
      log.completed = true;
      log.checkedIds = exercises.map((x) => x.id);
      log.completedGroups = [...day.groups];
    } else {
      log.completed = false;
      log.checkedIds = [];
      log.completedGroups = [];
    }
    persist();
    render();
    return;
  }

  if (action === 'toggle-ex') {
    const dayIdx = Number(el.getAttribute('data-day'));
    const exId = el.getAttribute('data-ex');
    const iso = getIsoForDayIndex(dayIdx);
    const log = getOrCreateLog(iso);
    const set = new Set(log.checkedIds || []);
    if (el.checked) set.add(exId);
    else set.delete(exId);
    log.checkedIds = Array.from(set);
    syncDayCompletionFromChecks(dayIdx, iso);
    render();
    return;
  }

  if (action === 'toggle-finisher') {
    const dayIdx = Number(el.getAttribute('data-day'));
    const finId = el.getAttribute('data-fin');
    const iso = getIsoForDayIndex(dayIdx);
    const log = getOrCreateLog(iso);
    const set = new Set(log.completedFinishers || []);
    if (el.checked) set.add(finId);
    else set.delete(finId);
    log.completedFinishers = Array.from(set);
    persist();
    render();
    return;
  }

  if (action === 'log-weight') {
    const exId = el.getAttribute('data-ex');
    const prev = ui.state.weightHistory[exId] || {};
    ui.state.weightHistory[exId] = { ...prev, weightKg: Number(el.value) || 0, updatedAt: getIsoDate() };
    persist();
    return;
  }

  if (action === 'log-reps') {
    const exId = el.getAttribute('data-ex');
    const prev = ui.state.weightHistory[exId] || {};
    ui.state.weightHistory[exId] = { ...prev, reps: el.value.trim(), updatedAt: getIsoDate() };
    persist();
  }
});

document.addEventListener('keydown', (e) => {
  if (ui.session) resetInactivityTimer();
  if (e.key === 'Escape') {
    if (ui.modalExercise || ui.pickerModal || ui.showSettings) {
      ui.modalExercise = null;
      ui.pickerModal = null;
      ui.showSettings = false;
      render();
    }
    return;
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('muscle-region') && ui.session) {
    e.preventDefault();
    ui.selectedMapGroup = e.target.getAttribute('data-group');
    render();
  }
});

async function bootApp() {
  try {
    await detectCloudBackend();
    ui.cloudMode = isCloudEnabled();
    ui.authMode = ui.cloudMode ? 'login' : (getRegisteredUserCount() > 0 ? 'login' : 'register');
    if (ui.cloudMode) {
      const restored = await restoreCloudTabSession();
      if (restored && restored.session) {
        activateSession(restored.session, restored.state || createDefaultState());
        if (restored.session.isAdmin && ui.activeTab === 'admin') {
          loadAdminReport(true);
        }
      }
    } else {
      const restored = await restoreTabSession();
      if (restored && restored.session && restored.state) {
        activateSession({ ...restored.session, mode: 'local', isAdmin: false }, restored.state);
      }
    }
    ui.authReady = true;
    render();
    window.__SPLITGRID_BOOTED__ = true;
  } catch (err) {
    ui.session = null;
    ui.state = null;
    ui.authError = err && err.message ? err.message : '';
    render();
    window.__SPLITGRID_BOOTED__ = true;
  }
}

window.addEventListener('error', (ev) => {
  const root = document.getElementById('app');
  if (root && !window.__SPLITGRID_BOOTED__) {
    root.innerHTML = `<div class="card" style="max-width:600px;margin:40px auto;"><h2 class="section-title">Failed to load SplitGrid</h2><p class="muted">${escapeHtml(ev.message || 'Unexpected script error')}</p></div>`;
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootApp);
} else {
  bootApp();
}
