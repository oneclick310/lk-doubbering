import crypto from 'node:crypto';
import { STORE_KEYS, storeGetJson, storeSetJson } from './_store.js';

const DEFAULT_ADMIN_USERNAME = String(process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
const DEFAULT_ADMIN_PASSWORD = String(process.env.ADMIN_PASSWORD || 'LK@admin2026');
const DEFAULT_TELEGRAM_URL = normalizeTelegramUrl(process.env.ADMIN_TELEGRAM_URL || '');

const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days (still re-checked live against deadline on every session check)
export const MIN_SESSION_EPOCH = 2; // Bumped on v0.0.12 to force-clear all previously connected devices

function getSigningSecret() {
  return String(
    process.env.AUTH_SECRET ||
      process.env.KV_REST_API_TOKEN ||
      process.env.UPSTASH_REDIS_REST_TOKEN ||
      `lk-doubbering-hmac-${DEFAULT_ADMIN_USERNAME}-${DEFAULT_ADMIN_PASSWORD}-2026`
  );
}

export function normalizeUsername(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');
}

export function isValidUsername(username) {
  return /^[a-z0-9._-]{3,32}$/.test(username);
}

export function normalizeTelegramUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^t\.me\//i.test(s)) return `https://${s}`;
  if (s.startsWith('@')) {
    const handle = s.slice(1).replace(/[^a-zA-Z0-9_]/g, '');
    return handle ? `https://t.me/${handle}` : '';
  }
  if (/^[a-zA-Z0-9_]{3,64}$/.test(s)) {
    return `https://t.me/${s}`;
  }
  return s;
}

export function hashPassword(password, saltHex = null) {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 32).toString('hex');
  return { salt, hash: derived };
}

export function verifyPassword(password, salt, expectedHash) {
  if (!salt || !expectedHash) return false;
  try {
    const derived = crypto.scryptSync(String(password), String(salt), 32);
    const expected = Buffer.from(String(expectedHash), 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function base64UrlEncode(buf) {
  return Buffer.from(buf)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(str) {
  const padded = String(str).replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64').toString('utf8');
}

export function signSessionToken({ username, role, passwordVersion = '', sessionEpoch = MIN_SESSION_EPOCH }) {
  const nowSec = Math.floor(Date.now() / 1000);
  const safeRole = role === 'admin' ? 'admin' : role === 'demo' ? 'demo' : 'user';
  const safeEpoch = Math.max(MIN_SESSION_EPOCH, Number(sessionEpoch) || MIN_SESSION_EPOCH);
  const payload = {
    u: normalizeUsername(username),
    r: safeRole,
    pv: String(passwordVersion || '').slice(0, 12),
    ep: safeEpoch,
    iat: nowSec,
    exp: nowSec + TOKEN_TTL_SECONDS,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest();
  return `${encoded}.${base64UrlEncode(sig)}`;
}

export function verifySessionToken(token) {
  const raw = String(token || '').trim();
  const dotIdx = raw.indexOf('.');
  if (dotIdx <= 0) return null;

  const encoded = raw.slice(0, dotIdx);
  const sigPart = raw.slice(dotIdx + 1);
  if (!encoded || !sigPart) return null;

  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', getSigningSecret()).update(encoded).digest()
  );

  const a = Buffer.from(sigPart);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(base64UrlDecode(encoded));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!payload || !payload.u || !payload.exp || payload.exp < nowSec) return null;
    return payload;
  } catch {
    return null;
  }
}

export function extractBearerToken(req) {
  const authHeader = String(req.headers?.authorization || req.headers?.Authorization || '').trim();
  if (/^Bearer\s+/i.test(authHeader)) {
    return authHeader.replace(/^Bearer\s+/i, '').trim();
  }
  return '';
}

export function computeDeadlineInfo(expiresAt, nowMs = Date.now()) {
  if (!expiresAt) {
    return {
      expiresAt: null,
      expired: false,
      lifetime: true,
      msLeft: null,
      daysLeft: null,
      hoursLeft: null,
      minutesLeft: null,
      secondsLeft: null,
    };
  }

  const expMs = Date.parse(expiresAt);
  if (!Number.isFinite(expMs)) {
    return {
      expiresAt: null,
      expired: false,
      lifetime: true,
      msLeft: null,
      daysLeft: null,
      hoursLeft: null,
      minutesLeft: null,
      secondsLeft: null,
    };
  }

  const msLeft = expMs - nowMs;
  const expired = msLeft <= 0;
  const secondsLeft = expired ? 0 : Math.ceil(msLeft / 1000);
  const minutesLeft = expired ? 0 : Math.ceil(msLeft / (1000 * 60));
  const hoursLeft = expired ? 0 : Math.ceil(msLeft / (1000 * 60 * 60));
  const daysLeft = expired ? 0 : Math.ceil(msLeft / (1000 * 60 * 60 * 24));

  return {
    expiresAt: new Date(expMs).toISOString(),
    expired,
    lifetime: false,
    msLeft: Math.max(0, msLeft),
    daysLeft,
    hoursLeft,
    minutesLeft,
    secondsLeft,
  };
}

export function addDurationToMs(baseMs, value, unit) {
  const v = Number(value);
  if (!Number.isFinite(v) || v <= 0) return null;
  const u = String(unit || 'days').trim().toLowerCase();
  if (u === 'second' || u === 'seconds' || u === 'sec' || u === 's') {
    return baseMs + v * 1000;
  }
  if (u === 'minute' || u === 'minutes' || u === 'min') {
    return baseMs + v * 60 * 1000;
  }
  if (u === 'hour' || u === 'hours' || u === 'h') {
    return baseMs + v * 60 * 60 * 1000;
  }
  if (u === 'month' || u === 'months' || u === 'mo') {
    const d = new Date(baseMs);
    const whole = Math.floor(v);
    const frac = v - whole;
    d.setMonth(d.getMonth() + whole);
    if (frac > 0) d.setTime(d.getTime() + frac * 30 * 24 * 60 * 60 * 1000);
    return d.getTime();
  }
  if (u === 'year' || u === 'years' || u === 'y') {
    const d = new Date(baseMs);
    const whole = Math.floor(v);
    const frac = v - whole;
    d.setFullYear(d.getFullYear() + whole);
    if (frac > 0) d.setTime(d.getTime() + frac * 365 * 24 * 60 * 60 * 1000);
    return d.getTime();
  }
  // default: days
  return baseMs + v * 24 * 60 * 60 * 1000;
}

/**
 * Parse admin-supplied deadline input:
 * - durationValue + durationUnit ("seconds" | "minutes" | "hours" | "days" | "months" | "years") -> now + duration
 * - "YYYY-MM-DDTHH:mm(:ss)" -> exact Cambodia time (+07:00)
 * - "YYYY-MM-DD" -> end of that day in Cambodia time (UTC+7: 23:59:59+07:00)
 * - Full ISO string -> validated ISO string
 * - durationDays (number > 0) -> now + N days
 * - null / "" / "lifetime" -> null (no expiration)
 */
export function parseDeadlineInput(expiresAtInput, durationDaysInput, durationValueInput, durationUnitInput) {
  if (expiresAtInput === 'lifetime' || expiresAtInput === null) {
    return null;
  }

  const durVal = Number(durationValueInput);
  if (Number.isFinite(durVal) && durVal > 0 && durationUnitInput) {
    const targetMs = addDurationToMs(Date.now(), durVal, durationUnitInput);
    if (Number.isFinite(targetMs)) return new Date(targetMs).toISOString();
  }

  const rawStr = String(expiresAtInput || '').trim();
  if (rawStr) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(rawStr)) {
      const parsed = Date.parse(`${rawStr}T23:59:59+07:00`);
      if (Number.isFinite(parsed)) return new Date(parsed).toISOString();
    }
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(rawStr)) {
      const withSec = rawStr.length === 16 ? `${rawStr}:00` : rawStr;
      const parsed = Date.parse(`${withSec}+07:00`);
      if (Number.isFinite(parsed)) return new Date(parsed).toISOString();
    }
    const parsed = Date.parse(rawStr);
    if (Number.isFinite(parsed)) return new Date(parsed).toISOString();
  }

  const days = Number(durationDaysInput);
  if (Number.isFinite(days) && days > 0) {
    return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
  }

  return null;
}

export async function getAdminRecord() {
  const stored = await storeGetJson(STORE_KEYS.ADMIN, null);
  if (stored && stored.username && stored.passwordHash && stored.salt) {
    return stored;
  }
  const { salt, hash } = hashPassword(DEFAULT_ADMIN_PASSWORD, 'lk-default-admin-salt-2026');
  return {
    username: DEFAULT_ADMIN_USERNAME,
    passwordHash: hash,
    salt,
    isDefault: true,
    updatedAt: null,
  };
}

export async function saveAdminPassword(newPassword) {
  const current = await getAdminRecord();
  const { salt, hash } = hashPassword(newPassword);
  const updated = {
    username: current.username || DEFAULT_ADMIN_USERNAME,
    passwordHash: hash,
    salt,
    isDefault: false,
    updatedAt: new Date().toISOString(),
  };
  await storeSetJson(STORE_KEYS.ADMIN, updated);
  return updated;
}

export async function getUsersMap() {
  const map = await storeGetJson(STORE_KEYS.USERS, {});
  return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
}

export async function saveUsersMap(usersMap) {
  await storeSetJson(STORE_KEYS.USERS, usersMap);
}

export async function getAppConfig() {
  const stored = await storeGetJson(STORE_KEYS.CONFIG, null);
  return {
    adminTelegramUrl: normalizeTelegramUrl(stored?.adminTelegramUrl ?? DEFAULT_TELEGRAM_URL),
    adminContactLabel: String(stored?.adminContactLabel || 'ឆាតទៅ Admin (Telegram)').trim(),
    sessionEpoch: Math.max(MIN_SESSION_EPOCH, Number(stored?.sessionEpoch || 0)),
    updatedAt: stored?.updatedAt || null,
  };
}

export async function saveAppConfig(patch) {
  const current = await getAppConfig();
  const next = {
    adminTelegramUrl:
      patch.adminTelegramUrl !== undefined
        ? normalizeTelegramUrl(patch.adminTelegramUrl)
        : current.adminTelegramUrl,
    adminContactLabel:
      patch.adminContactLabel !== undefined
        ? String(patch.adminContactLabel || 'ឆាតទៅ Admin (Telegram)').trim()
        : current.adminContactLabel,
    sessionEpoch:
      patch.sessionEpoch !== undefined
        ? Math.max(MIN_SESSION_EPOCH, Number(patch.sessionEpoch) || MIN_SESSION_EPOCH)
        : current.sessionEpoch,
    updatedAt: new Date().toISOString(),
  };
  await storeSetJson(STORE_KEYS.CONFIG, next);
  return next;
}

export async function getDemosMap() {
  const map = await storeGetJson(STORE_KEYS.DEMOS, {});
  return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
}

export async function saveDemosMap(demosMap) {
  await storeSetJson(STORE_KEYS.DEMOS, demosMap);
}

export function sanitizeUserForClient(userObj, nowMs = Date.now()) {
  const dl = computeDeadlineInfo(userObj.expiresAt, nowMs);
  return {
    username: userObj.username,
    role: userObj.role || 'user',
    active: userObj.active !== false,
    note: userObj.note || '',
    createdAt: userObj.createdAt || null,
    updatedAt: userObj.updatedAt || null,
    lastLoginAt: userObj.lastLoginAt || null,
    expiresAt: dl.expiresAt,
    expired: dl.expired,
    lifetime: dl.lifetime,
    daysLeft: dl.daysLeft,
    hoursLeft: dl.hoursLeft,
    minutesLeft: dl.minutesLeft,
    secondsLeft: dl.secondsLeft,
    msLeft: dl.msLeft,
  };
}

export function setApiHeaders(res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

export function sendJson(res, statusCode, data) {
  setApiHeaders(res);
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

export async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
      return req.body;
    }
    const text = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : String(req.body);
    return text.trim() ? JSON.parse(text) : {};
  }

  return await new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 512 * 1024) {
        reject(new Error('Request body too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

export async function authenticateRequest(req) {
  const token = extractBearerToken(req);
  if (!token) {
    return { ok: false, status: 401, code: 'NO_TOKEN', error: 'សូមចូលប្រើប្រាស់ជាមុនសិន (Login required)។' };
  }

  const payload = verifySessionToken(token);
  if (!payload) {
    return { ok: false, status: 401, code: 'INVALID_TOKEN', error: 'សម័យចូលប្រើប្រាស់មិនត្រឹមត្រូវ ឬផុតកំណត់ សូម Login ម្តងទៀត។' };
  }

  const appConfig = await getAppConfig();
  const activeEpoch = Math.max(MIN_SESSION_EPOCH, Number(appConfig?.sessionEpoch || 0));
  if (Number(payload.ep || 0) < activeEpoch) {
    return {
      ok: false,
      status: 401,
      code: 'SESSION_CLEARED',
      error: 'ឧបករណ៍ទាំងអស់ត្រូវបាន Clear ដោយប្រព័ន្ធ (v0.0.12)។ សូម Login ចូលម្តងទៀត។',
    };
  }

  const nowMs = Date.now();

  if (payload.r === 'admin') {
    const adminRec = await getAdminRecord();
    if (normalizeUsername(adminRec.username) !== payload.u) {
      return { ok: false, status: 401, code: 'INVALID_TOKEN', error: 'គណនី Admin មិនត្រឹមត្រូវ។' };
    }
    if (payload.pv && String(adminRec.passwordHash || '').slice(0, 12) !== payload.pv) {
      return { ok: false, status: 401, code: 'PASSWORD_CHANGED', error: 'ពាក្យសម្ងាត់ Admin ត្រូវបានប្ដូរ សូម Login ម្តងទៀត។' };
    }
    return {
      ok: true,
      role: 'admin',
      user: {
        username: adminRec.username,
        role: 'admin',
        active: true,
        note: 'Administrator',
        createdAt: null,
        expiresAt: null,
        expired: false,
        lifetime: true,
        daysLeft: null,
        hoursLeft: null,
        minutesLeft: null,
        secondsLeft: null,
        msLeft: null,
      },
    };
  }

  if (payload.r === 'demo') {
    const demos = await getDemosMap();
    const demoRec = demos[payload.u];
    if (!demoRec) {
      return {
        ok: false,
        status: 401,
        code: 'EXPIRED',
        error: 'ការប្រើប្រាស់ Demo រយៈពេល ១ ថ្ងៃបានផុតកំណត់ហើយ។ សូមឆាតទៅ Admin ដើម្បីទទួលបានគណនី។',
      };
    }
    if (demoRec.active === false) {
      return {
        ok: false,
        status: 403,
        code: 'DISABLED',
        error: 'គណនី Demo នេះត្រូវបានផ្អាកដោយ Admin។ សូមឆាតទៅ Admin ដើម្បីទទួលបានគណនី Pro។',
      };
    }
    const sanitized = sanitizeUserForClient(
      {
        ...demoRec,
        username: 'Demo (១ ថ្ងៃ)',
        role: 'demo',
        active: true,
      },
      nowMs
    );
    if (sanitized.expired) {
      return {
        ok: false,
        status: 403,
        code: 'EXPIRED',
        error: 'ការប្រើប្រាស់ Demo រយៈពេល ១ ថ្ងៃរបស់អ្នកបានផុតកំណត់ហើយ! សូមឆាតទៅ Admin ដើម្បីទទួលបាន Username & Password។',
        user: sanitized,
      };
    }
    return { ok: true, role: 'demo', user: sanitized };
  }

  const users = await getUsersMap();
  const userRec = users[payload.u];
  if (!userRec) {
    return { ok: false, status: 401, code: 'USER_DELETED', error: 'គណនីនេះត្រូវបានលុប ឬមិនមានក្នុងប្រព័ន្ធទេ។' };
  }

  if (userRec.active === false) {
    return {
      ok: false,
      status: 403,
      code: 'DISABLED',
      error: 'គណនីរបស់អ្នកត្រូវបានផ្អាកបណ្ដោះអាសន្ន។ សូមឆាតទៅ Admin ដើម្បីពិនិត្យ។',
    };
  }

  if (payload.pv && String(userRec.passwordHash || '').slice(0, 12) !== payload.pv) {
    return {
      ok: false,
      status: 401,
      code: 'PASSWORD_CHANGED',
      error: 'ពាក្យសម្ងាត់ត្រូវបានកែប្រែដោយ Admin សូម Login ដោយប្រើពាក្យសម្ងាត់ថ្មី។',
    };
  }

  const sanitized = sanitizeUserForClient(userRec, nowMs);
  if (sanitized.expired) {
    return {
      ok: false,
      status: 403,
      code: 'EXPIRED',
      error: 'គណនីរបស់អ្នកបានផុតកំណត់ប្រើប្រាស់ (Expired) ហើយ។ សូមឆាតទៅ Admin ដើម្បីបន្តសុពលភាព។',
      user: sanitized,
    };
  }

  return { ok: true, role: 'user', user: sanitized };
}
