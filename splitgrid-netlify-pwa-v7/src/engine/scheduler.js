// SplitGrid Pure Domain Engine: Flexible Daily Selector, Double-Up Catch-Up, Cardio+Core, Zero-Repeat Swaps & Habit Analytics
import { MUSCLE_GROUPS, CARDIO_GROUP, EXERCISES, FINISHERS } from '../data/exercises.js';

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const ALL_GROUPS = Object.keys(MUSCLE_GROUPS);
export const ALL_WORKOUT_GROUPS = { ...MUSCLE_GROUPS, cardio: CARDIO_GROUP };

export const LEVEL_CONFIG = {
  beginner: { label: 'Beginner', sets: 3, reps: '12–15', restSec: 60 },
  intermediate: { label: 'Intermediate', sets: 3, reps: '10–12', restSec: 75 },
  advanced: { label: 'Advanced', sets: 4, reps: '8–12', restSec: 90 },
};

export const SPLIT_PRESETS = {
  classic_flex: {
    id: 'classic_flex',
    label: 'Flexible Week · Fri Cardio+Core, Sun Rest',
    subtitle: 'Mon Chest · Tue Back · Wed Shoulders · Thu Arms · Fri Cardio+Core · Sat Legs · Sun Rest',
    schedule: [
      { dayIndex: 0, groups: ['chest'], cardio: false, missed: false },
      { dayIndex: 1, groups: ['back'], cardio: false, missed: false },
      { dayIndex: 2, groups: ['shoulders'], cardio: false, missed: false },
      { dayIndex: 3, groups: ['arms'], cardio: false, missed: false },
      { dayIndex: 4, groups: ['core'], cardio: true, missed: false },
      { dayIndex: 5, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
  hybrid_back_shoulders: {
    id: 'hybrid_back_shoulders',
    label: 'Back + Shoulders Double Day (5 Days)',
    subtitle: 'Mon Chest · Tue Rest · Wed Back+Shoulders · Thu Arms · Fri Cardio+Core · Sat Legs · Sun Rest',
    schedule: [
      { dayIndex: 0, groups: ['chest'], cardio: false, missed: false },
      { dayIndex: 1, groups: [], cardio: false, missed: false },
      { dayIndex: 2, groups: ['back', 'shoulders'], cardio: false, missed: false },
      { dayIndex: 3, groups: ['arms'], cardio: false, missed: false },
      { dayIndex: 4, groups: ['core'], cardio: true, missed: false },
      { dayIndex: 5, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
  single_6: {
    id: 'single_6',
    label: 'Single Muscle / Day (6 Days)',
    subtitle: '1 primary group per day · 1 Mid-Week Rest Day · Optimal synergist spacing',
    schedule: [
      { dayIndex: 0, groups: ['chest'], cardio: false, missed: false },
      { dayIndex: 1, groups: ['back'], cardio: false, missed: false },
      { dayIndex: 2, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 3, groups: [], cardio: false, missed: false },
      { dayIndex: 4, groups: ['shoulders'], cardio: false, missed: false },
      { dayIndex: 5, groups: ['arms'], cardio: false, missed: false },
      { dayIndex: 6, groups: ['core'], cardio: false, missed: false },
    ],
  },
  double_4: {
    id: 'double_4',
    label: 'Balanced Double Split (4 Days)',
    subtitle: 'Chest+Arms & Back+Shoulders paired · 3 Rest Days',
    schedule: [
      { dayIndex: 0, groups: ['chest', 'arms'], cardio: false, missed: false },
      { dayIndex: 1, groups: ['back', 'shoulders'], cardio: false, missed: false },
      { dayIndex: 2, groups: [], cardio: false, missed: false },
      { dayIndex: 3, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 4, groups: ['core'], cardio: true, missed: false },
      { dayIndex: 5, groups: [], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
  double_3: {
    id: 'double_3',
    label: '3-Day Power Double Split (3 Days)',
    subtitle: 'All 6 groups in 3 paired days · 4 Rest Days',
    schedule: [
      { dayIndex: 0, groups: ['back', 'shoulders'], cardio: false, missed: false },
      { dayIndex: 1, groups: [], cardio: false, missed: false },
      { dayIndex: 2, groups: ['chest', 'arms'], cardio: false, missed: false },
      { dayIndex: 3, groups: [], cardio: false, missed: false },
      { dayIndex: 4, groups: ['legs', 'core'], cardio: true, missed: false },
      { dayIndex: 5, groups: [], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
};

export function orderGroupsCompoundFirst(groups) {
  return [...groups].sort((a, b) => {
    const rankA = ALL_WORKOUT_GROUPS[a]?.compoundRank ?? 99;
    const rankB = ALL_WORKOUT_GROUPS[b]?.compoundRank ?? 99;
    return rankA - rankB;
  });
}

export function normalizeSchedule(schedule) {
  return schedule.map((day, idx) => ({
    dayIndex: idx,
    groups: orderGroupsCompoundFirst((day.groups || []).filter((g) => Boolean(MUSCLE_GROUPS[g]))),
    cardio: Boolean(day.cardio),
    missed: Boolean(day.missed) && (day.groups || []).length === 0 && !day.cardio,
  }));
}

export function getUnassignedGroups(schedule) {
  const assigned = new Set();
  for (const day of schedule || []) {
    for (const g of day.groups || []) {
      if (MUSCLE_GROUPS[g]) assigned.add(g);
    }
  }
  return ALL_GROUPS.filter((g) => !assigned.has(g));
}

export function getDayActiveSections(day) {
  if (!day) return [];
  const sections = [...(day.groups || [])];
  if (day.cardio) sections.push('cardio');
  return sections;
}

/**
 * Hard schedule invariant validator for the 6 strength muscle groups:
 * 1. Exactly 7 days.
 * 2. Each day has 0, 1, or 2 primary strength muscle groups (plus optional cardio flag).
 * 3. Zero weekly repetition (no strength group appears more than once).
 * 4. Complete coverage (all 6 strength groups scheduled unless allowUnassigned is passed).
 */
export function validateSchedule(schedule, options = {}) {
  const allowUnassigned = Boolean(options.allowUnassigned);
  const errors = [];
  if (!Array.isArray(schedule) || schedule.length !== 7) {
    return { valid: false, errors: ['Schedule must contain exactly 7 days.'] };
  }
  const flatGroups = [];
  for (let i = 0; i < schedule.length; i++) {
    const groups = schedule[i]?.groups;
    if (!Array.isArray(groups)) {
      errors.push(`Day ${i} missing groups array.`);
      continue;
    }
    if (groups.length > 2) {
      errors.push(`Day ${DAY_NAMES[i]} has ${groups.length} groups (max 2 strength groups allowed).`);
    }
    for (const g of groups) {
      if (!MUSCLE_GROUPS[g]) {
        errors.push(`Unknown muscle group "${g}" on ${DAY_NAMES[i]}.`);
      }
      flatGroups.push(g);
    }
  }
  const unique = new Set(flatGroups);
  if (unique.size !== flatGroups.length) {
    errors.push('Weekly muscle repetition detected: a muscle group is scheduled on multiple days.');
  }
  if (!allowUnassigned && unique.size !== ALL_GROUPS.length) {
    const missing = ALL_GROUPS.filter((g) => !unique.has(g));
    errors.push(`Missing muscle groups in week: ${missing.join(', ')}.`);
  }
  return { valid: errors.length === 0, errors };
}

/**
 * Move or pair a strength muscle group onto targetDayIndex while preserving zero weekly repetition.
 */
export function moveGroupToDay(schedule, groupId, targetDayIndex) {
  const next = normalizeSchedule(schedule);
  const targetDay = next[targetDayIndex];
  if (!targetDay) return { ok: false, reason: 'Invalid day index.', schedule };
  if (targetDay.groups.includes(groupId)) return { ok: true, schedule: next };
  if (targetDay.groups.length >= 2) {
    return { ok: false, reason: `${DAY_NAMES[targetDayIndex]} already has 2 strength muscle groups paired.`, schedule };
  }
  for (const day of next) {
    day.groups = day.groups.filter((g) => g !== groupId);
  }
  targetDay.groups.push(groupId);
  targetDay.missed = false;
  const normalized = normalizeSchedule(next);
  const check = validateSchedule(normalized, { allowUnassigned: true });
  if (!check.valid) return { ok: false, reason: check.errors[0], schedule };
  return { ok: true, schedule: normalized };
}

/**
 * Flexible Today Selector: toggle any strength group (or 'cardio') directly on dayIndex.
 * - Toggling a strength group ON automatically moves it from its prior day (zero weekly repetition).
 * - Toggling a strength group OFF frees it into Unassigned Groups so you can place it on another day.
 * - Toggling 'cardio' turns dedicated Cardio ON/OFF for that day (e.g., Friday Cardio + Core).
 */
export function toggleGroupForDay(schedule, dayIndex, groupId) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day) return { ok: false, reason: 'Invalid day index.', schedule };

  if (groupId === 'cardio') {
    day.cardio = !day.cardio;
    if (day.cardio) day.missed = false;
    return { ok: true, schedule: normalizeSchedule(next), action: day.cardio ? 'added' : 'removed' };
  }

  if (!MUSCLE_GROUPS[groupId]) {
    return { ok: false, reason: 'Unknown muscle group.', schedule };
  }

  if (day.groups.includes(groupId)) {
    day.groups = day.groups.filter((g) => g !== groupId);
    return { ok: true, schedule: normalizeSchedule(next), action: 'removed' };
  }

  if (day.groups.length >= 2) {
    return {
      ok: false,
      reason: `${DAY_NAMES[dayIndex]} already has 2 strength muscle groups (${day.groups.map((g) => MUSCLE_GROUPS[g].label).join(' + ')}). Remove one first or toggle Cardio.`,
      schedule,
    };
  }

  for (const d of next) {
    d.groups = d.groups.filter((g) => g !== groupId);
  }
  day.groups.push(groupId);
  day.missed = false;
  return { ok: true, schedule: normalizeSchedule(next), action: 'added' };
}

/**
 * Couldn't Attend / Skip Day -> Double Up Next Available Day!
 * Example: Tue (Back) missed -> Tue becomes Missed/Rest, Wed (Shoulders) becomes Double Muscle (Back + Shoulders).
 */
export function skipDayAndDoubleNext(schedule, dayIndex) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day) return { ok: false, reason: 'Invalid day index.', schedule };

  const toMove = [...day.groups];
  const hadCardio = day.cardio;
  day.groups = [];
  day.cardio = false;
  day.missed = true;

  if (toMove.length === 0 && !hadCardio) {
    return { ok: true, schedule: normalizeSchedule(next), movedGroups: [], targetDayIndex: null };
  }

  let movedTo = null;
  for (const g of toMove) {
    let placed = false;
    for (let offset = 1; offset <= 6; offset++) {
      const candidateIdx = (dayIndex + offset) % 7;
      if (next[candidateIdx].groups.length < 2) {
        next[candidateIdx].groups.push(g);
        next[candidateIdx].missed = false;
        movedTo = candidateIdx;
        placed = true;
        break;
      }
    }
    if (!placed) {
      return { ok: false, reason: 'No other weekday has space (<2 muscle groups) to double up.', schedule };
    }
  }

  if (hadCardio) {
    const cardioDest = movedTo !== null ? movedTo : (dayIndex + 1) % 7;
    next[cardioDest].cardio = true;
    next[cardioDest].missed = false;
    if (movedTo === null) movedTo = cardioDest;
  }

  return {
    ok: true,
    schedule: normalizeSchedule(next),
    movedGroups: toMove,
    movedCardio: hadCardio,
    targetDayIndex: movedTo,
  };
}

/**
 * Mark a day as Rest / Clear (moves its groups to Unassigned so user can pick where to do them).
 */
export function markDayAsRest(schedule, dayIndex, asMissed = false) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day) return { ok: false, reason: 'Invalid day index.', schedule };
  const cleared = [...day.groups];
  day.groups = [];
  day.cardio = false;
  day.missed = Boolean(asMissed);
  return { ok: true, schedule: normalizeSchedule(next), clearedGroups: cleared };
}

/**
 * Split a paired day by moving its second group to the first available Rest Day.
 */
export function splitPairedDay(schedule, dayIndex) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day || day.groups.length < 2) {
    return { ok: false, reason: 'This day does not have two paired groups.', schedule };
  }
  const restDay = next.find((d) => d.groups.length === 0 && !d.missed) || next.find((d) => d.groups.length === 0);
  if (!restDay) {
    return { ok: false, reason: 'No open Rest Day available to split into.', schedule };
  }
  const movedGroup = day.groups.pop();
  restDay.groups.push(movedGroup);
  restDay.missed = false;
  return { ok: true, schedule: normalizeSchedule(next), movedGroup, toDay: restDay.dayIndex };
}

/**
 * Swap two weekdays in the weekly schedule (useful for moving Rest Days cleanly).
 */
export function swapDays(schedule, dayA, dayB) {
  if (dayA === dayB || !schedule[dayA] || !schedule[dayB]) return schedule;
  const next = normalizeSchedule(schedule);
  const tmpGroups = next[dayA].groups;
  const tmpCardio = next[dayA].cardio;
  const tmpMissed = next[dayA].missed;
  next[dayA].groups = next[dayB].groups;
  next[dayA].cardio = next[dayB].cardio;
  next[dayA].missed = next[dayB].missed;
  next[dayB].groups = tmpGroups;
  next[dayB].cardio = tmpCardio;
  next[dayB].missed = tmpMissed;
  return normalizeSchedule(next);
}

/**
 * Non-blocking synergist recovery hints when consecutive days overlap stabilizers.
 */
export function getSynergistHints(schedule) {
  const hints = [];
  for (let i = 0; i < 7; i++) {
    const today = schedule[i]?.groups || [];
    const tomorrow = schedule[(i + 1) % 7]?.groups || [];
    if (!today.length || !tomorrow.length) continue;
    for (const g1 of today) {
      const syn = MUSCLE_GROUPS[g1]?.synergists || [];
      for (const g2 of tomorrow) {
        if (g1 !== g2 && syn.includes(g2)) {
          hints.push({
            fromDay: DAY_NAMES[i],
            toDay: DAY_NAMES[(i + 1) % 7],
            message: `${MUSCLE_GROUPS[g1].label} (${DAY_NAMES[i]}) shares stabilizers with ${MUSCLE_GROUPS[g2].label} (${DAY_NAMES[(i + 1) % 7]}). Consider separating with a Rest Day or Legs/Core if joints feel fatigued.`,
          });
        }
      }
    }
  }
  return hints;
}

function rankExercise(ex, equipmentSet, postureSafeMode) {
  let score = 0;
  if (postureSafeMode && ex.postureSafe) score += 100;
  const hasGymEquipment = equipmentSet.size > 1;
  if (hasGymEquipment && ex.equipment !== 'bodyweight') score += 30;
  if (ex.equipment === 'dumbbells' || ex.equipment === 'cable') score += 5;
  return score;
}

/**
 * Subgroup-diversified exercise generator:
 * - Single strength group: 5 or 6 exercises (default 6), round-robin across every subgroup first.
 * - Double strength groups: 3 or 4 exercises per group (6–8 total), ordered compound-heavy group first.
 * - Cardio section (if includeCardio is true or 'cardio' is in groups): 2–3 diversified cardio exercises
 *   (or 4 if Cardio-only day), matching Treadmill / Cycling / Bodyweight.
 * - Zero duplicate exercises guaranteed.
 */
export function generateDayExercises(groups, equipmentList, options = {}) {
  const equipSet = new Set(['bodyweight', ...(equipmentList || [])]);
  const postureSafeMode = options.postureSafeMode ?? true;
  const balancedLength = options.balancedLength ?? true;
  const singleCount = options.dailyExerciseCount === 5 ? 5 : 6;
  const includeCardio = Boolean(options.includeCardio) || (groups || []).includes('cardio');

  const strengthGroups = orderGroupsCompoundFirst((groups || []).filter((g) => Boolean(MUSCLE_GROUPS[g])));
  const isDoubleStrength = strengthGroups.length === 2;
  const perStrengthTarget = isDoubleStrength ? (balancedLength ? 3 : 4) : singleCount;

  const sections = [...strengthGroups];
  if (includeCardio) sections.push('cardio');

  const selected = [];
  const usedIds = new Set();

  for (const groupId of sections) {
    const groupMeta = ALL_WORKOUT_GROUPS[groupId];
    if (!groupMeta) continue;
    const subs = groupMeta.subs;
    const targetCount = groupId === 'cardio'
      ? (strengthGroups.length === 0 ? 4 : 3)
      : perStrengthTarget;

    const poolsBySub = subs.map((sub) => {
      const list = EXERCISES.filter(
        (ex) => ex.group === groupId && ex.sub === sub.id && equipSet.has(ex.equipment)
      );
      list.sort((a, b) => rankExercise(b, equipSet, postureSafeMode) - rankExercise(a, equipSet, postureSafeMode));
      return { subId: sub.id, pool: list, cursor: 0 };
    });

    let addedForGroup = 0;
    let progress = true;
    while (addedForGroup < targetCount && progress) {
      progress = false;
      for (const bucket of poolsBySub) {
        if (addedForGroup >= targetCount) break;
        while (bucket.cursor < bucket.pool.length && usedIds.has(bucket.pool[bucket.cursor].id)) {
          bucket.cursor++;
        }
        if (bucket.cursor < bucket.pool.length) {
          const picked = bucket.pool[bucket.cursor++];
          usedIds.add(picked.id);
          selected.push(picked);
          addedForGroup++;
          progress = true;
        }
      }
    }
  }

  return selected;
}

/**
 * Strict Zero-Repeat Swap Engine:
 * - Strictly excludes EVERY exercise currently present in that day's active set (`!activeIds.has(candidate.id)`).
 * - Preserves subgroup diversification (same subgroup first, then least-represented subgroup in the same group).
 */
export function swapExercise(currentExercises, indexToSwap, equipmentList, options = {}) {
  if (!Array.isArray(currentExercises) || indexToSwap < 0 || indexToSwap >= currentExercises.length) {
    return { swapped: false, exercises: currentExercises, reason: 'Invalid exercise index.' };
  }
  const target = currentExercises[indexToSwap];
  const equipSet = new Set(['bodyweight', ...(equipmentList || [])]);
  const postureSafeMode = options.postureSafeMode ?? true;
  const recentExcluded = new Set(options.recentlySwappedIds || []);
  const activeIds = new Set(currentExercises.map((e) => e.id));

  const groupUnused = EXERCISES.filter(
    (ex) => ex.group === target.group && equipSet.has(ex.equipment) && !activeIds.has(ex.id)
  );

  if (groupUnused.length === 0) {
    return {
      swapped: false,
      exercises: currentExercises,
      reason: 'All compatible exercises for this group are already in today’s workout. Add more equipment in Settings for extra swaps.',
    };
  }

  const scoreCandidate = (ex) => {
    let s = rankExercise(ex, equipSet, postureSafeMode);
    if (recentExcluded.has(ex.id)) s -= 50;
    return s;
  };

  const sameSub = groupUnused.filter((ex) => ex.sub === target.sub);
  let chosen = null;

  if (sameSub.length > 0) {
    sameSub.sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    chosen = sameSub[0];
  } else {
    const subCounts = {};
    const groupMeta = ALL_WORKOUT_GROUPS[target.group];
    for (const sub of groupMeta?.subs || []) {
      subCounts[sub.id] = 0;
    }
    currentExercises.forEach((ex, idx) => {
      if (idx !== indexToSwap && ex.group === target.group) {
        subCounts[ex.sub] = (subCounts[ex.sub] || 0) + 1;
      }
    });
    groupUnused.sort((a, b) => {
      const diff = (subCounts[a.sub] ?? 0) - (subCounts[b.sub] ?? 0);
      if (diff !== 0) return diff;
      return scoreCandidate(b) - scoreCandidate(a);
    });
    chosen = groupUnused[0];
  }

  const nextExercises = [...currentExercises];
  nextExercises[indexToSwap] = chosen;
  return { swapped: true, exercises: nextExercises, replacedWith: chosen };
}

/**
 * Manual Exercise Picker: replace a specific slot with a user-selected exercise (zero duplicates allowed).
 */
export function pickExerciseForSlot(currentExercises, slotIndex, newExerciseId) {
  if (!Array.isArray(currentExercises) || slotIndex < 0 || slotIndex >= currentExercises.length) {
    return { ok: false, exercises: currentExercises, reason: 'Invalid slot index.' };
  }
  const chosen = EXERCISES.find((e) => e.id === newExerciseId);
  if (!chosen) return { ok: false, exercises: currentExercises, reason: 'Exercise not found.' };

  const duplicateIdx = currentExercises.findIndex((e, idx) => idx !== slotIndex && e.id === newExerciseId);
  if (duplicateIdx !== -1) {
    return { ok: false, exercises: currentExercises, reason: `${chosen.name} is already in today’s workout.` };
  }
  const next = [...currentExercises];
  next[slotIndex] = chosen;
  return { ok: true, exercises: next, chosen };
}

/**
 * Add an extra user-chosen exercise to today's workout (zero duplicates allowed).
 */
export function addExerciseToDay(currentExercises, newExerciseId) {
  const chosen = EXERCISES.find((e) => e.id === newExerciseId);
  if (!chosen) return { ok: false, exercises: currentExercises, reason: 'Exercise not found.' };
  if (currentExercises.some((e) => e.id === newExerciseId)) {
    return { ok: false, exercises: currentExercises, reason: `${chosen.name} is already in today’s workout.` };
  }
  return { ok: true, exercises: [...currentExercises, chosen], chosen };
}

/**
 * Remove an exercise from today's workout (keeps at least 1 exercise per active section).
 */
export function removeExerciseFromDay(currentExercises, slotIndex) {
  if (!Array.isArray(currentExercises) || slotIndex < 0 || slotIndex >= currentExercises.length) {
    return { ok: false, exercises: currentExercises, reason: 'Invalid slot index.' };
  }
  const target = currentExercises[slotIndex];
  const sameGroupCount = currentExercises.filter((e) => e.group === target.group).length;
  if (sameGroupCount <= 1) {
    return { ok: false, exercises: currentExercises, reason: 'Keep at least 1 exercise in this section (or turn the group off above).' };
  }
  const next = currentExercises.filter((_, idx) => idx !== slotIndex);
  return { ok: true, exercises: next, removed: target };
}

export function getDayFinishers(equipmentList, postureSafeMode = true) {
  const equipSet = new Set(['bodyweight', ...(equipmentList || [])]);
  return FINISHERS.filter((f) => {
    if (!equipSet.has(f.equipment)) return false;
    if (f.id === 'fin_deadhang' && !postureSafeMode && !equipSet.has('chin_up')) return false;
    return true;
  });
}

export function getPrescription(level, isDoubleDay, balancedLength) {
  const base = LEVEL_CONFIG[level] || LEVEL_CONFIG.intermediate;
  const sets = isDoubleDay && balancedLength ? Math.max(2, base.sets - 1) : base.sets;
  return { sets, reps: base.reps, restSec: base.restSec };
}

export function estimateSessionMinutes(exerciseCount, setsPerEx, restSec, finisherCount) {
  const workAndRest = exerciseCount * setsPerEx * (0.75 + restSec / 60);
  const finisherMin = finisherCount * 6;
  return Math.round(5 + workAndRest + finisherMin);
}

export function getIsoDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMondayOfWeek(date = new Date()) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = copy.getDay(); // 0=Sun..6=Sat
  const diff = day === 0 ? -6 : 1 - day;
  copy.setDate(copy.getDate() + diff);
  return copy;
}

export function getWeekDates(referenceDate = new Date()) {
  const monday = getMondayOfWeek(referenceDate);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    return { dayIndex: i, dayName: DAY_NAMES[i], iso: getIsoDate(d), dateObj: d };
  });
}

/**
 * Compute habit analytics:
 * - Current Streak (consecutive active training days completed; Rest & rescheduled Missed days preserve streak)
 * - Weekly Completion % (completed active days / total active scheduled training days this week)
 * - Total Workouts Completed
 * - Weekly Strength Groups Trained (0..6)
 */
export function computeWorkoutStats(logs = {}, schedule = SPLIT_PRESETS.classic_flex.schedule, referenceDate = new Date()) {
  const weekDates = getWeekDates(referenceDate);
  const isDayActive = (d) => Boolean((d?.groups?.length || 0) > 0 || d?.cardio);
  const activeTrainingDays = schedule.filter(isDayActive).length;

  let completedTrainingDaysThisWeek = 0;
  const trainedGroupsThisWeek = new Set();

  for (const wd of weekDates) {
    const dayPlan = schedule[wd.dayIndex];
    const log = logs[wd.iso];
    if (!log) continue;
    if (Array.isArray(log.completedGroups)) {
      for (const g of log.completedGroups) {
        if (MUSCLE_GROUPS[g]) trainedGroupsThisWeek.add(g);
      }
    }
    if (log.completed && isDayActive(dayPlan)) {
      completedTrainingDaysThisWeek++;
      for (const g of dayPlan.groups || []) {
        if (MUSCLE_GROUPS[g]) trainedGroupsThisWeek.add(g);
      }
    }
  }

  const weeklyPct = activeTrainingDays > 0
    ? Math.min(100, Math.round((completedTrainingDaysThisWeek / activeTrainingDays) * 100))
    : 0;

  const totalWorkouts = Object.values(logs).filter((l) => l && l.completed).length;

  let streak = 0;
  const cursor = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  for (let back = 0; back < 365; back++) {
    const iso = getIsoDate(cursor);
    const jsDay = cursor.getDay();
    const monIdx = jsDay === 0 ? 6 : jsDay - 1;
    const isRest = !isDayActive(schedule[monIdx]);
    const log = logs[iso];

    if (log && log.completed) {
      streak++;
    } else if (isRest) {
      // Scheduled Rest or skipped-and-rescheduled day preserves streak
    } else if (back === 0) {
      // Today not finished yet does not break yesterday's active streak
    } else {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    streak,
    weeklyPct,
    completedTrainingDaysThisWeek,
    activeTrainingDays,
    totalWorkouts,
    trainedGroupsThisWeek: Array.from(trainedGroupsThisWeek),
  };
}
