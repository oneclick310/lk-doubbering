/**
 * LK Doubbering — Authentication Gate, Usage Deadline & Admin Panel Controller
 * Works seamlessly on Website (Vercel) and Android APK WebView.
 */

const TOKEN_STORAGE_KEY = 'lk_doubbering_auth_token_v1';
const USER_CACHE_KEY = 'lk_doubbering_auth_user_v1';
const CHECK_INTERVAL_MS = 5 * 60 * 1000; // Re-verify live deadline every 5 min

const $ = (id) => document.getElementById(id);

function showAuthToast(message, isError = false) {
  const container = $('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'toast-error' : ''}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function openExternalLink(url) {
  const cleanUrl = String(url || '').trim();
  if (!cleanUrl) return false;
  try {
    if (window.AndroidBridge && typeof window.AndroidBridge.openExternalUrl === 'function') {
      window.AndroidBridge.openExternalUrl(cleanUrl);
      return true;
    }
  } catch {
    // Fallback to window.open
  }
  const win = window.open(cleanUrl, '_blank', 'noopener,noreferrer');
  if (!win) {
    window.location.href = cleanUrl;
  }
  return true;
}

function formatDateKh(isoStr, includeTime = true) {
  if (!isoStr) return 'គ្មានកំណត់ (Lifetime)';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '—';
  try {
    const opts = {
      timeZone: 'Asia/Phnom_Penh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      ...(includeTime ? { hour: '2-digit', minute: '2-digit', hour12: false } : {}),
    };
    return new Intl.DateTimeFormat('en-GB', opts).format(d).replace(',', ' ·');
  } catch {
    return d.toISOString().slice(0, includeTime ? 16 : 10).replace('T', ' ');
  }
}

function toCambodiaDateTimeLocalValue(dateObj) {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Phnom_Penh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(dateObj);
    const get = (type) => parts.find((p) => p.type === type)?.value || '00';
    const hh = get('hour') === '24' ? '00' : get('hour');
    return `${get('year')}-${get('month')}-${get('day')}T${hh}:${get('minute')}`;
  } catch {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    const hh = String(dateObj.getHours()).padStart(2, '0');
    const mm = String(dateObj.getMinutes()).padStart(2, '0');
    return `${y}-${m}-${d}T${hh}:${mm}`;
  }
}

function addDurationToDate(value, unit, baseMs = Date.now()) {
  const v = Number(value);
  if (!Number.isFinite(v) || v <= 0) return null;
  const u = String(unit || 'days').toLowerCase();
  if (u === 'hours') {
    return new Date(baseMs + v * 60 * 60 * 1000);
  }
  if (u === 'months') {
    const d = new Date(baseMs);
    const whole = Math.floor(v);
    const frac = v - whole;
    d.setMonth(d.getMonth() + whole);
    if (frac > 0) d.setTime(d.getTime() + frac * 30 * 24 * 60 * 60 * 1000);
    return d;
  }
  return new Date(baseMs + v * 24 * 60 * 60 * 1000);
}

function isoToDateTimeLocalValue(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '';
  return toCambodiaDateTimeLocalValue(d);
}

function formatRemainingKh(userObj) {
  if (!userObj || userObj.lifetime || !userObj.expiresAt) return '∞ គ្មានកំណត់';
  if (userObj.expired) return 'ផុតកំណត់ហើយ';
  const msLeft = Number(userObj.msLeft ?? Math.max(0, Date.parse(userObj.expiresAt) - Date.now()));
  const totalMins = Math.max(1, Math.ceil(msLeft / (1000 * 60)));
  if (totalMins < 60) {
    return `នៅសល់ ${totalMins} នាទី`;
  }
  const totalHours = Math.floor(totalMins / 60);
  const remMins = totalMins % 60;
  if (totalHours < 24) {
    return remMins > 0 ? `នៅសល់ ${totalHours} ម៉ោង ${remMins} នាទី` : `នៅសល់ ${totalHours} ម៉ោង`;
  }
  const days = Math.floor(totalHours / 24);
  const remHours = totalHours % 24;
  if (days < 7 && remHours > 0) {
    return `នៅសល់ ${days} ថ្ងៃ ${remHours} ម៉ោង`;
  }
  return `នៅសល់ ${Math.ceil(msLeft / (1000 * 60 * 60 * 24))} ថ្ងៃ`;
}

function generateRandomPassword(len = 8) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  const arr = new Uint32Array(len);
  if (window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LKAuth = {
  token: null,
  user: null,
  telegramUrl: '',
  contactLabel: 'ឆាតទៅ Admin (Telegram)',
  storageConfigured: true,
  storageMode: 'upstash',
  adminUsers: [],
  editingUsername: null,
  lastCreatedText: '',
  pollTimer: null,
  createDurUnit: 'months',
  editDurUnit: 'days',

  getToken() {
    if (this.token) return this.token;
    try {
      this.token = localStorage.getItem(TOKEN_STORAGE_KEY) || '';
    } catch {
      this.token = '';
    }
    return this.token;
  },

  setToken(token, user = null) {
    this.token = token || '';
    this.user = user || null;
    try {
      if (this.token) localStorage.setItem(TOKEN_STORAGE_KEY, this.token);
      else localStorage.removeItem(TOKEN_STORAGE_KEY);
      if (user) localStorage.setItem(USER_CACHE_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_CACHE_KEY);
    } catch {
      // Ignore storage errors
    }
  },

  async apiFetch(path, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };
    const token = this.getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const resp = await fetch(path, {
      ...options,
      headers,
      cache: 'no-store',
    });

    let data = {};
    try {
      data = await resp.json();
    } catch {
      data = { ok: false, error: `HTTP ${resp.status}` };
    }
    return { status: resp.status, ok: resp.ok && data.ok !== false, data };
  },

  setLoginError(msg) {
    const el = $('lkLoginError');
    if (!el) return;
    if (!msg) {
      el.textContent = '';
      el.classList.add('hidden');
      return;
    }
    el.textContent = msg;
    el.classList.remove('hidden');
  },

  setChecking(checking) {
    $('lkAuthChecking')?.classList.toggle('hidden', !checking);
    $('lkLoginForm')?.classList.toggle('hidden', checking);
  },

  lockApp(reasonMessage = '') {
    document.body.classList.add('lk-auth-locked');
    $('lkAuthGate')?.classList.remove('hidden');
    $('apkSettingsModal')?.classList.add('hidden');
    $('stNavAdminBtn')?.classList.add('hidden');
    this.setChecking(false);
    if (reasonMessage) this.setLoginError(reasonMessage);
  },

  unlockApp() {
    document.body.classList.remove('lk-auth-locked');
    $('lkAuthGate')?.classList.add('hidden');
    this.setLoginError('');
    this.setChecking(false);

    const isAdmin = this.user?.role === 'admin';
    $('stNavAdminBtn')?.classList.toggle('hidden', !isAdmin);
    this.renderDeadlineTab();
  },

  applyPublicConfig(meta = {}) {
    if (typeof meta.telegramUrl === 'string') {
      this.telegramUrl = meta.telegramUrl.trim();
    }
    if (typeof meta.contactLabel === 'string' && meta.contactLabel.trim()) {
      this.contactLabel = meta.contactLabel.trim();
    }
    if (typeof meta.storageConfigured === 'boolean') {
      this.storageConfigured = meta.storageConfigured;
    }
    if (typeof meta.storageMode === 'string') {
      this.storageMode = meta.storageMode;
    }

    const btnText = $('lkChatAdminBtnText');
    if (btnText) btnText.textContent = this.contactLabel || 'ឆាតទៅ Admin (Telegram)';
  },

  handleChatAdminClick() {
    if (this.telegramUrl) {
      openExternalLink(this.telegramUrl);
      return;
    }
    showAuthToast('Admin មិនទាន់បានកំណត់ Link Telegram នៅឡើយទេ។ សូម Admin ចូលកំណត់ក្នុង Setting → Admin។', true);
    this.setLoginError('Link ឆាតទៅ Admin មិនទាន់ត្រូវបានកំណត់នៅឡើយទេ (Admin អាចកំណត់បាននៅក្នុង Setting → Admin)។');
  },

  renderDeadlineTab() {
    const u = this.user;
    if (!u) return;

    const isAdmin = u.role === 'admin';
    const isLifetime = isAdmin || u.lifetime || !u.expiresAt;
    const expired = !isLifetime && Boolean(u.expired);
    const daysLeft = u.daysLeft;
    const expiringSoon = !isLifetime && !expired && Number(daysLeft) <= 3;

    if ($('stDlUsername')) $('stDlUsername').textContent = u.username || '—';
    if ($('stDlKvUser')) $('stDlKvUser').textContent = u.username || '—';

    const roleEl = $('stDlRoleBadge');
    if (roleEl) {
      roleEl.textContent = isAdmin ? '👑 ADMIN' : '👤 USER';
      roleEl.classList.toggle('is-admin', isAdmin);
    }

    const statusEl = $('stDlStatusBadge');
    if (statusEl) {
      statusEl.classList.remove('is-active', 'is-soon', 'is-expired');
      if (expired) {
        statusEl.textContent = '● ផុតកំណត់ហើយ';
        statusEl.classList.add('is-expired');
      } else if (expiringSoon) {
        statusEl.textContent = '● ជិតផុតកំណត់';
        statusEl.classList.add('is-soon');
      } else {
        statusEl.textContent = '● សកម្ម';
        statusEl.classList.add('is-active');
      }
    }

    const mainEl = $('stDlRemainingMain');
    const exactEl = $('stDlExpiryExact');
    const kvDeadline = $('stDlKvDeadline');
    const kvLeft = $('stDlKvLeft');
    const kvCreated = $('stDlKvCreated');
    const barFill = $('stDlBarFill');

    if (kvCreated) {
      kvCreated.textContent = u.createdAt ? formatDateKh(u.createdAt, false) : isAdmin ? 'System Admin' : '—';
    }

    if (isLifetime) {
      if (mainEl) mainEl.textContent = '∞ គ្មានកំណត់';
      if (exactEl) exactEl.textContent = isAdmin ? 'គណនី Admin — ប្រើប្រាស់បានគ្មានកំណត់' : 'សុពលភាពប្រើប្រាស់៖ គ្មានកំណត់ (Lifetime)';
      if (kvDeadline) kvDeadline.textContent = 'គ្មានកំណត់ (Lifetime)';
      if (kvLeft) {
        kvLeft.textContent = '∞ គ្មានកំណត់';
        kvLeft.style.color = '#34d399';
      }
      if (barFill) {
        barFill.style.width = '100%';
        barFill.classList.remove('is-soon', 'is-expired');
      }
    } else {
      const deadlineStr = formatDateKh(u.expiresAt, true);
      const remainLabel = formatRemainingKh(u);

      if (mainEl) mainEl.textContent = remainLabel;
      if (exactEl) exactEl.textContent = `ថ្ងៃផុតកំណត់៖ ${deadlineStr}`;
      if (kvDeadline) kvDeadline.textContent = deadlineStr;
      if (kvLeft) {
        kvLeft.textContent = remainLabel;
        kvLeft.style.color = expired ? '#fb7185' : expiringSoon ? '#fbbf24' : '#34d399';
      }

      if (barFill) {
        let pct = 100;
        if (expired) {
          pct = 0;
        } else {
          const expMs = Date.parse(u.expiresAt);
          const createdMs = Date.parse(u.createdAt || '') || expMs - 30 * 24 * 60 * 60 * 1000;
          const totalMs = Math.max(60 * 60 * 1000, expMs - createdMs);
          const leftMs = Math.max(0, u.msLeft ?? expMs - Date.now());
          pct = Math.max(4, Math.min(100, Math.round((leftMs / totalMs) * 100)));
        }
        barFill.style.width = `${pct}%`;
        barFill.classList.toggle('is-soon', expiringSoon);
        barFill.classList.toggle('is-expired', expired);
      }
    }

    const noteRow = $('stDlKvNoteRow');
    const noteEl = $('stDlKvNote');
    if (noteRow && noteEl) {
      if (u.note && !isAdmin) {
        noteEl.textContent = u.note;
        noteRow.classList.remove('hidden');
      } else {
        noteRow.classList.add('hidden');
      }
    }

    $('stDlRenewBtn')?.classList.toggle('hidden', isAdmin);
  },

  async verifySession(silent = false) {
    const token = this.getToken();
    if (!token) {
      try {
        const res = await this.apiFetch('/api/auth?action=config', { method: 'GET' });
        if (res.data) this.applyPublicConfig(res.data);
      } catch {}
      this.lockApp('');
      return false;
    }

    if (!silent) this.setChecking(true);

    try {
      const res = await this.apiFetch('/api/auth?action=me', { method: 'GET' });
      if (res.data) this.applyPublicConfig(res.data);

      if (res.ok && res.data.user) {
        this.user = res.data.user;
        try {
          localStorage.setItem(USER_CACHE_KEY, JSON.stringify(this.user));
        } catch {}
        this.unlockApp();
        return true;
      }

      this.setToken('', null);
      this.lockApp(res.data?.error || 'សូមចូលប្រើប្រាស់ម្តងទៀត។');
      return false;
    } catch {
      if (this.user && silent) return true;
      this.lockApp('មិនអាចភ្ជាប់ទៅ Server បានទេ សូមពិនិត្យអ៊ីនធឺណិត រួចសាកល្បងម្តងទៀត។');
      return false;
    }
  },

  async submitLogin(e) {
    e?.preventDefault();
    const username = ($('lkLoginUsername')?.value || '').trim();
    const password = $('lkLoginPassword')?.value || '';

    if (!username || !password) {
      this.setLoginError('សូមបញ្ចូល Username និង Password ជាមុនសិន។');
      return;
    }

    this.setLoginError('');
    const btn = $('lkLoginSubmitBtn');
    const btnTxt = $('lkLoginSubmitText');
    if (btn) btn.disabled = true;
    if (btnTxt) btnTxt.textContent = 'កំពុងផ្ទៀងផ្ទាត់...';

    try {
      const res = await this.apiFetch('/api/auth', {
        method: 'POST',
        body: JSON.stringify({ action: 'login', username, password }),
      });

      if (res.data) this.applyPublicConfig(res.data);

      if (!res.ok || !res.data.token || !res.data.user) {
        this.setLoginError(res.data?.error || 'Username ឬ Password មិនត្រឹមត្រូវទេ។');
        return;
      }

      this.setToken(res.data.token, res.data.user);
      if ($('lkLoginPassword')) $('lkLoginPassword').value = '';
      this.unlockApp();
      showAuthToast(
        res.data.user.role === 'admin'
          ? `👑 សូមស្វាគមន៍ Admin (${res.data.user.username})!`
          : `✅ ចូលប្រើប្រាស់ជោគជ័យ (${res.data.user.username})`
      );
    } catch {
      this.setLoginError('មិនអាចភ្ជាប់ទៅប្រព័ន្ធ Login បានទេ សូមពិនិត្យអ៊ីនធឺណិត។');
    } finally {
      if (btn) btn.disabled = false;
      if (btnTxt) btnTxt.textContent = 'ចូលប្រើប្រាស់ (Login)';
    }
  },

  logout() {
    this.setToken('', null);
    this.adminUsers = [];
    this.editingUsername = null;
    $('admEditBox')?.classList.add('hidden');
    $('admCreatedBox')?.classList.add('hidden');
    this.lockApp('');
    showAuthToast('🚪 បានចាកចេញពីគណនីរួចរាល់');
  },

  // ---------------- Admin Panel Methods ----------------

  renderStorageBanner() {
    const banner = $('admStorageBanner');
    if (!banner) return;
    banner.classList.remove('hidden', 'is-ok', 'is-warn');

    if (this.storageMode === 'upstash') {
      banner.classList.add('is-ok');
      banner.innerHTML = '✅ <strong>Upstash Redis (Vercel Storage)</strong> បានភ្ជាប់រួចរាល់ — គណនីទាំងអស់ត្រូវបានរក្សាទុកអចិន្ត្រៃយ៍គ្រប់ឧបករណ៍។';
    } else if (this.storageMode === 'local-file') {
      banner.classList.add('is-ok');
      banner.innerHTML = '💻 <strong>Local Dev Store</strong> — កំពុងរក្សាទុកក្នុងឯកសារមូលដ្ឋាន (នៅលើ Vercel សូមភ្ជាប់ Upstash Redis)។';
    } else {
      banner.classList.add('is-warn');
      banner.innerHTML =
        '⚠️ <strong>មិនទាន់ភ្ជាប់ Upstash Redis នៅលើ Vercel ទេ!</strong> គណនីដែលបង្កើតអាចនឹងបាត់ពេល Server restart។<br/>' +
        'សូមចូល <strong>Vercel Dashboard → Project lk-doubbering-pv9n → Storage → Create Database → Upstash Redis → Connect</strong> រួច <strong>Redeploy</strong>។';
    }
  },

  setAdminMsg(elId, msg, isError = false) {
    const el = $(elId);
    if (!el) return;
    if (!msg) {
      el.textContent = '';
      el.classList.add('hidden');
      return;
    }
    el.textContent = msg;
    el.classList.remove('hidden', 'is-err', 'is-ok');
    el.classList.add(isError ? 'is-err' : 'is-ok');
  },

  applyCreateCustomDuration(showToastMsg = false) {
    const val = Number($('admDurValue')?.value || 0);
    const expiryInput = $('admNewExpiryDate');
    if (!Number.isFinite(val) || val <= 0) {
      if (showToastMsg) showAuthToast('សូមបញ្ចូលចំនួនធំជាង 0', true);
      return;
    }
    const target = addDurationToDate(val, this.createDurUnit);
    if (target && expiryInput) {
      expiryInput.value = toCambodiaDateTimeLocalValue(target);
      document.querySelectorAll('#admDurationPresets .adm-preset-btn').forEach((b) => b.classList.remove('active'));
      if (showToastMsg) {
        const unitKh = this.createDurUnit === 'hours' ? 'ម៉ោង' : this.createDurUnit === 'months' ? 'ខែ' : 'ថ្ងៃ';
        showAuthToast(`⏳ កំណត់រយៈពេល៖ ${val} ${unitKh}`);
      }
    }
  },

  applyEditCustomDuration(showToastMsg = false) {
    const val = Number($('admEditDurValue')?.value || 0);
    const expiryInput = $('admEditExpiry');
    if (!Number.isFinite(val) || val <= 0) {
      if (showToastMsg) showAuthToast('សូមបញ្ចូលចំនួនធំជាង 0', true);
      return;
    }
    const target = addDurationToDate(val, this.editDurUnit);
    if (target && expiryInput) {
      expiryInput.value = toCambodiaDateTimeLocalValue(target);
      if (showToastMsg) {
        const unitKh = this.editDurUnit === 'hours' ? 'ម៉ោង' : this.editDurUnit === 'months' ? 'ខែ' : 'ថ្ងៃ';
        showAuthToast(`⏳ កំណត់រយៈពេលថ្មី៖ ${val} ${unitKh}`);
      }
    }
  },

  async loadAdminData() {
    if (this.user?.role !== 'admin') return;
    const listEl = $('admUserList');
    if (listEl && !this.adminUsers.length) {
      listEl.innerHTML = '<div class="adm-empty">កំពុងទាញយកបញ្ជី...</div>';
    }

    try {
      const res = await this.apiFetch('/api/admin', { method: 'GET' });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          this.verifySession(true);
        }
        if (listEl) listEl.innerHTML = `<div class="adm-empty">${escapeHtml(res.data?.error || 'មិនអាចទាញបញ្ជីបានទេ')}</div>`;
        return;
      }

      this.storageMode = res.data.storageMode || this.storageMode;
      this.storageConfigured = Boolean(res.data.storageConfigured);
      this.adminUsers = Array.isArray(res.data.users) ? res.data.users : [];
      if (res.data.config) {
        this.applyPublicConfig({
          telegramUrl: res.data.config.adminTelegramUrl || '',
          contactLabel: res.data.config.adminContactLabel || 'ឆាតទៅ Admin (Telegram)',
        });
        const tgInp = $('admTelegramInput');
        if (tgInp && document.activeElement !== tgInp) {
          tgInp.value = res.data.config.adminTelegramUrl || '';
        }
      }

      this.renderStorageBanner();
      this.renderAdminUserList();
    } catch {
      if (listEl) listEl.innerHTML = '<div class="adm-empty">មានបញ្ហាភ្ជាប់អ៊ីនធឺណិត។</div>';
    }
  },

  renderAdminUserList() {
    const listEl = $('admUserList');
    const countEl = $('admUserCount');
    if (!listEl) return;

    const query = ($('admSearchUser')?.value || '').trim().toLowerCase();
    const filtered = this.adminUsers.filter((u) => {
      if (!query) return true;
      return (
        String(u.username || '').toLowerCase().includes(query) ||
        String(u.note || '').toLowerCase().includes(query)
      );
    });

    if (countEl) countEl.textContent = String(this.adminUsers.length);

    if (!filtered.length) {
      listEl.innerHTML = `<div class="adm-empty">${
        this.adminUsers.length ? 'រកមិនឃើញគណនីដែលត្រូវនឹងការស្វែងរកទេ។' : 'មិនទាន់មានគណនីអ្នកប្រើប្រាស់នៅឡើយទេ — បង្កើតគណនីថ្មីនៅខាងលើ!'
      }</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((u) => {
        const disabled = u.active === false;
        const expired = !disabled && !u.lifetime && Boolean(u.expired);
        const badgeCls = disabled ? 'is-disabled' : expired ? 'is-expired' : 'is-active';
        const badgeText = disabled ? 'បានបិទ' : expired ? 'ផុតកំណត់' : 'សកម្ម';

        let dlLine = '∞ គ្មានកំណត់';
        if (!u.lifetime && u.expiresAt) {
          const dateFmt = formatDateKh(u.expiresAt, true);
          const leftStr = formatRemainingKh(u);
          dlLine = `⏳ ${dateFmt} (${leftStr})`;
        }

        const safeUser = escapeHtml(u.username);
        const safeNote = u.note ? `<div class="adm-u-note">📝 ${escapeHtml(u.note)}</div>` : '';

        return `
          <div class="adm-user-item" data-username="${safeUser}">
            <div class="adm-u-top">
              <strong class="adm-u-name">👤 ${safeUser}</strong>
              <span class="adm-u-badge ${badgeCls}">${badgeText}</span>
            </div>
            <div class="adm-u-meta">${escapeHtml(dlLine)}</div>
            ${safeNote}
            <div class="adm-u-actions">
              <button type="button" class="adm-act-btn is-extend" data-adm-act="extend30" data-user="${safeUser}">+1 ខែ</button>
              <button type="button" class="adm-act-btn" data-adm-act="edit" data-user="${safeUser}">✏️ កែ</button>
              <button type="button" class="adm-act-btn ${disabled ? 'is-enable' : 'is-disable'}" data-adm-act="toggle" data-user="${safeUser}">${disabled ? '🔓 បើក' : '🔒 បិទ'}</button>
              <button type="button" class="adm-act-btn is-del" data-adm-act="delete" data-user="${safeUser}">🗑️</button>
            </div>
          </div>
        `;
      })
      .join('');
  },

  async createUser() {
    const username = ($('admNewUser')?.value || '').trim();
    const password = ($('admNewPass')?.value || '').trim();
    const expiryDate = ($('admNewExpiryDate')?.value || '').trim();
    const note = ($('admNewNote')?.value || '').trim();

    if (!username || !password) {
      this.setAdminMsg('admCreateMsg', 'សូមបញ្ចូល Username និង Password ជាមុនសិន។', true);
      return;
    }

    const activePresetUnit = document.querySelector('#admDurationPresets .adm-preset-btn.active')?.dataset?.unit;
    const expiresAt = activePresetUnit === 'lifetime' || !expiryDate ? 'lifetime' : expiryDate;

    const btn = $('admCreateUserBtn');
    if (btn) btn.disabled = true;
    this.setAdminMsg('admCreateMsg', '');

    try {
      const res = await this.apiFetch('/api/admin', {
        method: 'POST',
        body: JSON.stringify({
          action: 'create_user',
          username,
          password,
          expiresAt,
          note,
        }),
      });

      if (!res.ok) {
        this.setAdminMsg('admCreateMsg', res.data?.error || 'មិនអាចបង្កើតគណនីបានទេ។', true);
        return;
      }

      this.adminUsers = res.data.users || this.adminUsers;
      this.renderAdminUserList();

      const created = res.data.user;
      const dlText = created?.lifetime ? 'គ្មានកំណត់ (Lifetime)' : formatDateKh(created?.expiresAt, true);
      const shareText =
        `🔐 LK Doubbering Account\n` +
        `Username: ${created.username}\n` +
        `Password: ${password}\n` +
        `Deadline: ${dlText}\n` +
        `Website: ${window.location.origin}`;

      this.lastCreatedText = shareText;
      if ($('admCreatedText')) $('admCreatedText').textContent = shareText;
      $('admCreatedBox')?.classList.remove('hidden');

      if ($('admNewUser')) $('admNewUser').value = '';
      if ($('admNewPass')) $('admNewPass').value = '';
      if ($('admNewNote')) $('admNewNote').value = '';
      showAuthToast(`✅ បង្កើតគណនី "${created.username}" ជោគជ័យ!`);
    } catch {
      this.setAdminMsg('admCreateMsg', 'មានបញ្ហាភ្ជាប់អ៊ីនធឺណិត។', true);
    } finally {
      if (btn) btn.disabled = false;
    }
  },

  openEditUser(username) {
    const u = this.adminUsers.find((item) => item.username === username);
    if (!u) return;
    this.editingUsername = u.username;
    if ($('admEditTargetName')) $('admEditTargetName').textContent = u.username;
    if ($('admEditPass')) $('admEditPass').value = '';
    if ($('admEditDurValue')) $('admEditDurValue').value = '';
    if ($('admEditExpiry')) $('admEditExpiry').value = u.lifetime ? '' : isoToDateTimeLocalValue(u.expiresAt);
    if ($('admEditNote')) $('admEditNote').value = u.note || '';
    $('admEditBox')?.classList.remove('hidden');
    $('admEditBox')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  },

  async saveEditUser() {
    if (!this.editingUsername) return;
    const password = ($('admEditPass')?.value || '').trim();
    const expiryVal = ($('admEditExpiry')?.value || '').trim();
    const note = ($('admEditNote')?.value || '').trim();

    const btn = $('admSaveEditBtn');
    if (btn) btn.disabled = true;

    try {
      const res = await this.apiFetch('/api/admin', {
        method: 'POST',
        body: JSON.stringify({
          action: 'update_user',
          username: this.editingUsername,
          password: password || undefined,
          expiresAt: expiryVal || 'lifetime',
          note,
        }),
      });
      if (!res.ok) {
        showAuthToast(res.data?.error || 'មិនអាចរក្សាទុកបានទេ', true);
        return;
      }
      this.adminUsers = res.data.users || this.adminUsers;
      this.renderAdminUserList();
      $('admEditBox')?.classList.add('hidden');
      showAuthToast(`💾 បានកែប្រែគណនី "${this.editingUsername}" រួចរាល់`);
      this.editingUsername = null;
    } catch {
      showAuthToast('មានបញ្ហាភ្ជាប់អ៊ីនធឺណិត', true);
    } finally {
      if (btn) btn.disabled = false;
    }
  },

  async handleUserListAction(action, username) {
    const u = this.adminUsers.find((item) => item.username === username);
    if (!u) return;

    if (action === 'edit') {
      this.openEditUser(username);
      return;
    }

    if (action === 'extend30') {
      const res = await this.apiFetch('/api/admin', {
        method: 'POST',
        body: JSON.stringify({ action: 'update_user', username, extendValue: 1, extendUnit: 'months' }),
      });
      if (res.ok) {
        this.adminUsers = res.data.users || this.adminUsers;
        this.renderAdminUserList();
        showAuthToast(`✅ បានបន្ថែម 1 ខែសម្រាប់ "${username}"`);
      } else {
        showAuthToast(res.data?.error || 'បរាជ័យ', true);
      }
      return;
    }

    if (action === 'toggle') {
      const nextActive = u.active === false;
      const res = await this.apiFetch('/api/admin', {
        method: 'POST',
        body: JSON.stringify({ action: 'update_user', username, active: nextActive }),
      });
      if (res.ok) {
        this.adminUsers = res.data.users || this.adminUsers;
        this.renderAdminUserList();
        showAuthToast(nextActive ? `🔓 បានបើកគណនី "${username}" វិញ` : `🔒 បានផ្អាកគណនី "${username}"`);
      } else {
        showAuthToast(res.data?.error || 'បរាជ័យ', true);
      }
      return;
    }

    if (action === 'delete') {
      if (!window.confirm(`តើអ្នកប្រាកដជាចង់លុបគណនី "${username}" មែនទេ?`)) return;
      const res = await this.apiFetch('/api/admin', {
        method: 'POST',
        body: JSON.stringify({ action: 'delete_user', username }),
      });
      if (res.ok) {
        this.adminUsers = res.data.users || this.adminUsers;
        this.renderAdminUserList();
        if (this.editingUsername === username) {
          this.editingUsername = null;
          $('admEditBox')?.classList.add('hidden');
        }
        showAuthToast(`🗑️ បានលុបគណនី "${username}" រួចរាល់`);
      } else {
        showAuthToast(res.data?.error || 'បរាជ័យ', true);
      }
    }
  },

  async saveTelegramLink() {
    const raw = ($('admTelegramInput')?.value || '').trim();
    const btn = $('admSaveTelegramBtn');
    if (btn) btn.disabled = true;
    this.setAdminMsg('admTelegramMsg', '');

    try {
      const res = await this.apiFetch('/api/admin', {
        method: 'POST',
        body: JSON.stringify({ action: 'update_config', adminTelegramUrl: raw }),
      });
      if (!res.ok) {
        this.setAdminMsg('admTelegramMsg', res.data?.error || 'មិនអាចរក្សាទុក Link បានទេ', true);
        return;
      }
      const savedUrl = res.data?.config?.adminTelegramUrl || '';
      this.applyPublicConfig({ telegramUrl: savedUrl });
      if ($('admTelegramInput')) $('admTelegramInput').value = savedUrl;
      this.setAdminMsg(
        'admTelegramMsg',
        savedUrl ? `✅ រក្សាទុករួចរាល់៖ ${savedUrl}` : '✅ បានសម្អាត Link Telegram ហើយ។',
        false
      );
      showAuthToast('✅ បានរក្សាទុក Link Telegram Admin');
    } catch {
      this.setAdminMsg('admTelegramMsg', 'មានបញ្ហាភ្ជាប់អ៊ីនធឺណិត។', true);
    } finally {
      if (btn) btn.disabled = false;
    }
  },

  async changeAdminPassword() {
    const newPassword = ($('admNextPass')?.value || '').trim();
    if (!newPassword) {
      this.setAdminMsg('admPassMsg', 'សូមបញ្ចូលពាក្យសម្ងាត់ថ្មីជាមុនសិន។', true);
      return;
    }

    const btn = $('admChangePassBtn');
    if (btn) btn.disabled = true;
    this.setAdminMsg('admPassMsg', '');

    try {
      const res = await this.apiFetch('/api/admin', {
        method: 'POST',
        body: JSON.stringify({
          action: 'change_admin_password',
          newPassword,
        }),
      });
      if (!res.ok) {
        this.setAdminMsg('admPassMsg', res.data?.error || 'ប្ដូរ Password មិនជោគជ័យទេ', true);
        return;
      }
      if (res.data.token) {
        this.setToken(res.data.token, this.user);
      }
      if ($('admNextPass')) $('admNextPass').value = '';
      this.setAdminMsg('admPassMsg', '✅ ប្ដូរពាក្យសម្ងាត់ថ្មីរបស់ Admin ជោគជ័យ!', false);
      showAuthToast('🔐 បានប្ដូរពាក្យសម្ងាត់ថ្មីរបស់ Admin រួចរាល់');
    } catch {
      this.setAdminMsg('admPassMsg', 'មានបញ្ហាភ្ជាប់អ៊ីនធឺណិត។', true);
    } finally {
      if (btn) btn.disabled = false;
    }
  },

  onSettingsTabChange(tabName) {
    if (tabName === 'deadline') {
      this.renderDeadlineTab();
    } else if (tabName === 'admin' && this.user?.role === 'admin') {
      this.loadAdminData();
    }
  },

  bindUI() {
    $('lkLoginForm')?.addEventListener('submit', (e) => this.submitLogin(e));

    $('lkLoginPassToggle')?.addEventListener('click', () => {
      const inp = $('lkLoginPassword');
      if (!inp) return;
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      const btn = $('lkLoginPassToggle');
      if (btn) btn.textContent = isPass ? '🙈' : '👁️';
    });

    $('lkChatAdminBtn')?.addEventListener('click', () => this.handleChatAdminClick());
    $('stDlRenewBtn')?.addEventListener('click', () => this.handleChatAdminClick());

    $('stDlRefreshBtn')?.addEventListener('click', async () => {
      const btn = $('stDlRefreshBtn');
      if (btn) btn.disabled = true;
      const ok = await this.verifySession(true);
      if (btn) btn.disabled = false;
      if (ok) showAuthToast('✅ បានផ្ទៀងផ្ទាត់សុពលភាពថ្មីរួចរាល់');
    });

    $('stLogoutBtn')?.addEventListener('click', () => this.logout());

    // Default create expiry = 1 month from now
    const expiryInput = $('admNewExpiryDate');
    if (expiryInput && !expiryInput.value) {
      const defDate = addDurationToDate(1, 'months');
      if (defDate) expiryInput.value = toCambodiaDateTimeLocalValue(defDate);
    }

    // Preset duration buttons (hours / days / months / lifetime)
    $('admDurationPresets')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.adm-preset-btn[data-unit]');
      if (!btn) return;
      document.querySelectorAll('#admDurationPresets .adm-preset-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      const unit = btn.dataset.unit;
      const val = btn.dataset.val;
      if (unit === 'lifetime') {
        if (expiryInput) expiryInput.value = '';
        return;
      }
      this.createDurUnit = unit;
      if ($('admDurValue')) $('admDurValue').value = val;
      document.querySelectorAll('#admDurUnitGroup .adm-unit-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.unit === unit);
      });
      const target = addDurationToDate(Number(val), unit);
      if (target && expiryInput) expiryInput.value = toCambodiaDateTimeLocalValue(target);
    });

    // Custom duration unit toggle (Hours / Days / Months) for Create User
    $('admDurUnitGroup')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.adm-unit-btn[data-unit]');
      if (!btn) return;
      this.createDurUnit = btn.dataset.unit;
      document.querySelectorAll('#admDurUnitGroup .adm-unit-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      this.applyCreateCustomDuration(false);
    });

    $('admDurValue')?.addEventListener('input', () => {
      if (Number($('admDurValue')?.value || 0) > 0) {
        this.applyCreateCustomDuration(false);
      }
    });

    $('admApplyDurBtn')?.addEventListener('click', () => this.applyCreateCustomDuration(true));

    expiryInput?.addEventListener('change', () => {
      document.querySelectorAll('#admDurationPresets .adm-preset-btn').forEach((b) => {
        b.classList.remove('active');
      });
    });

    // Custom duration unit toggle (Hours / Days / Months) for Edit User
    $('admEditDurUnitGroup')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.adm-unit-btn[data-unit]');
      if (!btn) return;
      this.editDurUnit = btn.dataset.unit;
      document.querySelectorAll('#admEditDurUnitGroup .adm-unit-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      if (Number($('admEditDurValue')?.value || 0) > 0) {
        this.applyEditCustomDuration(false);
      }
    });

    $('admEditDurValue')?.addEventListener('input', () => {
      if (Number($('admEditDurValue')?.value || 0) > 0) {
        this.applyEditCustomDuration(false);
      }
    });

    $('admApplyEditDurBtn')?.addEventListener('click', () => this.applyEditCustomDuration(true));

    $('admGenPassBtn')?.addEventListener('click', () => {
      const inp = $('admNewPass');
      if (inp) inp.value = generateRandomPassword(8);
    });

    $('admCreateUserBtn')?.addEventListener('click', () => this.createUser());

    $('admCopyCreatedBtn')?.addEventListener('click', async () => {
      if (!this.lastCreatedText) return;
      try {
        await navigator.clipboard.writeText(this.lastCreatedText);
        showAuthToast('📋 បាន Copy Username & Password រួចរាល់!');
      } catch {
        const pre = $('admCreatedText');
        if (pre) {
          const range = document.createRange();
          range.selectNodeContents(pre);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(range);
        }
        showAuthToast('សូមចុច Copy ព័ត៌មានក្នុងប្រអប់ខាងលើ');
      }
    });

    $('admRefreshBtn')?.addEventListener('click', () => this.loadAdminData());
    $('admSearchUser')?.addEventListener('input', () => this.renderAdminUserList());

    $('admUserList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-adm-act]');
      if (!btn) return;
      this.handleUserListAction(btn.dataset.admAct, btn.dataset.user);
    });

    $('admCancelEditBtn')?.addEventListener('click', () => {
      this.editingUsername = null;
      $('admEditBox')?.classList.add('hidden');
    });

    $('admEditLifetimeBtn')?.addEventListener('click', () => {
      if ($('admEditExpiry')) $('admEditExpiry').value = '';
      if ($('admEditDurValue')) $('admEditDurValue').value = '';
    });

    $('admSaveEditBtn')?.addEventListener('click', () => this.saveEditUser());
    $('admSaveTelegramBtn')?.addEventListener('click', () => this.saveTelegramLink());
    $('admChangePassBtn')?.addEventListener('click', () => this.changeAdminPassword());

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.getToken()) {
        this.verifySession(true);
      }
    });
  },

  async init() {
    this.bindUI();
    await this.verifySession(false);

    if (this.pollTimer) clearInterval(this.pollTimer);
    this.pollTimer = setInterval(() => {
      if (this.getToken()) this.verifySession(true);
    }, CHECK_INTERVAL_MS);
  },
};

window.LKAuth = LKAuth;
LKAuth.init();
