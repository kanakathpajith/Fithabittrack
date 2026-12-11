// SplitGrid Authentication & Per-User AES-256-GCM Encrypted Vault Engine
// Guarantees strict per-login data isolation: no profile or workout data is decrypted or displayed without login.

export const USERS_INDEX_KEY = 'splitgrid_users_index_v4';
export const VAULT_PREFIX = 'splitgrid_vault_v4_';
export const SESSION_STORAGE_KEY = 'splitgrid_active_session_v4';
export const LEGACY_STATE_KEY = 'splitgrid_pwa_state_v2';

const PBKDF2_ITERATIONS = 120000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 30000;

const failedAttemptTracker = {};

function getCryptoApi() {
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
  if (!c || !c.subtle) {
    throw new Error('Secure Web Crypto API is unavailable. Open SplitGrid over HTTPS (e.g. Netlify) or localhost.');
  }
  return c;
}

function bytesToB64(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin);
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function randomBytes(len) {
  const c = getCryptoApi();
  const buf = new Uint8Array(len);
  c.getRandomValues(buf);
  return buf;
}

function generateUserId() {
  const c = getCryptoApi();
  if (typeof c.randomUUID === 'function') return c.randomUUID();
  return Array.from(randomBytes(16), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function normalizeUsername(raw) {
  return String(raw ?? '').trim().toLowerCase();
}

export function validateCredentialsInput(username, password) {
  const cleanUser = normalizeUsername(username);
  if (cleanUser.length < 3 || cleanUser.length > 32) {
    return { ok: false, reason: 'Username must be 3 to 32 characters.' };
  }
  if (!/^[a-z0-9._-]+$/.test(cleanUser)) {
    return { ok: false, reason: 'Username can only use letters, numbers, dots, hyphens, or underscores.' };
  }
  if (typeof password !== 'string' || password.length < 6) {
    return { ok: false, reason: 'Password must be at least 6 characters.' };
  }
  return { ok: true, usernameKey: cleanUser };
}

async function deriveAuthHashB64(password, saltBytes) {
  const c = getCryptoApi();
  const enc = new TextEncoder();
  const keyMat = await c.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await c.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMat,
    256
  );
  return bytesToB64(new Uint8Array(bits));
}

async function deriveVaultKey(password, encSaltBytes) {
  const c = getCryptoApi();
  const enc = new TextEncoder();
  const keyMat = await c.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return c.subtle.deriveKey(
    { name: 'PBKDF2', salt: encSaltBytes, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMat,
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
}

function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function loadUsersIndex(store = window.localStorage) {
  try {
    const raw = store.getItem(USERS_INDEX_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveUsersIndex(index, store = window.localStorage) {
  store.setItem(USERS_INDEX_KEY, JSON.stringify(index));
}

export function getRegisteredUserCount(store = window.localStorage) {
  return Object.keys(loadUsersIndex(store)).length;
}

export function hasLegacyUnencryptedData(store = window.localStorage) {
  try {
    return Boolean(store.getItem(LEGACY_STATE_KEY));
  } catch {
    return false;
  }
}

export function claimLegacyUnencryptedData(store = window.localStorage) {
  try {
    const raw = store.getItem(LEGACY_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    store.removeItem(LEGACY_STATE_KEY);
    return parsed;
  } catch {
    return null;
  }
}

export async function encryptVaultPayload(payloadObj, cryptoKey) {
  const c = getCryptoApi();
  const iv = randomBytes(12);
  const encoded = new TextEncoder().encode(JSON.stringify(payloadObj));
  const cipherBuf = await c.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, encoded);
  return JSON.stringify({
    v: 4,
    ivB64: bytesToB64(iv),
    cipherB64: bytesToB64(new Uint8Array(cipherBuf)),
  });
}

export async function decryptVaultPayload(rawVaultStr, cryptoKey) {
  const c = getCryptoApi();
  const parsed = JSON.parse(rawVaultStr);
  if (!parsed || !parsed.ivB64 || !parsed.cipherB64) {
    throw new Error('Corrupted encrypted vault.');
  }
  const iv = b64ToBytes(parsed.ivB64);
  const cipher = b64ToBytes(parsed.cipherB64);
  const plainBuf = await c.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, cipher);
  return JSON.parse(new TextDecoder().decode(plainBuf));
}

export async function saveUserVault(userId, stateObj, cryptoKey, store = window.localStorage) {
  if (!userId || !cryptoKey) throw new Error('Cannot save vault without an authenticated session.');
  const encrypted = await encryptVaultPayload(stateObj, cryptoKey);
  store.setItem(`${VAULT_PREFIX}${userId}`, encrypted);
  return true;
}

export async function loadUserVault(userId, cryptoKey, store = window.localStorage) {
  if (!userId || !cryptoKey) throw new Error('Authentication required to read user vault.');
  const raw = store.getItem(`${VAULT_PREFIX}${userId}`);
  if (!raw) return null;
  return decryptVaultPayload(raw, cryptoKey);
}

/**
 * Create a new isolated user account and encrypt their initial state vault.
 */
export async function registerUser({
  username,
  password,
  displayName,
  initialState,
  store = window.localStorage,
}) {
  const v = validateCredentialsInput(username, password);
  if (!v.ok) return { ok: false, reason: v.reason };

  const index = loadUsersIndex(store);
  if (index[v.usernameKey]) {
    return { ok: false, reason: 'That username is already registered on this device. Please sign in instead.' };
  }

  const userId = generateUserId();
  const saltBytes = randomBytes(16);
  const encSaltBytes = randomBytes(16);
  const authHashB64 = await deriveAuthHashB64(password, saltBytes);
  const cryptoKey = await deriveVaultKey(password, encSaltBytes);

  const cleanDisplay = String(displayName || '').trim() || username.trim();
  const stateWithProfile = {
    ...initialState,
    profile: {
      ...(initialState.profile || {}),
      userId,
      username: v.usernameKey,
      displayName: cleanDisplay,
      createdAt: new Date().toISOString(),
    },
  };

  await saveUserVault(userId, stateWithProfile, cryptoKey, store);

  index[v.usernameKey] = {
    userId,
    usernameKey: v.usernameKey,
    saltB64: bytesToB64(saltBytes),
    encSaltB64: bytesToB64(encSaltBytes),
    authHashB64,
    createdAt: new Date().toISOString(),
  };
  saveUsersIndex(index, store);

  return {
    ok: true,
    session: { userId, username: v.usernameKey, cryptoKey },
    state: stateWithProfile,
  };
}

/**
 * Authenticate a user and decrypt ONLY their isolated vault.
 */
export async function loginUser({ username, password, store = window.localStorage }) {
  const cleanUser = normalizeUsername(username);
  if (!cleanUser || !password) {
    return { ok: false, reason: 'Enter both username and password.' };
  }

  const tracker = failedAttemptTracker[cleanUser];
  if (tracker && tracker.lockedUntil && Date.now() < tracker.lockedUntil) {
    const secs = Math.ceil((tracker.lockedUntil - Date.now()) / 1000);
    return { ok: false, reason: `Too many failed attempts. Try again in ${secs}s.` };
  }

  const index = loadUsersIndex(store);
  const record = index[cleanUser];
  if (!record) {
    return { ok: false, reason: 'Invalid username or password.' };
  }

  const candidateHash = await deriveAuthHashB64(password, b64ToBytes(record.saltB64));
  if (!timingSafeEqualStr(candidateHash, record.authHashB64)) {
    const nextCount = (tracker?.count || 0) + 1;
    failedAttemptTracker[cleanUser] = {
      count: nextCount,
      lockedUntil: nextCount >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
    };
    return { ok: false, reason: 'Invalid username or password.' };
  }

  delete failedAttemptTracker[cleanUser];
  const cryptoKey = await deriveVaultKey(password, b64ToBytes(record.encSaltB64));
  const decryptedState = await loadUserVault(record.userId, cryptoKey, store);

  return {
    ok: true,
    session: { userId: record.userId, username: cleanUser, cryptoKey },
    state: decryptedState,
  };
}

/**
 * Change the currently logged-in user's password and re-encrypt ONLY their vault.
 */
export async function changeUserPassword({
  username,
  currentPassword,
  newPassword,
  currentState,
  store = window.localStorage,
}) {
  const check = validateCredentialsInput(username, newPassword);
  if (!check.ok) return { ok: false, reason: check.reason };

  const auth = await loginUser({ username, password: currentPassword, store });
  if (!auth.ok) return { ok: false, reason: 'Current password is incorrect.' };

  const index = loadUsersIndex(store);
  const record = index[check.usernameKey];
  const newSalt = randomBytes(16);
  const newEncSalt = randomBytes(16);
  const newHash = await deriveAuthHashB64(newPassword, newSalt);
  const newCryptoKey = await deriveVaultKey(newPassword, newEncSalt);

  await saveUserVault(record.userId, currentState, newCryptoKey, store);

  index[check.usernameKey] = {
    ...record,
    saltB64: bytesToB64(newSalt),
    encSaltB64: bytesToB64(newEncSalt),
    authHashB64: newHash,
    updatedAt: new Date().toISOString(),
  };
  saveUsersIndex(index, store);

  return {
    ok: true,
    session: { userId: record.userId, username: check.usernameKey, cryptoKey: newCryptoKey },
  };
}

/**
 * Permanently delete ONLY the currently authenticated user's account and encrypted vault.
 */
export async function deleteUserAccount({ username, password, store = window.localStorage }) {
  const auth = await loginUser({ username, password, store });
  if (!auth.ok) return { ok: false, reason: 'Password verification failed. Account was not deleted.' };

  const index = loadUsersIndex(store);
  const cleanUser = normalizeUsername(username);
  const record = index[cleanUser];
  if (record) {
    store.removeItem(`${VAULT_PREFIX}${record.userId}`);
    delete index[cleanUser];
    saveUsersIndex(index, store);
  }
  return { ok: true };
}

/**
 * Persist active tab session in sessionStorage (cleared automatically when tab/browser closes or on Logout).
 */
export async function persistTabSession(session, sessStore = window.sessionStorage) {
  try {
    if (!session || !session.cryptoKey) return;
    const c = getCryptoApi();
    const jwk = await c.subtle.exportKey('jwk', session.cryptoKey);
    sessStore.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({ userId: session.userId, username: session.username, jwk })
    );
  } catch {
    // ignore sessionStorage restrictions
  }
}

export async function restoreTabSession(sessStore = window.sessionStorage, localStore = window.localStorage) {
  try {
    const raw = sessStore.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.userId || !parsed.username || !parsed.jwk) return null;
    const index = loadUsersIndex(localStore);
    const rec = index[parsed.username];
    if (!rec || rec.userId !== parsed.userId) {
      sessStore.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    const c = getCryptoApi();
    const cryptoKey = await c.subtle.importKey('jwk', parsed.jwk, { name: 'AES-GCM', length: 256 }, true, [
      'encrypt',
      'decrypt',
    ]);
    const state = await loadUserVault(parsed.userId, cryptoKey, localStore);
    return {
      session: { userId: parsed.userId, username: parsed.username, cryptoKey },
      state,
    };
  } catch {
    try {
      sessStore.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    return null;
  }
}

export function clearTabSession(sessStore = window.sessionStorage) {
  try {
    sessStore.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
}
