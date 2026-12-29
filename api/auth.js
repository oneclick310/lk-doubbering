import {
  authenticateRequest,
  getAdminRecord,
  getAppConfig,
  getUsersMap,
  normalizeUsername,
  readJsonBody,
  sanitizeUserForClient,
  saveUsersMap,
  sendJson,
  setApiHeaders,
  signSessionToken,
  verifyPassword,
} from './_auth.js';
import { getStorageMode, isPersistentStorageConfigured } from './_store.js';

export default async function handler(req, res) {
  setApiHeaders(res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const url = new URL(req.url || '/', 'http://localhost');
  const queryAction = String(url.searchParams.get('action') || '').trim().toLowerCase();

  try {
    if (req.method === 'GET') {
      const config = await getAppConfig();
      const meta = {
        telegramUrl: config.adminTelegramUrl,
        contactLabel: config.adminContactLabel,
        storageMode: getStorageMode(),
        storageConfigured: isPersistentStorageConfigured(),
        serverNow: new Date().toISOString(),
      };

      if (queryAction === 'config' || !queryAction) {
        sendJson(res, 200, { ok: true, ...meta });
        return;
      }

      if (queryAction === 'me') {
        const auth = await authenticateRequest(req);
        if (!auth.ok) {
          sendJson(res, auth.status, {
            ok: false,
            code: auth.code,
            error: auth.error,
            user: auth.user || null,
            ...meta,
          });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          user: auth.user,
          ...meta,
        });
        return;
      }

      sendJson(res, 400, { ok: false, error: 'Unsupported action' });
      return;
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const action = String(body.action || queryAction || 'login').trim().toLowerCase();

      if (action !== 'login') {
        sendJson(res, 400, { ok: false, error: 'Unsupported action' });
        return;
      }

      const username = normalizeUsername(body.username);
      const password = String(body.password || '');

      if (!username || !password) {
        sendJson(res, 400, {
          ok: false,
          code: 'MISSING_FIELDS',
          error: 'សូមបញ្ចូល Username និង Password ជាមុនសិន។',
        });
        return;
      }

      const config = await getAppConfig();
      const meta = {
        telegramUrl: config.adminTelegramUrl,
        contactLabel: config.adminContactLabel,
        storageMode: getStorageMode(),
        storageConfigured: isPersistentStorageConfigured(),
        serverNow: new Date().toISOString(),
      };

      // 1. Check Admin account first
      const adminRec = await getAdminRecord();
      if (username === normalizeUsername(adminRec.username)) {
        if (!verifyPassword(password, adminRec.salt, adminRec.passwordHash)) {
          sendJson(res, 401, {
            ok: false,
            code: 'WRONG_CREDENTIALS',
            error: 'Username ឬ Password មិនត្រឹមត្រូវទេ។',
            ...meta,
          });
          return;
        }

        const token = signSessionToken({
          username: adminRec.username,
          role: 'admin',
          passwordVersion: adminRec.passwordHash,
        });

        sendJson(res, 200, {
          ok: true,
          token,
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
            msLeft: null,
          },
          ...meta,
        });
        return;
      }

      // 2. Check User accounts
      const users = await getUsersMap();
      const userRec = users[username];
      if (!userRec || !verifyPassword(password, userRec.salt, userRec.passwordHash)) {
        sendJson(res, 401, {
          ok: false,
          code: 'WRONG_CREDENTIALS',
          error: 'Username ឬ Password មិនត្រឹមត្រូវទេ។ ប្រសិនបើមិនទាន់មានគណនី សូមឆាតទៅ Admin។',
          ...meta,
        });
        return;
      }

      if (userRec.active === false) {
        sendJson(res, 403, {
          ok: false,
          code: 'DISABLED',
          error: 'គណនីរបស់អ្នកត្រូវបានផ្អាកបណ្ដោះអាសន្ន។ សូមឆាតទៅ Admin ដើម្បីពិនិត្យ។',
          ...meta,
        });
        return;
      }

      const nowMs = Date.now();
      const sanitized = sanitizeUserForClient(userRec, nowMs);
      if (sanitized.expired) {
        sendJson(res, 403, {
          ok: false,
          code: 'EXPIRED',
          error: 'គណនីរបស់អ្នកបានផុតកំណត់ប្រើប្រាស់ (Expired) ហើយ។ សូមឆាតទៅ Admin ដើម្បីបន្តសុពលភាព។',
          user: sanitized,
          ...meta,
        });
        return;
      }

      // Update lastLoginAt (best-effort)
      try {
        userRec.lastLoginAt = new Date(nowMs).toISOString();
        users[username] = userRec;
        await saveUsersMap(users);
      } catch {
        // Non-fatal
      }

      const token = signSessionToken({
        username: userRec.username,
        role: 'user',
        passwordVersion: userRec.passwordHash,
      });

      sendJson(res, 200, {
        ok: true,
        token,
        user: sanitizeUserForClient(userRec, nowMs),
        ...meta,
      });
      return;
    }

    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('[api/auth]', err);
    sendJson(res, 500, {
      ok: false,
      error: `មានបញ្ហាប្រព័ន្ធ Auth: ${err?.message || 'Unknown error'}`,
    });
  }
}
