import {
  addDurationToMs,
  authenticateRequest,
  getAdminRecord,
  getAppConfig,
  getDemosMap,
  getUsersMap,
  hashPassword,
  isValidUsername,
  normalizeUsername,
  parseDeadlineInput,
  readJsonBody,
  sanitizeUserForClient,
  saveAdminPassword,
  saveAppConfig,
  saveDemosMap,
  saveUsersMap,
  sendJson,
  setApiHeaders,
  signSessionToken,
} from './_auth.js';
import { getStorageMode, isPersistentStorageConfigured } from './_store.js';

function listAllAccounts(usersMap, demosMap = {}, adminRec = null) {
  const nowMs = Date.now();
  const proUsers = Object.values(usersMap || {}).map((u) => ({
    ...sanitizeUserForClient(u, nowMs),
    plan: 'Pro',
  }));

  const demoUsers = Object.entries(demosMap || {}).map(([demoKey, rec]) => {
    const shortTag = String(demoKey || '').replace(/^demo_/, '').slice(0, 6);
    const sanitized = sanitizeUserForClient(
      {
        ...rec,
        username: demoKey,
        role: 'demo',
      },
      nowMs
    );
    return {
      ...sanitized,
      displayName: shortTag ? `Demo_${shortTag}` : 'Demo',
      role: 'demo',
      plan: 'Demo',
      isDemo: true,
    };
  });

  const combined = [...proUsers, ...demoUsers].sort((a, b) => {
    const ta = Date.parse(a.createdAt || '') || 0;
    const tb = Date.parse(b.createdAt || '') || 0;
    return tb - ta;
  });

  if (adminRec && adminRec.username) {
    combined.unshift({
      username: adminRec.username,
      displayName: adminRec.username,
      role: 'admin',
      plan: 'Pro',
      active: true,
      note: 'Administrator',
      createdAt: null,
      updatedAt: adminRec.updatedAt || null,
      lastLoginAt: null,
      expiresAt: null,
      expired: false,
      lifetime: true,
      daysLeft: null,
      hoursLeft: null,
      minutesLeft: null,
      secondsLeft: null,
      msLeft: null,
      isAdmin: true,
    });
  }

  return combined;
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
      const [usersMap, demosMap, config, adminRec] = await Promise.all([
        getUsersMap(),
        getDemosMap(),
        getAppConfig(),
        getAdminRecord(),
      ]);
      sendJson(res, 200, {
        ok: true,
        users: listAllAccounts(usersMap, demosMap, adminRec),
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

        const [adminRec, usersMap, demosMap] = await Promise.all([
          getAdminRecord(),
          getUsersMap(),
          getDemosMap(),
        ]);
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
          user: { ...sanitizeUserForClient(usersMap[username]), plan: 'Pro' },
          users: listAllAccounts(usersMap, demosMap, adminRec),
          storageMode,
          storageConfigured,
        });
        return;
      }

      if (action === 'update_user') {
        const username = normalizeUsername(body.username);
        const [adminRec, usersMap, demosMap] = await Promise.all([
          getAdminRecord(),
          getUsersMap(),
          getDemosMap(),
        ]);

        // Handle Demo account toggle/update if target is in demosMap
        if (!usersMap[username] && demosMap[username]) {
          const demoRec = demosMap[username];
          if (typeof body.active === 'boolean') demoRec.active = body.active;
          if (typeof body.note === 'string') demoRec.note = body.note.trim().slice(0, 160);
          demoRec.updatedAt = new Date().toISOString();
          demosMap[username] = demoRec;
          await saveDemosMap(demosMap);
          sendJson(res, 200, {
            ok: true,
            user: { ...sanitizeUserForClient({ ...demoRec, username, role: 'demo' }), plan: 'Demo', isDemo: true },
            users: listAllAccounts(usersMap, demosMap, adminRec),
            storageMode,
            storageConfigured,
          });
          return;
        }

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
          user: { ...sanitizeUserForClient(userRec), plan: 'Pro' },
          users: listAllAccounts(usersMap, demosMap, adminRec),
          storageMode,
          storageConfigured,
        });
        return;
      }

      if (action === 'delete_user') {
        const username = normalizeUsername(body.username);
        const [adminRec, usersMap, demosMap] = await Promise.all([
          getAdminRecord(),
          getUsersMap(),
          getDemosMap(),
        ]);

        if (demosMap[username]) {
          delete demosMap[username];
          await saveDemosMap(demosMap);
          sendJson(res, 200, {
            ok: true,
            users: listAllAccounts(usersMap, demosMap, adminRec),
            storageMode,
            storageConfigured,
          });
          return;
        }

        if (!usersMap[username]) {
          sendJson(res, 404, { ok: false, error: `រកមិនឃើញគណនី "${username}" ទេ។` });
          return;
        }
        delete usersMap[username];
        await saveUsersMap(usersMap);

        sendJson(res, 200, {
          ok: true,
          users: listAllAccounts(usersMap, demosMap, adminRec),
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
        const curConfig = await getAppConfig();
        const newToken = signSessionToken({
          username: updatedAdmin.username,
          role: 'admin',
          passwordVersion: updatedAdmin.passwordHash,
          sessionEpoch: curConfig.sessionEpoch,
        });

        sendJson(res, 200, {
          ok: true,
          token: newToken,
          storageMode,
          storageConfigured,
        });
        return;
      }

      if (action === 'clear_all_devices') {
        const [curConfig, adminRec, usersMap] = await Promise.all([
          getAppConfig(),
          getAdminRecord(),
          getUsersMap(),
        ]);
        const nextEpoch = Math.max(2, Number(curConfig.sessionEpoch || 2)) + 1;
        await saveAppConfig({ sessionEpoch: nextEpoch });
        await saveDemosMap({});

        sendJson(res, 200, {
          ok: true,
          sessionEpoch: nextEpoch,
          users: listAllAccounts(usersMap, {}, adminRec),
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
