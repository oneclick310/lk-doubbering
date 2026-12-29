import {
  addDurationToMs,
  authenticateRequest,
  getAdminRecord,
  getAppConfig,
  getUsersMap,
  hashPassword,
  isValidUsername,
  normalizeUsername,
  parseDeadlineInput,
  readJsonBody,
  sanitizeUserForClient,
  saveAdminPassword,
  saveAppConfig,
  saveUsersMap,
  sendJson,
  setApiHeaders,
  signSessionToken,
} from './_auth.js';
import { getStorageMode, isPersistentStorageConfigured } from './_store.js';

function listSanitizedUsers(usersMap) {
  const nowMs = Date.now();
  return Object.values(usersMap)
    .map((u) => sanitizeUserForClient(u, nowMs))
    .sort((a, b) => {
      const ta = Date.parse(a.createdAt || '') || 0;
      const tb = Date.parse(b.createdAt || '') || 0;
      return tb - ta;
    });
}

export default async function handler(req, res) {
  setApiHeaders(res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    const auth = await authenticateRequest(req);
    if (!auth.ok) {
      sendJson(res, auth.status, { ok: false, code: auth.code, error: auth.error });
      return;
    }
    if (auth.role !== 'admin') {
      sendJson(res, 403, { ok: false, code: 'FORBIDDEN', error: 'មុខងារនេះសម្រាប់តែ Admin ប៉ុណ្ណោះ។' });
      return;
    }

    const storageMode = getStorageMode();
    const storageConfigured = isPersistentStorageConfigured();

    if (req.method === 'GET') {
      const [usersMap, config, adminRec] = await Promise.all([
        getUsersMap(),
        getAppConfig(),
        getAdminRecord(),
      ]);
      sendJson(res, 200, {
        ok: true,
        users: listSanitizedUsers(usersMap),
        config,
        adminUsername: adminRec.username,
        storageMode,
        storageConfigured,
        serverNow: new Date().toISOString(),
      });
      return;
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const action = String(body.action || '').trim().toLowerCase();

      if (action === 'create_user') {
        const username = normalizeUsername(body.username);
        const password = String(body.password || '').trim();
        const note = String(body.note || '').trim().slice(0, 160);

        if (!isValidUsername(username)) {
          sendJson(res, 400, {
            ok: false,
            error: 'Username ត្រូវមាន 3 ដល់ 32 តួអក្សរ (ប្រើតែ a-z, 0-9, ., _, -)។',
          });
          return;
        }
        if (password.length < 4) {
          sendJson(res, 400, {
            ok: false,
            error: 'Password ត្រូវមានយ៉ាងតិច 4 តួអក្សរ។',
          });
          return;
        }

        const [adminRec, usersMap] = await Promise.all([getAdminRecord(), getUsersMap()]);
        if (username === normalizeUsername(adminRec.username)) {
          sendJson(res, 400, {
            ok: false,
            error: 'មិនអាចប្រើឈ្មោះដូចគណនី Admin បានទេ។',
          });
          return;
        }
        if (usersMap[username]) {
          sendJson(res, 409, {
            ok: false,
            error: `Username "${username}" មានរួចហើយ! សូមជ្រើសរើសឈ្មោះផ្សេង។`,
          });
          return;
        }

        const expiresAt = parseDeadlineInput(
          body.expiresAt,
          body.durationDays,
          body.durationValue,
          body.durationUnit
        );
        const { salt, hash } = hashPassword(password);
        const nowIso = new Date().toISOString();

        usersMap[username] = {
          username,
          passwordHash: hash,
          salt,
          role: 'user',
          active: true,
          note,
          expiresAt,
          createdAt: nowIso,
          updatedAt: nowIso,
          lastLoginAt: null,
        };
        await saveUsersMap(usersMap);

        sendJson(res, 200, {
          ok: true,
          user: sanitizeUserForClient(usersMap[username]),
          users: listSanitizedUsers(usersMap),
          storageMode,
          storageConfigured,
        });
        return;
      }

      if (action === 'update_user') {
        const username = normalizeUsername(body.username);
        const usersMap = await getUsersMap();
        const userRec = usersMap[username];
        if (!userRec) {
          sendJson(res, 404, { ok: false, error: `រកមិនឃើញគណនី "${username}" ទេ។` });
          return;
        }

        if (typeof body.password === 'string' && body.password.trim().length > 0) {
          const newPass = body.password.trim();
          if (newPass.length < 4) {
            sendJson(res, 400, { ok: false, error: 'Password ថ្មីត្រូវមានយ៉ាងតិច 4 តួអក្សរ។' });
            return;
          }
          const { salt, hash } = hashPassword(newPass);
          userRec.salt = salt;
          userRec.passwordHash = hash;
        }

        if (typeof body.active === 'boolean') {
          userRec.active = body.active;
        }

        if (typeof body.note === 'string') {
          userRec.note = body.note.trim().slice(0, 160);
        }

        const extendVal = Number(body.extendValue);
        const extendDays = Number(body.extendDays);
        if (Number.isFinite(extendVal) && extendVal > 0 && body.extendUnit) {
          const baseMs = Math.max(Date.now(), Date.parse(userRec.expiresAt || '') || 0);
          const nextMs = addDurationToMs(baseMs, extendVal, body.extendUnit);
          if (Number.isFinite(nextMs)) userRec.expiresAt = new Date(nextMs).toISOString();
        } else if (Number.isFinite(extendDays) && extendDays > 0) {
          const baseMs = Math.max(Date.now(), Date.parse(userRec.expiresAt || '') || 0);
          userRec.expiresAt = new Date(baseMs + extendDays * 24 * 60 * 60 * 1000).toISOString();
        } else if (
          body.expiresAt !== undefined ||
          body.durationDays !== undefined ||
          body.durationValue !== undefined
        ) {
          userRec.expiresAt = parseDeadlineInput(
            body.expiresAt,
            body.durationDays,
            body.durationValue,
            body.durationUnit
          );
        }

        userRec.updatedAt = new Date().toISOString();
        usersMap[username] = userRec;
        await saveUsersMap(usersMap);

        sendJson(res, 200, {
          ok: true,
          user: sanitizeUserForClient(userRec),
          users: listSanitizedUsers(usersMap),
          storageMode,
          storageConfigured,
        });
        return;
      }

      if (action === 'delete_user') {
        const username = normalizeUsername(body.username);
        const usersMap = await getUsersMap();
        if (!usersMap[username]) {
          sendJson(res, 404, { ok: false, error: `រកមិនឃើញគណនី "${username}" ទេ។` });
          return;
        }
        delete usersMap[username];
        await saveUsersMap(usersMap);

        sendJson(res, 200, {
          ok: true,
          users: listSanitizedUsers(usersMap),
          storageMode,
          storageConfigured,
        });
        return;
      }

      if (action === 'update_config') {
        const nextConfig = await saveAppConfig({
          adminTelegramUrl: body.adminTelegramUrl,
          adminContactLabel: body.adminContactLabel,
        });
        sendJson(res, 200, {
          ok: true,
          config: nextConfig,
          storageMode,
          storageConfigured,
        });
        return;
      }

      if (action === 'change_admin_password') {
        const newPassword = String(body.newPassword || '').trim();
        if (newPassword.length < 4) {
          sendJson(res, 400, {
            ok: false,
            error: 'Password ថ្មីរបស់ Admin ត្រូវមានយ៉ាងតិច 4 តួអក្សរ។',
          });
          return;
        }

        const updatedAdmin = await saveAdminPassword(newPassword);
        const newToken = signSessionToken({
          username: updatedAdmin.username,
          role: 'admin',
          passwordVersion: updatedAdmin.passwordHash,
        });

        sendJson(res, 200, {
          ok: true,
          token: newToken,
          storageMode,
          storageConfigured,
        });
        return;
      }

      sendJson(res, 400, { ok: false, error: 'Unsupported admin action' });
      return;
    }

    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('[api/admin]', err);
    sendJson(res, 500, {
      ok: false,
      error: `មានបញ្ហាប្រព័ន្ធ Admin: ${err?.message || 'Unknown error'}`,
    });
  }
}
