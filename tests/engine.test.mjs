import test from 'node:test';
import assert from 'node:assert/strict';
import { EQUIPMENT, MUSCLE_GROUPS, EXERCISES, FINISHERS } from '../src/data/exercises.js';
import {
  SPLIT_PRESETS,
  validateSchedule,
  moveGroupToDay,
  toggleGroupForDay,
  skipDayAndDoubleNext,
  splitPairedDay,
  generateDayExercises,
  swapExercise,
  pickExerciseForSlot,
  addExerciseToDay,
  removeExerciseFromDay,
  computeWorkoutStats,
} from '../src/engine/scheduler.js';
import { DIAGRAM_KEYS, renderDiagramSvg } from '../src/engine/diagrams.js';
import { SUB_TO_GROUP, renderAnatomyMap } from '../src/engine/anatomyMap.js';

const ALL_EQUIP = EQUIPMENT.map((e) => e.id);

test('Catalog covers all 14 equipment types, 18 strength sub-muscles, and dedicated cardio exercises', () => {
  assert.equal(EQUIPMENT.length, 14);
  const allSubs = Object.values(MUSCLE_GROUPS).flatMap((g) => g.subs.map((s) => s.id));
  assert.equal(allSubs.length, 18);

  for (const sub of allSubs) {
    const subEx = EXERCISES.filter((e) => e.sub === sub);
    const bwEx = subEx.filter((e) => e.equipment === 'bodyweight');
    assert.ok(subEx.length >= 7, `Expected >=7 exercises for ${sub}, got ${subEx.length}`);
    assert.ok(bwEx.length >= 2, `Expected >=2 bodyweight exercises for ${sub}, got ${bwEx.length}`);
    assert.ok(SUB_TO_GROUP[sub], `Missing anatomy map mapping for ${sub}`);
  }

  const cardioEx = EXERCISES.filter((e) => e.group === 'cardio');
  assert.ok(cardioEx.length >= 8, `Expected >=8 cardio exercises, got ${cardioEx.length}`);

  for (const ex of EXERCISES) {
    assert.ok(DIAGRAM_KEYS.includes(ex.diagram), `Unknown diagram ${ex.diagram} on ${ex.id}`);
  }
  for (const fin of FINISHERS) {
    assert.ok(DIAGRAM_KEYS.includes(fin.diagram), `Unknown diagram ${fin.diagram} on ${fin.id}`);
  }
});

test('User real-world week: Mon Chest, Tue Missed -> Wed Double Muscle, Thu Arms, Fri Cardio+Core, Sat Legs, Sun Rest', () => {
  // Start from classic_flex preset: Mon Chest, Tue Back, Wed Shoulders, Thu Arms, Fri Core+Cardio, Sat Legs, Sun Rest
  let sched = SPLIT_PRESETS.classic_flex.schedule;
  assert.equal(validateSchedule(sched).valid, true);

  // User couldn't attend Tuesday -> skip Tuesday and double up Wednesday!
  const skipped = skipDayAndDoubleNext(sched, 1);
  assert.equal(skipped.ok, true);
  sched = skipped.schedule;
  assert.equal(validateSchedule(sched).valid, true);

  assert.deepEqual(sched[0].groups, ['chest']);
  assert.deepEqual(sched[1].groups, []);
  assert.equal(sched[1].missed, true);
  assert.deepEqual(sched[2].groups, ['back', 'shoulders']); // Double muscle Wednesday, compound-first!
  assert.deepEqual(sched[3].groups, ['arms']);
  assert.deepEqual(sched[4].groups, ['core']);
  assert.equal(sched[4].cardio, true); // Friday Cardio + Core!
  assert.deepEqual(sched[5].groups, ['legs']);
  assert.deepEqual(sched[6].groups, []); // Sunday Rest!

  // Friday Cardio + Core generates both Core and Cardio exercises with 0 duplicates
  const friEx = generateDayExercises(sched[4].groups, ALL_EQUIP, { includeCardio: sched[4].cardio });
  assert.ok(friEx.some((e) => e.group === 'core'));
  assert.ok(friEx.some((e) => e.group === 'cardio'));
  assert.equal(new Set(friEx.map((e) => e.id)).size, friEx.length);
});

test('Manual Exercise Picker & Add/Remove enforce zero duplicates in today’s workout', () => {
  const chestSet = generateDayExercises(['chest'], ALL_EQUIP, { dailyExerciseCount: 5 });
  const existingId = chestSet[0].id;
  // Trying to pick an exercise already in another slot must fail
  const dupAttempt = pickExerciseForSlot(chestSet, 1, existingId);
  assert.equal(dupAttempt.ok, false);

  // Picking an unused chest exercise must succeed
  const unused = EXERCISES.find((e) => e.group === 'chest' && !chestSet.some((c) => c.id === e.id));
  const picked = pickExerciseForSlot(chestSet, 1, unused.id);
  assert.equal(picked.ok, true);
  assert.equal(picked.exercises[1].id, unused.id);

  // Adding another unused exercise and removing it cleanly
  const unused2 = EXERCISES.find((e) => e.group === 'chest' && !picked.exercises.some((c) => c.id === e.id));
  const added = addExerciseToDay(picked.exercises, unused2.id);
  assert.equal(added.ok, true);
  assert.equal(added.exercises.length, 6);

  const removed = removeExerciseFromDay(added.exercises, 5);
  assert.equal(removed.ok, true);
  assert.equal(removed.exercises.length, 5);
});

test('All split presets pass validateSchedule and swapExercise stays zero-repeat across 30 swaps', () => {
  for (const preset of Object.values(SPLIT_PRESETS)) {
    const res = validateSchedule(preset.schedule);
    assert.equal(res.valid, true, `Preset ${preset.id} failed: ${res.errors.join('; ')}`);
  }
  for (const groupId of Object.keys(MUSCLE_GROUPS)) {
    let current = generateDayExercises([groupId], ALL_EQUIP, { dailyExerciseCount: 6 });
    let recent = [];
    for (let step = 0; step < 30; step++) {
      const idx = step % current.length;
      const oldId = current[idx].id;
      const res = swapExercise(current, idx, ALL_EQUIP, { recentlySwappedIds: recent });
      assert.equal(res.swapped, true);
      assert.notEqual(res.exercises[idx].id, oldId);
      assert.equal(new Set(res.exercises.map((e) => e.id)).size, current.length);
      recent = [oldId, ...recent].slice(0, 6);
      current = res.exercises;
    }
  }
});

test('toggleGroupForDay lets user select any muscle group for today without weekly repetition', () => {
  let sched = SPLIT_PRESETS.classic_flex.schedule;
  // Pull Legs onto Monday to pair Chest + Legs
  const toggled = toggleGroupForDay(sched, 0, 'legs');
  assert.equal(toggled.ok, true);
  assert.equal(validateSchedule(toggled.schedule).valid, true);
  assert.deepEqual(toggled.schedule[0].groups, ['legs', 'chest']);
  assert.deepEqual(toggled.schedule[5].groups, []); // Saturday freed cleanly
});

test('All 26 movement diagrams and front/back anatomy map render valid inline SVGs with unique marker IDs', () => {
  const seenMarkerIds = new Set();
  for (const key of DIAGRAM_KEYS) {
    const svg = renderDiagramSvg(key);
    assert.ok(svg.startsWith('<svg') && svg.includes('</svg>'));
    assert.ok(!svg.includes('url(#sg-arr)'));
    const m = svg.match(/id="(sg-arr-\d+)"/);
    assert.ok(m);
    assert.ok(!seenMarkerIds.has(m[1]));
    seenMarkerIds.add(m[1]);
  }
  const mapHtml = renderAnatomyMap({ mode: 'weekly', trainedGroups: new Set(['chest', 'back']) });
  assert.ok(mapHtml.includes('data-sub="chest_upper"') && mapHtml.includes('data-sub="back_lats"'));
});

import {
  VAULT_PREFIX,
  registerUser,
  loginUser,
  loadUserVault,
  changeUserPassword,
  deleteUserAccount,
} from '../src/engine/auth.js';
import { createDefaultState, computeProteinTargets } from '../src/engine/storage.js';

function createMemoryStore() {
  const map = new Map();
  return {
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
    removeItem(k) { map.delete(k); },
    _raw() { return map; },
  };
}

test('Per-user AES-256-GCM vaults isolate User A and User B completely', async () => {
  const store = createMemoryStore();

  const stateA = createDefaultState();
  stateA.profile.weightKg = 72;
  stateA.profile.notes = 'Alice secret scoliosis cue';
  const regA = await registerUser({
    username: 'alice_fit',
    password: 'alice-secret-password',
    displayName: 'Alice',
    initialState: stateA,
    store,
  });
  assert.equal(regA.ok, true);

  const stateB = createDefaultState();
  stateB.profile.weightKg = 88;
  stateB.profile.notes = 'Bob private strength note';
  const regB = await registerUser({
    username: 'bob_lifts',
    password: 'bob-secret-password',
    displayName: 'Bob',
    initialState: stateB,
    store,
  });
  assert.equal(regB.ok, true);

  // Raw stored vault text must NOT contain plaintext notes or display names
  const rawVaultA = store.getItem(`${VAULT_PREFIX}${regA.session.userId}`);
  assert.ok(rawVaultA && !rawVaultA.includes('Alice secret scoliosis cue'));

  // Wrong password is rejected
  const badLogin = await loginUser({ username: 'alice_fit', password: 'wrong-password', store });
  assert.equal(badLogin.ok, false);

  // Logging in as Bob returns ONLY Bob's data, never Alice's
  const loginB = await loginUser({ username: 'bob_lifts', password: 'bob-secret-password', store });
  assert.equal(loginB.ok, true);
  assert.equal(loginB.state.profile.displayName, 'Bob');
  assert.equal(loginB.state.profile.notes, 'Bob private strength note');

  // Bob's key CANNOT decrypt Alice's vault
  await assert.rejects(() => loadUserVault(regA.session.userId, loginB.session.cryptoKey, store));

  // Changing Alice's password re-encrypts Alice's vault without affecting Bob
  const chg = await changeUserPassword({
    username: 'alice_fit',
    currentPassword: 'alice-secret-password',
    newPassword: 'alice-new-password',
    currentState: regA.state,
    store,
  });
  assert.equal(chg.ok, true);
  assert.equal((await loginUser({ username: 'alice_fit', password: 'alice-secret-password', store })).ok, false);
  assert.equal((await loginUser({ username: 'alice_fit', password: 'alice-new-password', store })).ok, true);

  // Deleting Alice's account removes ONLY Alice; Bob still logs in cleanly
  const delA = await deleteUserAccount({ username: 'alice_fit', password: 'alice-new-password', store });
  assert.equal(delA.ok, true);
  assert.equal((await loginUser({ username: 'alice_fit', password: 'alice-new-password', store })).ok, false);
  assert.equal((await loginUser({ username: 'bob_lifts', password: 'bob-secret-password', store })).ok, true);
});

test('computeProteinTargets computes active recovery protein ranges accurately', () => {
  const t = computeProteinTargets(70, 'general_recovery');
  assert.equal(t.minG, 84);
  assert.equal(t.optLowG, 98);
  assert.equal(t.optHighG, 112);
});

import {
  validateCloudUsername,
  usernameToInternalAuthEmail,
  internalAuthEmailToUsername,
  buildNonPersonalProgressSummary,
  classifyHabitStatus,
  buildLast14DaysActivity,
  exportAdminReportCsv,
} from '../src/engine/cloud.js';

test('buildNonPersonalProgressSummary strips ALL personal details (weight, height, notes, email, exercise weights)', () => {
  const st = createDefaultState();
  st.profile.displayName = 'Priya';
  st.profile.reportAlias = 'Member-09';
  st.profile.username = 'priya@private-email.com';
  st.profile.weightKg = 64;
  st.profile.heightCm = 165;
  st.profile.notes = 'Confidential scoliosis posture note';
  st.weightHistory = { ch_u_1: { weightKg: 7.5, reps: '12' } };
  st.logs = {
    '2026-12-10': { completed: true, checkedIds: ['ch_u_1'], completedGroups: ['chest'] },
    '2026-12-11': { completed: true, checkedIds: ['bk_lt_1'], completedGroups: ['back'] },
  };

  const summary = buildNonPersonalProgressSummary('user-uuid-123', st, new Date(2026, 11, 11));
  const serialized = JSON.stringify(summary);

  assert.equal(summary.member_label, 'Member-09');
  assert.equal(summary.total_workouts, 2);
  assert.equal(summary.last_workout_date, '2026-12-11');
  assert.ok(!serialized.includes('priya@private-email.com'));
  assert.ok(!serialized.includes('Confidential scoliosis'));
  assert.ok(!serialized.includes('weightKg'));
  assert.ok(!serialized.includes('heightCm'));

  const status = classifyHabitStatus(summary, new Date(2026, 11, 11));
  assert.equal(status.code, 'on_track');

  const strip = buildLast14DaysActivity(summary.recent_activity_dates, new Date(2026, 11, 11));
  assert.equal(strip.length, 14);
  assert.equal(strip[13].done, true);

  const csv = exportAdminReportCsv([summary], new Date(2026, 11, 11));
  assert.ok(csv.includes('Member-09') && !csv.includes('Confidential scoliosis'));
});

test('Username-only cloud signup rejects email addresses and maps cleanly without exposing internal domain', () => {
  assert.equal(validateCloudUsername('alex@gmail.com').ok, false);
  assert.equal(validateCloudUsername('ab').ok, false);
  assert.equal(validateCloudUsername('Member_04').ok, true);

  const internal = usernameToInternalAuthEmail('Member_04');
  assert.equal(internal, 'member_04@users.splitgrid.app');
  assert.equal(internalAuthEmailToUsername(internal), 'member_04');
});
