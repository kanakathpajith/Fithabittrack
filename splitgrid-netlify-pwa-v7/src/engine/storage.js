// SplitGrid Per-User State Schema (v4), Profile Defaults & Backup Export/Import
import { SPLIT_PRESETS, validateSchedule, normalizeSchedule } from './scheduler.js';
import { EQUIPMENT } from '../data/exercises.js';

export const SCHEMA_VERSION = 5;

export const GOAL_CONFIG = {
  general_recovery: { label: 'General Fitness & Active Recovery', minFactor: 1.2, optMin: 1.4, optMax: 1.6 },
  muscle_gain: { label: 'Muscle Gain / Hypertrophy', minFactor: 1.6, optMin: 1.8, optMax: 2.0 },
  lean_cut: { label: 'Fat Loss / Lean Recomp', minFactor: 1.6, optMin: 1.8, optMax: 2.2 },
  strength_mobility: { label: 'Strength & Spine Mobility', minFactor: 1.4, optMin: 1.5, optMax: 1.8 },
};

export function createDefaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    onboarded: false,
    theme: 'dark',
    profile: {
      userId: '',
      username: '',
      displayName: '',
      reportAlias: '',
      weightKg: 70,
      heightCm: 170,
      goal: 'general_recovery',
      notes: '',
      autoLockMinutes: 30,
      createdAt: '',
    },
    equipment: EQUIPMENT.map((e) => e.id),
    level: 'intermediate',
    postureSafeMode: true,
    dailyExerciseCount: 6,
    balancedLength: true,
    splitPresetId: 'classic_flex',
    schedule: normalizeSchedule(SPLIT_PRESETS.classic_flex.schedule),
    dayPlans: {},
    customDayCounts: {},
    swapHistory: {},
    logs: {},
    weightHistory: {},
  };
}

export function computeProteinTargets(weightKg, goalKey = 'general_recovery') {
  const wt = Number(weightKg);
  if (!Number.isFinite(wt) || wt <= 20 || wt > 250) return null;
  const cfg = GOAL_CONFIG[goalKey] || GOAL_CONFIG.general_recovery;
  return {
    minG: Math.round(wt * cfg.minFactor),
    optLowG: Math.round(wt * cfg.optMin),
    optHighG: Math.round(wt * cfg.optMax),
    goalLabel: cfg.label,
  };
}

export function migrateAndSanitizeState(parsed) {
  const def = createDefaultState();
  const merged = {
    ...def,
    ...(parsed || {}),
    schemaVersion: SCHEMA_VERSION,
    profile: {
      ...def.profile,
      ...((parsed && parsed.profile) || {}),
    },
  };

  const validEquipIds = new Set(EQUIPMENT.map((e) => e.id));
  const cleanEquip = new Set(['bodyweight']);
  if (Array.isArray(merged.equipment)) {
    for (const id of merged.equipment) {
      if (validEquipIds.has(id)) cleanEquip.add(id);
    }
  }
  merged.equipment = Array.from(cleanEquip);

  const check = validateSchedule(merged.schedule, { allowUnassigned: true });
  if (!check.valid) {
    merged.schedule = normalizeSchedule(SPLIT_PRESETS.classic_flex.schedule);
  } else {
    merged.schedule = normalizeSchedule(merged.schedule);
  }

  merged.logs = merged.logs && typeof merged.logs === 'object' ? merged.logs : {};
  merged.weightHistory = merged.weightHistory && typeof merged.weightHistory === 'object' ? merged.weightHistory : {};
  merged.dayPlans = merged.dayPlans && typeof merged.dayPlans === 'object' ? merged.dayPlans : {};
  merged.customDayCounts = merged.customDayCounts && typeof merged.customDayCounts === 'object' ? merged.customDayCounts : {};
  merged.swapHistory = merged.swapHistory && typeof merged.swapHistory === 'object' ? merged.swapHistory : {};
  return merged;
}

export function exportStateAsJson(state) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'SplitGrid PWA',
      schemaVersion: SCHEMA_VERSION,
      owner: state?.profile?.username || 'user',
      data: state,
    },
    null,
    2
  );
}

export function parseImportedBackup(jsonString, activeSession) {
  const parsed = JSON.parse(jsonString);
  const payload = parsed && parsed.data ? parsed.data : parsed;
  if (!payload || typeof payload !== 'object' || !Array.isArray(payload.schedule)) {
    throw new Error('Invalid SplitGrid backup file.');
  }
  const sanitized = migrateAndSanitizeState(payload);
  // Always lock imported data to the currently logged-in user's identity
  if (activeSession) {
    sanitized.profile.userId = activeSession.userId;
    sanitized.profile.username = activeSession.username;
  }
  return sanitized;
}

export function exportLogsAsCsv(state) {
  const rows = [['Date', 'Completed', 'Muscle Groups Trained', 'Exercises Checked Count']];
  const dates = Object.keys(state.logs || {}).sort();
  for (const iso of dates) {
    const entry = state.logs[iso];
    if (!entry) continue;
    const groups = (entry.completedGroups || []).join(' + ');
    const count = (entry.checkedIds || []).length;
    rows.push([iso, entry.completed ? 'Yes' : 'Partial', `"${groups}"`, String(count)]);
  }
  return rows.map((r) => r.join(',')).join('\n');
}
