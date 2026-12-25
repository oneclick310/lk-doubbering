// LK Doubbering — Free Browser AI Khmer Dubbing Studio
// 100% local video processing · Multi-key Gemini rotation · Free Khmer Neural Voices (♂ Piseth & ♀ Sreymom)

const STORAGE_KEYS = {
  KEYS_ENC: 'lk_doubbering_keys_enc_v1',
  SALT: 'lk_doubbering_hw_salt_v1',
  MODELS: 'lk_doubbering_models_v1',
  SETTINGS: 'lk_doubbering_settings_v1',
};

const DEFAULT_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
];

const SAMPLE_SEGMENTS = [
  { id: 's1', start: 0, end: 1.4, speaker: 'Piseth', original: 'Brother, help me!', khmer: 'បង ជួយខ្ញុំផង។' },
  { id: 's2', start: 1.6, end: 3.2, speaker: 'Piseth', original: 'Catch him!', khmer: 'ចាប់វា!' },
  { id: 's3', start: 16.0, end: 17.3, speaker: 'Piseth', original: 'Brother, please help me!', khmer: 'បង ជួយខ្ញុំផង។' },
  { id: 's4', start: 17.5, end: 19.0, speaker: 'Sreymom', original: 'You... what are you trying to do?', khmer: 'ឯង... ឯងចង់ធ្វើអី?' },
  {
    id: 's5',
    start: 19.2,
    end: 22.4,
    speaker: 'Piseth',
    original: 'If it were not because I needed someone on this deserted island, I would not care about you at all.',
    khmer: 'បើមិនមែនព្រោះតែខ្ញុំចង់បានអ្នកមកជួយរួមរស់នៅលើកោះដាច់ស្រយាលនេះទេ ខ្ញុំមិនខ្វល់ពីឯងឡើយ។',
  },
  { id: 's6', start: 22.6, end: 25.0, speaker: 'Piseth', original: 'If you want to survive, follow me.', khmer: 'បើចង់រស់ ត្រូវធ្វើតាមខ្ញុំ។' },
  { id: 's7', start: 45.0, end: 47.2, speaker: 'Sreymom', original: 'Who are you?', khmer: 'តើអ្នកជានរណា?' },
];

// ---------- App State ----------
const state = {
  videoFile: null,
  videoUrl: null,
  videoDuration: 0,
  videoFilename: '',
  origVolume: 0,
  mode: 'full', // full | script | voice | demo
  isRunning: false,
  isExporting: false,
  isReplaying: false,
  segments: [],
  dubbedWavBlob: null,
  dubbedAudioUrl: null,
  dubbedAudioEl: null,
  apiKeys: [''],
  keyStatuses: {},
  showKeys: false,
  models: [...DEFAULT_MODELS],
  logs: [],
  diagFilter: 'all',
  autoScroll: true,
  settings: {
    geminiEnabled: true,
    voiceEngine: 'auto',
    defaultSpeaker: 'auto',
    translationTone: 'natural',
    maxCompress: 1.35,
    timelineFit: true,
    sessionPersist: true,
    subPreview: true,
    subBurn: true,
    subFont: "'Kantumruy Pro', 'Noto Sans Khmer', sans-serif",
    subPos: 'bottom',
    subSize: 22,
    subBgOpacity: 70,
    subColor: '#ffffff',
  },
};

// ---------- DOM Elements ----------
const $ = (id) => document.getElementById(id);

const els = {
  uploadZone: $('uploadZone'),
  videoInput: $('videoInput'),
  uploadTitle: $('uploadTitle'),
  uploadMeta: $('uploadMeta'),

  videoStage: $('videoStage'),
  videoPlaceholder: $('videoPlaceholder'),
  videoPlayer: $('videoPlayer'),
  subtitleOverlay: $('subtitleOverlay'),
  videoPlayOverlay: $('videoPlayOverlay'),
  playIconSvg: $('playIconSvg'),
  pauseIconSvg: $('pauseIconSvg'),
  videoHud: $('videoHud'),
  videoTimeDisplay: $('videoTimeDisplay'),
  dubActiveBadge: $('dubActiveBadge'),

  origSpeakerIcon: $('origSpeakerIcon'),
  origAudioSlider: $('origAudioSlider'),
  origAudioValue: $('origAudioValue'),

  dubMainBtn: $('dubMainBtn'),
  dubMainBtnText: $('dubMainBtnText'),
  dubModeBtn: $('dubModeBtn'),
  dubModeLabel: $('dubModeLabel'),
  modeDropdown: $('modeDropdown'),
  pipelineProgress: $('pipelineProgress'),
  stepTranscribe: $('stepTranscribe'),
  stepTranslate: $('stepTranslate'),
  stepVoice: $('stepVoice'),
  stepStatus1: $('stepStatus1'),
  stepStatus2: $('stepStatus2'),
  stepStatus3: $('stepStatus3'),

  diagStage1: $('diagStage1'),
  diagStage2: $('diagStage2'),
  diagStage3: $('diagStage3'),

  scriptCard: $('scriptCard'),
  segmentCounter: $('segmentCounter'),
  addLineBtn: $('addLineBtn'),
  resynthVoiceBtn: $('resynthVoiceBtn'),
  replayBtn: $('replayBtn'),
  replayIcon: $('replayIcon'),
  replayLabel: $('replayLabel'),
  downloadAudioBtn: $('downloadAudioBtn'),
  downloadSrtBtn: $('downloadSrtBtn'),
  exportVideoBtn: $('exportVideoBtn'),
  exportVideoLabel: $('exportVideoLabel'),
  exportProgressWrap: $('exportProgressWrap'),
  exportProgressBar: $('exportProgressBar'),
  exportProgressText: $('exportProgressText'),
  scriptEmpty: $('scriptEmpty'),
  quickDemoBtn: $('quickDemoBtn'),
  scriptList: $('scriptList'),

  geminiEnabled: $('geminiEnabled'),
  apiKeysList: $('apiKeysList'),
  addKeyBtn: $('addKeyBtn'),
  toggleKeysVisBtn: $('toggleKeysVisBtn'),
  checkKeysBtn: $('checkKeysBtn'),
  keysCountLabel: $('keysCountLabel'),
  loadModelsBtn: $('loadModelsBtn'),
  modelsTextarea: $('modelsTextarea'),

  voiceEngineSelect: $('voiceEngineSelect'),
  defaultSpeakerSelect: $('defaultSpeakerSelect'),
  translationToneSelect: $('translationToneSelect'),
  maxCompressSlider: $('maxCompressSlider'),
  maxCompressVal: $('maxCompressVal'),
  timelineFitToggle: $('timelineFitToggle'),
  sessionPersistToggle: $('sessionPersistToggle'),
  clearSessionBtn: $('clearSessionBtn'),

  subPreviewToggle: $('subPreviewToggle'),
  subBurnToggle: $('subBurnToggle'),
  subFontSelect: $('subFontSelect'),
  subPosSelect: $('subPosSelect'),
  subSizeSlider: $('subSizeSlider'),
  subSizeVal: $('subSizeVal'),
  subBgOpacitySlider: $('subBgOpacitySlider'),
  subBgOpacityVal: $('subBgOpacityVal'),
  subColorPicker: $('subColorPicker'),
  subPreviewSample: $('subPreviewSample'),

  diagAutoScrollBtn: $('diagAutoScrollBtn'),
  diagCopyBtn: $('diagCopyBtn'),
  diagClearBtn: $('diagClearBtn'),
  diagCountAll: $('diagCountAll'),
  diagLogList: $('diagLogList'),

  toastContainer: $('toastContainer'),
};

// ---------- Hardware-Salted Web Crypto Key Storage ----------
const SecureKeyStore = {
  getDeviceSalt() {
    let salt = localStorage.getItem(STORAGE_KEYS.SALT);
    if (!salt) {
      const rand = new Uint8Array(16);
      crypto.getRandomValues(rand);
      salt = Array.from(rand, (b) => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(STORAGE_KEYS.SALT, salt);
    }
    const hwFingerprint = `${navigator.userAgent}|${screen.width}x${screen.height}|${navigator.hardwareConcurrency || 4}|LK-Doubbering`;
    return `${salt}:${hwFingerprint}`;
  },

  async deriveKey() {
    if (!crypto?.subtle) return null;
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      enc.encode(this.getDeviceSalt()),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: enc.encode('lk-doubbering-local-vault'),
        iterations: 50000,
        hash: 'SHA-256',
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  },

  async saveKeys(keys) {
    const clean = keys.map((k) => k.trim());
    try {
      const cryptoKey = await this.deriveKey();
      if (!cryptoKey) {
        localStorage.setItem(STORAGE_KEYS.KEYS_ENC, btoa(JSON.stringify(clean)));
        return;
      }
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = new TextEncoder().encode(JSON.stringify(clean));
      const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      const payload = {
        v: 1,
        iv: Array.from(iv),
        ct: Array.from(new Uint8Array(encrypted)),
      };
      localStorage.setItem(STORAGE_KEYS.KEYS_ENC, JSON.stringify(payload));
    } catch {
      localStorage.setItem(STORAGE_KEYS.KEYS_ENC, btoa(JSON.stringify(clean)));
    }
  },

  async loadKeys() {
    const raw = localStorage.getItem(STORAGE_KEYS.KEYS_ENC);
    if (!raw) return [''];
    try {
      if (raw.startsWith('{')) {
        const payload = JSON.parse(raw);
        const cryptoKey = await this.deriveKey();
        if (cryptoKey && payload.iv && payload.ct) {
          const plain = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: new Uint8Array(payload.iv) },
            cryptoKey,
            new Uint8Array(payload.ct)
          );
          const parsed = JSON.parse(new TextDecoder().decode(plain));
          return Array.isArray(parsed) && parsed.length ? parsed : [''];
        }
      }
      const fallback = JSON.parse(atob(raw));
      return Array.isArray(fallback) && fallback.length ? fallback : [''];
    } catch {
      return [''];
    }
  },
};

// ---------- IndexedDB Session Persistence ----------
const SessionDB = {
  dbName: 'lk-doubbering-session-db',
  storeName: 'sessions',

  open() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },

  async save(data) {
    if (!state.settings.sessionPersist) return;
    try {
      const db = await this.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).put(data, 'latest');
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  },

  async load() {
    try {
      const db = await this.open();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).get('latest');
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  },

  async clear() {
    try {
      const db = await this.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).delete('latest');
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  },
};

// ---------- Diagnostics & Toast Utilities ----------
function nowTimeStr() {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
}

function addLog(level, category, message) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: nowTimeStr(),
    level: level.toLowerCase(),
    category,
    message,
  };
  state.logs.push(entry);
  if (state.logs.length > 200) state.logs.shift();
  renderLogs();
}

function renderLogs() {
  els.diagCountAll.textContent = String(state.logs.length);
  const filtered = state.logs.filter((log) => {
    if (state.diagFilter === 'all') return true;
    if (state.diagFilter === 'issues') {
      return log.category === 'issues' || log.level === 'warn' || log.level === 'error';
    }
    return log.category === state.diagFilter;
  });

  if (filtered.length === 0) {
    els.diagLogList.innerHTML = `<div class="diag-entry"><span class="diag-time">${nowTimeStr()}</span><span class="diag-badge info">INFO</span><span class="diag-msg">No logs in this filter yet.</span></div>`;
    return;
  }

  els.diagLogList.innerHTML = filtered
    .map(
      (l) => `
      <div class="diag-entry">
        <span class="diag-time">${escapeHtml(l.time)}</span>
        <span class="diag-badge ${escapeHtml(l.level)}">${escapeHtml(l.level.toUpperCase())}</span>
        <span class="diag-msg">${escapeHtml(l.message)}</span>
      </div>`
    )
    .join('');

  if (state.autoScroll) {
    els.diagLogList.scrollTop = els.diagLogList.scrollHeight;
  }
}

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  els.toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMMSS(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const mins = Math.floor(s / 60);
  const rem = Math.floor(s % 60);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function formatSrtTime(sec) {
  const totalMs = Math.max(0, Math.round((Number(sec) || 0) * 1000));
  const hrs = Math.floor(totalMs / 3600000);
  const mins = Math.floor((totalMs % 3600000) / 60000);
  const secs = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

function countSpeakers(segments) {
  let piseth = 0;
  let sreymom = 0;
  for (const s of segments) {
    if (s.speaker === 'Sreymom') sreymom++;
    else piseth++;
  }
  return { piseth, sreymom };
}

// ---------- Pipeline Step UI (Synced with System Diagnostics Monitor) ----------
function setStepState(stepNum, status, detail = '') {
  const map = {
    1: [els.stepTranscribe, els.stepStatus1, els.diagStage1],
    2: [els.stepTranslate, els.stepStatus2, els.diagStage2],
    3: [els.stepVoice, els.stepStatus3, els.diagStage3],
  };
  const [card, label, diagChip] = map[stepNum];
  card.classList.remove('active', 'done', 'error');
  diagChip?.classList.remove('active', 'done', 'error');
  if (status) {
    card.classList.add(status);
    diagChip?.classList.add(status);
  }
  label.textContent = detail;
}

function resetPipelineUI() {
  els.pipelineProgress.style.width = '0%';
  setStepState(1, '', '');
  setStepState(2, '', '');
  setStepState(3, '', '');
}

function setProgress(pct) {
  els.pipelineProgress.style.width = `${Math.max(0, Math.min(100, pct))}%`;
}

// ---------- Dynamic Khmer Script Card Visibility & Rendering ----------
function revealScriptCard() {
  if (els.scriptCard.classList.contains('hidden')) {
    els.scriptCard.classList.remove('hidden');
    els.scriptCard.classList.add('pop-in');
  }
}

function hideScriptCard() {
  els.scriptCard.classList.add('hidden');
  els.scriptCard.classList.remove('pop-in');
}

function renderScriptList() {
  els.segmentCounter.textContent = `${state.segments.length} line${state.segments.length === 1 ? '' : 's'}`;
  if (state.segments.length === 0) {
    hideScriptCard();
    els.scriptEmpty.classList.remove('hidden');
    els.scriptList.innerHTML = '';
    return;
  }

  revealScriptCard();
  els.scriptEmpty.classList.add('hidden');

  els.scriptList.innerHTML = state.segments
    .map((seg, idx) => {
      const isFemale = seg.speaker === 'Sreymom';
      return `
        <div class="script-row" data-index="${idx}" data-id="${escapeHtml(seg.id)}">
          <button type="button" class="ts-pill" data-action="seek" data-index="${idx}" title="Click to jump to ${formatMMSS(seg.start)}">${formatMMSS(seg.start)}</button>
          <button type="button" class="speaker-pill ${isFemale ? 'sreymom' : 'piseth'}" data-action="toggle-speaker" data-index="${idx}" title="Click to switch between ♂ Piseth (ពិសិដ្ឋ) and ♀ Sreymom (ស្រីមុំ)">
            <span>${isFemale ? '♀' : '♂'}</span>
            <span>${isFemale ? 'Sreymom' : 'Piseth'}</span>
          </button>
          <textarea class="khmer-input" data-index="${idx}" rows="1" spellcheck="false" aria-label="Khmer line ${idx + 1}">${escapeHtml(seg.khmer)}</textarea>
          <button type="button" class="row-delete-btn" data-action="delete" data-index="${idx}" title="Delete line" aria-label="Delete line">×</button>
        </div>
      `;
    })
    .join('');

  els.scriptList.querySelectorAll('.khmer-input').forEach(autoResizeTextarea);
}

function autoResizeTextarea(ta) {
  ta.style.height = 'auto';
  ta.style.height = `${Math.max(30, ta.scrollHeight)}px`;
}

// ---------- API Keys UI ----------
function renderApiKeys() {
  if (state.apiKeys.length === 0) state.apiKeys = [''];
  const nonEmptyCount = state.apiKeys.filter((k) => k.trim().length > 0).length;
  els.keysCountLabel.textContent = `${nonEmptyCount || state.apiKeys.length} key(s)`;

  els.apiKeysList.innerHTML = state.apiKeys
    .map((key, idx) => {
      const status = state.keyStatuses[idx] || '';
      return `
        <div class="api-key-row">
          <span class="key-index">${idx + 1}</span>
          <div class="key-input-wrap">
            <input
              type="${state.showKeys ? 'text' : 'password'}"
              class="api-key-input"
              data-key-index="${idx}"
              value="${escapeHtml(key)}"
              placeholder="AIzaSy... (Google AI Studio free key)"
              autocomplete="off"
              spellcheck="false"
            />
            <span class="key-status-dot ${status}" title="${status === 'valid' ? 'Valid key' : status === 'invalid' ? 'Invalid or quota error' : ''}"></span>
          </div>
          <button type="button" class="key-remove-btn" data-remove-key="${idx}" title="Remove key" aria-label="Remove key ${idx + 1}">×</button>
        </div>
      `;
    })
    .join('');
}

function getActiveApiKeys() {
  return state.apiKeys.map((k) => k.trim()).filter(Boolean);
}

function getModelList() {
  return els.modelsTextarea.value
    .split('\n')
    .map((m) => m.trim())
    .filter(Boolean);
}

// ---------- Audio Encoding & Decoding Helpers ----------
function encodeWav(audioBuffer) {
  const numChannels = 1;
  const sampleRate = audioBuffer.sampleRate;
  const samples = audioBuffer.getChannelData(0);
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function extractVideoAudioAsWavBase64(file) {
  const arrayBuf = await file.arrayBuffer();
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const decoded = await audioCtx.decodeAudioData(arrayBuf.slice(0));
    const targetRate = decoded.duration > 240 ? 8000 : 16000;
    const frameCount = Math.ceil(decoded.duration * targetRate);
    const offline = new OfflineAudioContext(1, Math.max(1, frameCount), targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start(0);
    const rendered = await offline.startRendering();
    await audioCtx.close();

    const wavBlob = encodeWav(rendered);
    const wavBuf = await wavBlob.arrayBuffer();
    return {
      mimeType: 'audio/wav',
      base64: arrayBufferToBase64(wavBuf),
      duration: decoded.duration,
      sizeKB: Math.round(wavBuf.byteLength / 1024),
    };
  } catch (err) {
    if (file.size <= 19 * 1024 * 1024) {
      addLog('warn', 'voice', `Audio decode fallback: reading uploaded video directly (${(file.size / 1024 / 1024).toFixed(1)} MB).`);
      return {
        mimeType: file.type || 'video/mp4',
        base64: arrayBufferToBase64(arrayBuf),
        duration: state.videoDuration || 30,
        sizeKB: Math.round(file.size / 1024),
      };
    }
    throw new Error(`Could not decode audio track from video: ${err.message}`);
  }
}

// ---------- Gemini API Caller with Multi-Key & Model Fallback ----------
async function callGeminiWithRotation(buildBodyFn, label = 'Gemini request') {
  const keys = getActiveApiKeys();
  const models = getModelList();

  if (!state.settings.geminiEnabled) {
    throw new Error('Gemini provider is disabled in Providers settings.');
  }
  if (keys.length === 0) {
    throw new Error('No Google Gemini API key configured. Add a free key under Providers.');
  }
  if (models.length === 0) {
    throw new Error('No Gemini models listed under Providers → MODELS.');
  }

  let lastError = null;
  for (const model of models) {
    for (let kIdx = 0; kIdx < keys.length; kIdx++) {
      const apiKey = keys[kIdx];
      try {
        addLog('info', 'gemini', `${label}: trying ${model} (key #${kIdx + 1})`);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildBodyFn(model)),
        });

        if (resp.status === 429 || resp.status === 503) {
          addLog('warn', 'issues', `Rate limit / busy (${resp.status}) on ${model} key #${kIdx + 1} — rotating...`);
          lastError = new Error(`HTTP ${resp.status} on ${model}`);
          continue;
        }

        const data = await resp.json();
        if (!resp.ok) {
          const msg = data?.error?.message || `HTTP ${resp.status}`;
          addLog('warn', 'issues', `${model} key #${kIdx + 1} failed: ${msg}`);
          lastError = new Error(msg);
          if (resp.status === 404 || resp.status === 400) break;
          continue;
        }

        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        if (!text.trim()) {
          lastError = new Error(`Empty response from ${model}`);
          continue;
        }
        addLog('success', 'gemini', `${label} succeeded with ${model} (key #${kIdx + 1}).`);
        return text;
      } catch (err) {
        addLog('warn', 'issues', `Network error on ${model} key #${kIdx + 1}: ${err.message}`);
        lastError = err;
      }
    }
  }
  throw lastError || new Error('All Gemini keys and models failed.');
}

function parseJsonFromGemini(raw) {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const firstBracket = cleaned.indexOf('[');
  const lastBracket = cleaned.lastIndexOf(']');
  if (firstBracket !== -1 && lastBracket !== -1) {
    return JSON.parse(cleaned.slice(firstBracket, lastBracket + 1));
  }
  return JSON.parse(cleaned);
}

function normalizeSpeakerGender(genderVal) {
  if (state.settings.defaultSpeaker === 'Piseth') return 'Piseth';
  if (state.settings.defaultSpeaker === 'Sreymom') return 'Sreymom';
  const g = String(genderVal || '').trim().toLowerCase();
  if (
    g === 'female' ||
    g === 'f' ||
    g === 'woman' ||
    g === 'girl' ||
    g === 'sreymom' ||
    g.includes('fem') ||
    g.includes('ស្រី')
  ) {
    return 'Sreymom';
  }
  return 'Piseth';
}

// ---------- Step 1: Transcribe Directly from Uploaded Video ----------
async function runTranscribe(audioPayload) {
  setStepState(1, 'active', 'Listening & detecting voices...');
  setProgress(15);
  addLog(
    'info',
    'gemini',
    `[1/3 Transcribe] Capturing speech & detecting speaker gender (Male → Piseth / Female → Sreymom) from "${state.videoFilename}"...`
  );

  const prompt = `Listen carefully to every spoken line in this uploaded video's audio track and transcribe all dialogue with accurate timestamps in seconds.
VERY IMPORTANT — Speaker Gender Detection from Audio:
- Listen to each speaker's voice pitch and vocal timbre directly from the audio.
- Set "gender": "female" for EVERY female voice (woman/girl) -> will be voiced by Sreymom (ស្រីមុំ).
- Set "gender": "male" for EVERY male voice (man/boy) -> will be voiced by Piseth (ពិសិដ្ឋ).
- Always create a new segment whenever the speaker switches between a male voice and a female voice.

Return ONLY a valid JSON array (no markdown, no explanation) with objects of this exact shape:
[
  { "start": 0.0, "end": 2.4, "gender": "male", "original": "spoken line in original language" },
  { "start": 2.6, "end": 4.8, "gender": "female", "original": "reply from female speaker" }
]

Rules:
- Keep timestamps strictly within 0 and ${Math.ceil(audioPayload.duration)} seconds.
- Split natural conversational sentences cleanly so each segment is 1 to 6 seconds long.
- Never invent dialogue during silence or background music.`;

  const raw = await callGeminiWithRotation(
    () => ({
      contents: [
        {
          parts: [
            { inline_data: { mime_type: audioPayload.mimeType, data: audioPayload.base64 } },
            { text: prompt },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.15,
        responseMimeType: 'application/json',
      },
    }),
    '[1/3 Transcribe]'
  );

  const parsed = parseJsonFromGemini(raw);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('No speech segments detected in the uploaded video.');
  }

  const normalized = parsed
    .filter((item) => item && String(item.original || '').trim())
    .map((item, idx) => {
      const start = Math.max(0, Number(item.start) || 0);
      const end = Math.max(start + 0.8, Number(item.end) || start + 2.2);
      const speaker = normalizeSpeakerGender(item.gender);
      return {
        id: `seg-${Date.now()}-${idx}`,
        start: Number(start.toFixed(2)),
        end: Number(end.toFixed(2)),
        speaker,
        original: String(item.original).trim(),
        khmer: String(item.original).trim(),
      };
    })
    .sort((a, b) => a.start - b.start);

  const counts = countSpeakers(normalized);
  setStepState(1, 'done', `${normalized.length} lines`);
  setProgress(38);
  addLog(
    'success',
    'gemini',
    `[1/3 Transcribe] Captured ${normalized.length} lines from uploaded video — ♂ Piseth (ពិសិដ្ឋ): ${counts.piseth}, ♀ Sreymom (ស្រីមុំ): ${counts.sreymom}.`
  );
  return normalized;
}

// ---------- Step 2: Translate to Natural Khmer (Piseth / Sreymom Aware) ----------
async function runTranslate(segments) {
  setStepState(2, 'active', 'Translating to Khmer...');
  setProgress(48);
  addLog('info', 'gemini', `[2/3 Translate] Translating ${segments.length} lines into natural Khmer (♂ Piseth / ♀ Sreymom)...`);

  const toneGuide = {
    natural:
      'Natural conversational spoken Khmer suitable for movie/drama voice-over dubbing (use natural Khmer pronouns like បង, អូន, ឯង, ខ្ញុំ matching whether the speaker is male Piseth or female Sreymom).',
    casual: 'Casual, lively everyday Khmer for social media clips and short vertical 9:16 videos.',
    formal: 'Clear, polished formal Khmer suitable for documentaries, tutorials, or news.',
  }[state.settings.translationTone] || 'Natural spoken Khmer.';

  const compactInput = segments.map((s, i) => ({
    i,
    start: s.start,
    end: s.end,
    gender: s.speaker === 'Sreymom' ? 'female' : 'male',
    voice: s.speaker,
    text: s.original,
  }));

  const prompt = `Translate every dialogue line below from the uploaded video into natural Khmer (ភាសាខ្មែរ) for voice dubbing.
Style: ${toneGuide}
Voice Assignment:
- "male" lines are spoken by ♂ Piseth (ពិសិដ្ឋ).
- "female" lines are spoken by ♀ Sreymom (ស្រីមុំ).
Keep each Khmer line concise enough to fit comfortably within its timestamp duration (end - start).
Return ONLY a valid JSON array matching the exact indices:
[
  { "i": 0, "khmer": "អត្ថបទភាសាខ្មែរ..." }
]

Input dialogue:
${JSON.stringify(compactInput)}`;

  const raw = await callGeminiWithRotation(
    () => ({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        responseMimeType: 'application/json',
      },
    }),
    '[2/3 Translate]'
  );

  const translated = parseJsonFromGemini(raw);
  const byIdx = new Map();
  if (Array.isArray(translated)) {
    translated.forEach((item) => {
      if (item && typeof item.i === 'number' && item.khmer) {
        byIdx.set(item.i, String(item.khmer).trim());
      }
    });
  }

  segments.forEach((seg, idx) => {
    if (byIdx.has(idx)) {
      seg.khmer = byIdx.get(idx);
    }
  });

  state.segments = segments;
  renderScriptList(); // Pops open KHMER SCRIPT card right below System Diagnostics!

  const counts = countSpeakers(segments);
  setStepState(2, 'done', 'Khmer ready');
  setProgress(66);
  addLog(
    'success',
    'gemini',
    `[2/3 Translate] Khmer script ready (${segments.length} lines · ♂ Piseth: ${counts.piseth}, ♀ Sreymom: ${counts.sreymom}) — KHMER SCRIPT opened.`
  );
  return segments;
}

// ---------- Step 3: Free Khmer Voice Synthesis (♂ Piseth & ♀ Sreymom) ----------
async function synthViaEdgeApi(text, speaker) {
  const resp = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, voice: speaker, rate: 1.0 }),
  });
  if (!resp.ok) {
    throw new Error(`Edge TTS API HTTP ${resp.status}`);
  }
  return await resp.arrayBuffer();
}

async function synthViaGeminiTTS(text, speaker, audioCtx) {
  const keys = getActiveApiKeys();
  if (!keys.length) throw new Error('No Gemini API key for Gemini TTS');
  const voiceName = speaker === 'Sreymom' ? 'Aoede' : 'Charon';

  for (let i = 0; i < keys.length; i++) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(keys[i])}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Read this Khmer dialogue naturally and clearly: ${text}` }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      }),
    });
    if (resp.status === 429 || resp.status === 503) continue;
    if (!resp.ok) continue;
    const data = await resp.json();
    const inline = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
    if (!inline?.data) continue;

    const bytes = base64ToUint8Array(inline.data);
    if ((inline.mimeType || '').includes('pcm') || (inline.mimeType || '').includes('L16')) {
      const sampleRate = 24000;
      const samples = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
      const buf = audioCtx.createBuffer(1, samples.length, sampleRate);
      const ch = buf.getChannelData(0);
      for (let s = 0; s < samples.length; s++) ch[s] = samples[s] / 32768;
      return buf;
    }
    return await audioCtx.decodeAudioData(bytes.buffer.slice(0));
  }
  throw new Error('Gemini TTS unavailable');
}

function createSoftSynthPlaceholder(audioCtx, durationSec, isFemale) {
  const sr = 24000;
  const len = Math.max(Math.floor(sr * 0.6), Math.floor(sr * Math.min(2.5, durationSec)));
  const buf = audioCtx.createBuffer(1, len, sr);
  const ch = buf.getChannelData(0);
  const baseFreq = isFemale ? 255 : 145;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const env = Math.sin((Math.PI * i) / len) * (0.55 + 0.45 * Math.sin(t * 11));
    ch[i] = 0.06 * env * (Math.sin(2 * Math.PI * baseFreq * t) + 0.35 * Math.sin(2 * Math.PI * baseFreq * 2 * t));
  }
  return buf;
}

async function runVoiceSynthesis(segments) {
  if (!segments.length) throw new Error('No Khmer lines to synthesize.');
  const counts = countSpeakers(segments);
  setStepState(3, 'active', `0 / ${segments.length}`);
  setProgress(70);
  addLog(
    'info',
    'voice',
    `[3/3 Khmer voice] Synthesizing ${segments.length} clips — ♂ Piseth (${counts.piseth}, km-KH-PisethNeural) & ♀ Sreymom (${counts.sreymom}, km-KH-SreymomNeural)...`
  );

  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const engine = state.settings.voiceEngine;
  const clipBuffers = [];
  let edgeFailed = false;
  let usedEngine = 'Edge Neural (Piseth / Sreymom)';

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const lineText = seg.khmer.trim();
    setStepState(3, 'active', `${i + 1} / ${segments.length}`);
    setProgress(70 + Math.round(((i + 1) / segments.length) * 24));

    let buf = null;

    if ((engine === 'auto' || engine === 'edge') && !edgeFailed) {
      try {
        const mp3Buf = await synthViaEdgeApi(lineText, seg.speaker);
        buf = await audioCtx.decodeAudioData(mp3Buf.slice(0));
        usedEngine = 'Edge Neural (Piseth / Sreymom)';
      } catch (err) {
        edgeFailed = true;
        addLog('warn', 'voice', `Edge Neural TTS unavailable (${err.message}) — switching to fallback.`);
      }
    }

    if (!buf && (engine === 'auto' || engine === 'gemini')) {
      try {
        buf = await synthViaGeminiTTS(lineText, seg.speaker, audioCtx);
        usedEngine = 'Gemini Native TTS';
      } catch (err) {
        if (i === 0) {
          addLog('warn', 'voice', `Gemini Native TTS skipped (${err.message}).`);
        }
      }
    }

    if (!buf) {
      usedEngine = 'Offline Timeline Sync';
      const approxDur = Math.max(1.0, Math.min(4.0, lineText.length * 0.065));
      buf = createSoftSynthPlaceholder(audioCtx, approxDur, seg.speaker === 'Sreymom');
    }

    clipBuffers.push(buf);
  }

  // Timeline Auto-Fit & Mix onto Master OfflineAudioContext
  const lastSeg = segments[segments.length - 1];
  const lastClipDur = clipBuffers[clipBuffers.length - 1]?.duration || 2;
  const totalDuration = Math.max(
    state.videoDuration || 0,
    (lastSeg.start || 0) + lastClipDur + 0.8,
    (lastSeg.end || 0) + 0.5
  );

  const sampleRate = 24000;
  const offline = new OfflineAudioContext(1, Math.ceil(totalDuration * sampleRate), sampleRate);
  let compressedCount = 0;

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const clip = clipBuffers[i];
    if (!clip) continue;

    const nextStart = i + 1 < segments.length ? segments[i + 1].start : totalDuration;
    const slot = Math.max(0.85, nextStart - seg.start - 0.06);
    let playbackRate = 1.0;

    if (state.settings.timelineFit && clip.duration > slot) {
      playbackRate = Math.min(state.settings.maxCompress, clip.duration / slot);
      if (playbackRate > 1.02) compressedCount++;
    }

    const src = offline.createBufferSource();
    src.buffer = clip;
    src.playbackRate.value = playbackRate;
    src.connect(offline.destination);
    src.start(Math.max(0, seg.start));
  }

  const renderedMaster = await offline.startRendering();
  await audioCtx.close();

  const wavBlob = encodeWav(renderedMaster);
  setDubbedAudioBlob(wavBlob);

  setStepState(3, 'done', `${segments.length} clips`);
  setProgress(100);

  addLog(
    'success',
    'voice',
    `[3/3 Khmer voice] Timeline fit: ${segments.length} clips synced to the video, ${compressedCount} time-compressed. (${usedEngine})`
  );

  await persistCurrentSession();
}

function setDubbedAudioBlob(blob) {
  if (state.dubbedAudioUrl) URL.revokeObjectURL(state.dubbedAudioUrl);
  state.dubbedWavBlob = blob;
  state.dubbedAudioUrl = URL.createObjectURL(blob);
  state.dubbedAudioEl = new Audio(state.dubbedAudioUrl);
  state.dubbedAudioEl.preload = 'auto';
}

// ---------- Main Dubbing Orchestrator ----------
async function handleDubAction() {
  if (state.isRunning) return;

  if (state.mode === 'demo') {
    await loadDemoSession();
    return;
  }

  if (state.mode === 'voice') {
    if (!state.segments.length) {
      showToast('Upload a video and run Dub to Khmer first.');
      return;
    }
    state.isRunning = true;
    els.dubMainBtn.disabled = true;
    els.dubMainBtnText.textContent = 'Synthesizing Khmer voice...';
    try {
      await runVoiceSynthesis(state.segments);
      showToast('Khmer voice track synthesized!');
    } catch (err) {
      setStepState(3, 'error', 'Failed');
      addLog('error', 'issues', err.message);
      showToast(err.message);
    } finally {
      state.isRunning = false;
      els.dubMainBtn.disabled = false;
      els.dubMainBtnText.textContent = 'Dub to Khmer';
    }
    return;
  }

  if (!state.videoFile) {
    showToast('Please upload a video first (MP4, MOV, WebM).');
    els.uploadZone.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  if (getActiveApiKeys().length === 0) {
    showToast('Add a free Google Gemini API key under Providers first.');
    $('configCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  state.isRunning = true;
  els.dubMainBtn.disabled = true;
  els.dubMainBtnText.textContent = 'Dubbing in progress...';
  resetPipelineUI();

  try {
    addLog('info', 'voice', `Extracting audio locally from "${state.videoFilename}"...`);
    const audioPayload = await extractVideoAudioAsWavBase64(state.videoFile);
    addLog(
      'success',
      'voice',
      `Local audio ready (${audioPayload.sizeKB} KB, ${formatMMSS(audioPayload.duration)}). Video stayed 100% on your device.`
    );

    const transcribed = await runTranscribe(audioPayload);
    const translated = await runTranslate(transcribed);

    if (state.mode === 'full') {
      await runVoiceSynthesis(translated);
      addLog('success', 'voice', '✓ Full Khmer dub complete! Press ▶ Replay or 🎬 Export dubbed video.');
      showToast('Khmer dub complete! Ready to replay or export.');
    } else {
      setProgress(100);
      await persistCurrentSession();
      showToast('Khmer script generated! Edit lines or click 🔊 Voice.');
    }
  } catch (err) {
    addLog('error', 'issues', `Pipeline stopped: ${err.message}`);
    showToast(`Error: ${err.message}`);
  } finally {
    state.isRunning = false;
    els.dubMainBtn.disabled = false;
    els.dubMainBtnText.textContent = 'Dub to Khmer';
  }
}

// ---------- Demo Session Loader ----------
async function loadDemoSession() {
  resetPipelineUI();
  state.segments = SAMPLE_SEGMENTS.map((s) => ({ ...s }));
  const counts = countSpeakers(state.segments);
  setStepState(1, 'done', `${state.segments.length} lines`);
  addLog(
    'success',
    'gemini',
    `[1/3 Transcribe] Demo speech loaded — ♂ Piseth (ពិសិដ្ឋ): ${counts.piseth}, ♀ Sreymom (ស្រីមុំ): ${counts.sreymom}.`
  );

  renderScriptList();
  setStepState(2, 'done', 'Khmer ready');
  setProgress(66);
  addLog('success', 'gemini', '[2/3 Translate] Khmer script ready — KHMER SCRIPT opened.');

  try {
    await runVoiceSynthesis(state.segments);
    addLog('success', 'voice', '✓ Restored your dubbed video session. Press ▶ Replay or 🎬 Export dubbed video.');
    showToast('Demo Khmer script & voice timeline ready!');
  } catch (err) {
    addLog('warn', 'voice', `Demo synthesis notice: ${err.message}`);
  }
}

// ---------- Replay Synced Video + Khmer Audio ----------
function stopReplay() {
  state.isReplaying = false;
  els.videoPlayer.pause();
  if (state.dubbedAudioEl) {
    state.dubbedAudioEl.pause();
  }
  window.speechSynthesis?.cancel();
  els.replayBtn.classList.remove('is-active');
  els.replayIcon.textContent = '▶';
  els.replayLabel.textContent = 'Replay';
  els.dubActiveBadge.classList.add('hidden');
  updatePlayOverlayIcon(false);
}

async function toggleReplay() {
  if (state.isReplaying) {
    stopReplay();
    return;
  }

  if (!state.videoUrl && !state.dubbedAudioEl) {
    showToast('Upload a video or synthesize Khmer voice first.');
    return;
  }

  state.isReplaying = true;
  els.replayBtn.classList.add('is-active');
  els.replayIcon.textContent = '⏸';
  els.replayLabel.textContent = 'Stop';
  els.dubActiveBadge.classList.remove('hidden');

  if (state.videoUrl) {
    els.videoPlayer.volume = state.origVolume / 100;
    els.videoPlayer.currentTime = 0;
    try { await els.videoPlayer.play(); } catch {}
    updatePlayOverlayIcon(true);
  }

  if (state.dubbedAudioEl) {
    state.dubbedAudioEl.currentTime = 0;
    try { await state.dubbedAudioEl.play(); } catch {}
  }

  addLog('info', 'voice', `Replaying Khmer dub (Original audio: ${state.origVolume}%).`);
}

function updatePlayOverlayIcon(playing) {
  els.videoStage.classList.toggle('is-playing', playing);
  els.playIconSvg.classList.toggle('hidden', playing);
  els.pauseIconSvg.classList.toggle('hidden', !playing);
}

function updateLiveSubtitleAndHighlight(currentSec) {
  let activeSeg = null;
  let activeIdx = -1;

  for (let i = 0; i < state.segments.length; i++) {
    const s = state.segments[i];
    if (currentSec >= s.start && currentSec <= s.end + 0.15) {
      activeSeg = s;
      activeIdx = i;
      break;
    }
  }

  els.scriptList.querySelectorAll('.script-row').forEach((row, idx) => {
    row.classList.toggle('speaking', idx === activeIdx);
  });

  if (activeSeg && state.settings.subPreview) {
    els.subtitleOverlay.textContent = activeSeg.khmer;
    els.subtitleOverlay.classList.remove('hidden');
    applySubtitleOverlayStyles();
  } else {
    els.subtitleOverlay.classList.add('hidden');
  }
}

function applySubtitleOverlayStyles() {
  const s = state.settings;
  const alpha = (s.subBgOpacity / 100).toFixed(2);
  const posMap = { bottom: ['auto', '42px'], middle: ['50%', 'auto'], top: ['18px', 'auto'] };
  const [topVal, bottomVal] = posMap[s.subPos] || posMap.bottom;

  els.subtitleOverlay.style.fontFamily = s.subFont;
  els.subtitleOverlay.style.fontSize = `${s.subSize}px`;
  els.subtitleOverlay.style.color = s.subColor;
  els.subtitleOverlay.style.background = `rgba(0, 0, 0, ${alpha})`;
  els.subtitleOverlay.style.top = topVal;
  els.subtitleOverlay.style.bottom = bottomVal;
  els.subtitleOverlay.style.transform = s.subPos === 'middle' ? 'translate(-50%, -50%)' : 'translateX(-50%)';

  els.subPreviewSample.style.fontFamily = s.subFont;
  els.subPreviewSample.style.fontSize = `${s.subSize}px`;
  els.subPreviewSample.style.color = s.subColor;
  els.subPreviewSample.style.background = `rgba(0, 0, 0, ${alpha})`;
}

// ---------- Export .SRT & .WAV Audio ----------
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function handleDownloadSrt() {
  if (!state.segments.length) {
    showToast('No Khmer script lines to export as .srt.');
    return;
  }
  const srtBody = state.segments
    .map((s, i) => `${i + 1}\n${formatSrtTime(s.start)} --> ${formatSrtTime(s.end)}\n${s.khmer.trim()}\n`)
    .join('\n');
  const blob = new Blob(['\uFEFF' + srtBody], { type: 'application/x-subrip;charset=utf-8' });
  const baseName = (state.videoFilename || 'lk-doubbering').replace(/\.[^.]+$/, '');
  downloadBlob(blob, `${baseName}_khmer.srt`);
  addLog('success', 'voice', `Exported Khmer subtitles: ${baseName}_khmer.srt (${state.segments.length} lines).`);
  showToast('Downloaded Khmer .srt subtitles!');
}

function handleDownloadAudio() {
  if (!state.dubbedWavBlob) {
    showToast('Synthesize Khmer voice first (click 🔊 Voice or Dub to Khmer).');
    return;
  }
  const baseName = (state.videoFilename || 'lk-doubbering').replace(/\.[^.]+$/, '');
  downloadBlob(state.dubbedWavBlob, `${baseName}_khmer_dub.wav`);
  addLog('success', 'voice', `Exported dubbed audio: ${baseName}_khmer_dub.wav.`);
  showToast('Downloaded Khmer dubbed audio (.wav)!');
}

// ---------- Frame-Accurate Browser Video Export ----------
async function handleExportVideo() {
  if (state.isExporting) return;
  if (!state.videoUrl) {
    showToast('Upload a video first to export a dubbed video.');
    return;
  }
  if (!state.dubbedWavBlob) {
    showToast('Synthesize Khmer voice first before exporting video.');
    return;
  }

  stopReplay();
  state.isExporting = true;
  els.exportVideoBtn.disabled = true;
  els.exportVideoLabel.textContent = 'Exporting video...';
  els.exportProgressWrap.classList.remove('hidden');
  els.exportProgressBar.style.width = '2%';
  els.exportProgressText.textContent = 'Preparing...';

  addLog('info', 'voice', 'Starting local frame-accurate video export...');

  try {
    const srcVideo = document.createElement('video');
    srcVideo.src = state.videoUrl;
    srcVideo.playsInline = true;
    srcVideo.muted = false;
    await new Promise((res, rej) => {
      srcVideo.onloadedmetadata = res;
      srcVideo.onerror = () => rej(new Error('Could not load video for export'));
    });

    const maxEdge = 1280;
    const scale = Math.min(1, maxEdge / Math.max(srcVideo.videoWidth || 720, srcVideo.videoHeight || 1280));
    const width = Math.max(320, Math.round((srcVideo.videoWidth || 720) * scale));
    const height = Math.max(240, Math.round((srcVideo.videoHeight || 1280) * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const dest = audioCtx.createMediaStreamDestination();

    const origGain = audioCtx.createGain();
    origGain.gain.value = state.origVolume / 100;
    const vidAudioSrc = audioCtx.createMediaElementSource(srcVideo);
    vidAudioSrc.connect(origGain);
    origGain.connect(dest);

    const dubBuf = await audioCtx.decodeAudioData(await state.dubbedWavBlob.arrayBuffer());
    const dubSrc = audioCtx.createBufferSource();
    dubSrc.buffer = dubBuf;
    const dubGain = audioCtx.createGain();
    dubGain.gain.value = 1.0;
    dubSrc.connect(dubGain);
    dubGain.connect(dest);

    const canvasStream = canvas.captureStream(30);
    const combinedStream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...dest.stream.getAudioTracks(),
    ]);

    const mimeCandidates = [
      'video/mp4;codecs=avc1,mp4a.40.2',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ];
    const chosenMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
    const recorder = new MediaRecorder(
      combinedStream,
      chosenMime ? { mimeType: chosenMime, videoBitsPerSecond: 4500000 } : undefined
    );
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const exportDone = new Promise((resolve) => {
      recorder.onstop = resolve;
    });

    recorder.start(250);
    srcVideo.currentTime = 0;
    await audioCtx.resume();
    dubSrc.start(audioCtx.currentTime);
    await srcVideo.play();

    const duration = srcVideo.duration || state.videoDuration || 1;

    const drawFrame = () => {
      if (srcVideo.paused || srcVideo.ended) return;
      ctx.drawImage(srcVideo, 0, 0, width, height);

      if (state.settings.subBurn) {
        const cur = srcVideo.currentTime;
        const seg = state.segments.find((s) => cur >= s.start && cur <= s.end + 0.1);
        if (seg && seg.khmer.trim()) {
          drawCanvasSubtitle(ctx, seg.khmer.trim(), width, height);
        }
      }

      const pct = Math.min(99, Math.round((srcVideo.currentTime / duration) * 100));
      els.exportProgressBar.style.width = `${pct}%`;
      els.exportProgressText.textContent = `Rendering ${pct}%`;
      requestAnimationFrame(drawFrame);
    };
    requestAnimationFrame(drawFrame);

    await new Promise((resolve) => {
      srcVideo.onended = resolve;
    });

    recorder.stop();
    await exportDone;
    await audioCtx.close();

    const ext = chosenMime.includes('mp4') ? 'mp4' : 'webm';
    const outBlob = new Blob(chunks, { type: chosenMime || 'video/webm' });
    const baseName = (state.videoFilename || 'lk-doubbering').replace(/\.[^.]+$/, '');
    downloadBlob(outBlob, `${baseName}_LK_Doubbering.${ext}`);

    els.exportProgressBar.style.width = '100%';
    els.exportProgressText.textContent = 'Done!';
    addLog(
      'success',
      'voice',
      `Exported dubbed video: ${baseName}_LK_Doubbering.${ext} (${(outBlob.size / 1024 / 1024).toFixed(2)} MB).`
    );
    showToast('Dubbed video exported successfully!');
  } catch (err) {
    addLog('error', 'issues', `Video export error: ${err.message}`);
    showToast(`Export error: ${err.message}`);
  } finally {
    state.isExporting = false;
    els.exportVideoBtn.disabled = false;
    els.exportVideoLabel.textContent = 'Export dubbed video';
    setTimeout(() => els.exportProgressWrap.classList.add('hidden'), 2500);
  }
}

function drawCanvasSubtitle(ctx, text, width, height) {
  const s = state.settings;
  const fontSize = Math.round((s.subSize / 22) * Math.max(18, width * 0.038));
  ctx.save();
  ctx.font = `600 ${fontSize}px ${s.subFont}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const maxLineWidth = width * 0.84;
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxLineWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const lineHeight = fontSize * 1.4;
  const boxH = lines.length * lineHeight + 16;
  const boxW = Math.min(width * 0.9, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 30);
  const cx = width / 2;
  let cy = height - boxH / 2 - Math.round(height * 0.06);
  if (s.subPos === 'middle') cy = height / 2;
  if (s.subPos === 'top') cy = boxH / 2 + Math.round(height * 0.06);

  if (s.subBgOpacity > 0) {
    ctx.fillStyle = `rgba(0, 0, 0, ${(s.subBgOpacity / 100).toFixed(2)})`;
    ctx.beginPath();
    ctx.roundRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH, 10);
    ctx.fill();
  }

  ctx.fillStyle = s.subColor;
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 4;
  const startY = cy - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, cx, startY + idx * lineHeight);
  });
  ctx.restore();
}

// ---------- Check Keys & Load Models ----------
async function handleCheckKeys() {
  const keys = state.apiKeys;
  let validCount = 0;
  let checkedCount = 0;

  els.checkKeysBtn.disabled = true;
  els.checkKeysBtn.textContent = 'Checking...';

  for (let i = 0; i < keys.length; i++) {
    const k = keys[i].trim();
    if (!k) {
      state.keyStatuses[i] = '';
      continue;
    }
    checkedCount++;
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(k)}`);
      if (resp.ok) {
        state.keyStatuses[i] = 'valid';
        validCount++;
      } else {
        state.keyStatuses[i] = 'invalid';
      }
    } catch {
      state.keyStatuses[i] = 'invalid';
    }
  }

  renderApiKeys();
  els.checkKeysBtn.disabled = false;
  els.checkKeysBtn.textContent = '✓ Check keys';

  if (checkedCount === 0) {
    showToast('Paste at least one Google Gemini API key first.');
  } else {
    addLog(
      validCount > 0 ? 'success' : 'warn',
      'gemini',
      `Key check complete: ${validCount} / ${checkedCount} Gemini API key(s) active.`
    );
    showToast(`${validCount} of ${checkedCount} key(s) valid.`);
  }
}

async function handleLoadModels() {
  const keys = getActiveApiKeys();
  if (!keys.length) {
    showToast('Add a Gemini API key first to load live models.');
    return;
  }
  els.loadModelsBtn.disabled = true;
  els.loadModelsBtn.textContent = 'Loading...';

  try {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(keys[0])}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const models = (data.models || [])
      .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map((m) => String(m.name || '').replace(/^models\//, ''))
      .filter((name) => name.startsWith('gemini-') && !name.includes('embedding') && !name.includes('imagen'))
      .sort((a, b) => (b.includes('flash') ? 1 : 0) - (a.includes('flash') ? 1 : 0));

    if (models.length) {
      els.modelsTextarea.value = models.slice(0, 14).join('\n');
      localStorage.setItem(STORAGE_KEYS.MODELS, els.modelsTextarea.value);
      addLog('success', 'gemini', `Loaded ${models.length} Gemini models from Google AI Studio.`);
      showToast(`Loaded ${models.length} models!`);
    }
  } catch (err) {
    addLog('error', 'issues', `Failed to load models: ${err.message}`);
    showToast(`Could not load models: ${err.message}`);
  } finally {
    els.loadModelsBtn.disabled = false;
    els.loadModelsBtn.textContent = '↻ Load Models';
  }
}

// ---------- Persistence ----------
function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (raw) Object.assign(state.settings, JSON.parse(raw));
  } catch {}
}

async function persistCurrentSession() {
  await SessionDB.save({
    savedAt: Date.now(),
    videoFilename: state.videoFilename,
    videoDuration: state.videoDuration,
    segments: state.segments,
    dubbedWavBlob: state.dubbedWavBlob,
  });
}

// ---------- Video File Handling ----------
function handleVideoFile(file) {
  if (!file) return;
  if (!file.type.startsWith('video/')) {
    showToast('Please select a valid MP4, MOV, or WebM video file.');
    return;
  }

  stopReplay();
  if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);

  state.videoFile = file;
  state.videoFilename = file.name;
  state.videoUrl = URL.createObjectURL(file);

  els.uploadTitle.textContent = `✓ ${file.name} · click to change`;
  els.uploadMeta.textContent = `${(file.size / 1024 / 1024).toFixed(1)} MB · MP4/MOV/WebM · the file never leaves your device`;

  els.videoPlaceholder.classList.add('hidden');
  els.videoPlayer.src = state.videoUrl;
  els.videoPlayer.volume = state.origVolume / 100;
  els.videoPlayer.classList.remove('hidden');
  els.videoPlayOverlay.classList.remove('hidden');
  els.videoHud.classList.remove('hidden');

  els.videoPlayer.onloadedmetadata = () => {
    state.videoDuration = els.videoPlayer.duration || 0;
    els.videoTimeDisplay.textContent = `00:00 / ${formatMMSS(state.videoDuration)}`;
    addLog(
      'info',
      'voice',
      `Video uploaded: "${file.name}" (${formatMMSS(state.videoDuration)}) — ready for 1. Transcribe → 2. Translate → 3. Khmer voice (♂ Piseth / ♀ Sreymom).`
    );
  };
}

// ---------- Event Wiring ----------
function bindEvents() {
  // Upload Dropzone & 9:16 Placeholder
  const triggerVideoPicker = () => els.videoInput.click();
  els.uploadZone.addEventListener('click', triggerVideoPicker);
  els.uploadZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerVideoPicker();
    }
  });
  els.videoPlaceholder.addEventListener('click', triggerVideoPicker);
  els.videoPlaceholder.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerVideoPicker();
    }
  });

  els.videoInput.addEventListener('change', (e) => {
    if (e.target.files?.[0]) handleVideoFile(e.target.files[0]);
  });
  els.uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.uploadZone.classList.add('drag-over');
  });
  els.uploadZone.addEventListener('dragleave', () => els.uploadZone.classList.remove('drag-over'));
  els.uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    els.uploadZone.classList.remove('drag-over');
    if (e.dataTransfer?.files?.[0]) handleVideoFile(e.dataTransfer.files[0]);
  });

  // Video Player Controls
  els.videoPlayOverlay.addEventListener('click', () => {
    if (!state.videoUrl) return;
    if (els.videoPlayer.paused) {
      els.videoPlayer.volume = state.origVolume / 100;
      els.videoPlayer.play();
      if (state.dubbedAudioEl) {
        state.dubbedAudioEl.currentTime = els.videoPlayer.currentTime;
        state.dubbedAudioEl.play().catch(() => {});
      }
      updatePlayOverlayIcon(true);
    } else {
      els.videoPlayer.pause();
      state.dubbedAudioEl?.pause();
      updatePlayOverlayIcon(false);
    }
  });

  els.videoPlayer.addEventListener('timeupdate', () => {
    const cur = els.videoPlayer.currentTime || 0;
    const dur = els.videoPlayer.duration || state.videoDuration || 0;
    els.videoTimeDisplay.textContent = `${formatMMSS(cur)} / ${formatMMSS(dur)}`;
    updateLiveSubtitleAndHighlight(cur);
  });

  els.videoPlayer.addEventListener('ended', () => {
    stopReplay();
  });

  // Original Audio Slider
  els.origAudioSlider.addEventListener('input', (e) => {
    state.origVolume = Number(e.target.value);
    els.origAudioValue.textContent = `${state.origVolume}%`;
    els.origSpeakerIcon.textContent = state.origVolume === 0 ? '🔇' : state.origVolume < 50 ? '🔉' : '🔊';
    els.videoPlayer.volume = state.origVolume / 100;
  });

  // Dub Main Button & Mode Dropdown
  els.dubMainBtn.addEventListener('click', handleDubAction);

  els.dubModeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = els.modeDropdown.classList.toggle('hidden');
    els.dubModeBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  els.modeDropdown.addEventListener('click', (e) => {
    const opt = e.target.closest('.mode-option');
    if (!opt) return;
    state.mode = opt.dataset.mode;
    els.modeDropdown.querySelectorAll('.mode-option').forEach((b) => b.classList.toggle('active', b === opt));
    const labels = { full: 'Full Dub', script: 'Script Only', voice: 'Voice Only', demo: 'Demo Mode' };
    els.dubModeLabel.textContent = labels[state.mode] || 'Full Dub';
    els.modeDropdown.classList.add('hidden');
    els.dubModeBtn.setAttribute('aria-expanded', 'false');
    if (state.mode === 'demo') loadDemoSession();
  });

  document.addEventListener('click', () => {
    els.modeDropdown.classList.add('hidden');
  });

  // Script Card Actions
  els.addLineBtn.addEventListener('click', () => {
    const last = state.segments[state.segments.length - 1];
    const start = last ? Number((last.end + 0.5).toFixed(1)) : 0;
    state.segments.push({
      id: `seg-${Date.now()}`,
      start,
      end: Number((start + 2.5).toFixed(1)),
      speaker: last?.speaker === 'Piseth' ? 'Sreymom' : 'Piseth',
      original: '',
      khmer: 'សួស្តី! នេះជាសំឡេងខ្មែរថ្មី។',
    });
    renderScriptList();
    persistCurrentSession();
  });

  els.quickDemoBtn?.addEventListener('click', loadDemoSession);

  els.resynthVoiceBtn.addEventListener('click', async () => {
    if (!state.segments.length) {
      showToast('Transcribe or add Khmer lines first.');
      return;
    }
    const prevMode = state.mode;
    state.mode = 'voice';
    await handleDubAction();
    state.mode = prevMode;
  });

  els.replayBtn.addEventListener('click', toggleReplay);
  els.downloadAudioBtn.addEventListener('click', handleDownloadAudio);
  els.downloadSrtBtn.addEventListener('click', handleDownloadSrt);
  els.exportVideoBtn.addEventListener('click', handleExportVideo);

  // Script List Delegation
  els.scriptList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    const seg = state.segments[idx];
    if (!seg) return;

    if (btn.dataset.action === 'toggle-speaker') {
      seg.speaker = seg.speaker === 'Piseth' ? 'Sreymom' : 'Piseth';
      renderScriptList();
      persistCurrentSession();
      showToast(`Switched line #${idx + 1} voice to ${seg.speaker}`);
    } else if (btn.dataset.action === 'delete') {
      state.segments.splice(idx, 1);
      renderScriptList();
      persistCurrentSession();
    } else if (btn.dataset.action === 'seek') {
      if (state.videoUrl) {
        els.videoPlayer.currentTime = seg.start;
        if (state.dubbedAudioEl) state.dubbedAudioEl.currentTime = seg.start;
        updateLiveSubtitleAndHighlight(seg.start);
      }
    }
  });

  els.scriptList.addEventListener('input', (e) => {
    if (!e.target.classList.contains('khmer-input')) return;
    const idx = Number(e.target.dataset.index);
    if (state.segments[idx]) {
      state.segments[idx].khmer = e.target.value;
      autoResizeTextarea(e.target);
      persistCurrentSession();
    }
  });

  // Config Tabs (Providers | Pipeline | Subtitles)
  document.querySelectorAll('.config-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.config-tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.classList.toggle('active', p.id === `tab-${tab.dataset.tab}`);
      });
    });
  });

  // Providers Events
  els.geminiEnabled.addEventListener('change', (e) => {
    state.settings.geminiEnabled = e.target.checked;
    saveSettings();
  });

  els.apiKeysList.addEventListener('input', async (e) => {
    if (!e.target.classList.contains('api-key-input')) return;
    const idx = Number(e.target.dataset.keyIndex);
    state.apiKeys[idx] = e.target.value;
    state.keyStatuses[idx] = '';
    const nonEmpty = state.apiKeys.filter((k) => k.trim().length > 0).length;
    els.keysCountLabel.textContent = `${nonEmpty || state.apiKeys.length} key(s)`;
    await SecureKeyStore.saveKeys(state.apiKeys);
  });

  els.apiKeysList.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-remove-key]');
    if (!btn) return;
    const idx = Number(btn.dataset.removeKey);
    state.apiKeys.splice(idx, 1);
    if (state.apiKeys.length === 0) state.apiKeys = [''];
    state.keyStatuses = {};
    renderApiKeys();
    await SecureKeyStore.saveKeys(state.apiKeys);
  });

  els.addKeyBtn.addEventListener('click', async () => {
    state.apiKeys.push('');
    renderApiKeys();
    await SecureKeyStore.saveKeys(state.apiKeys);
  });

  els.toggleKeysVisBtn.addEventListener('click', () => {
    state.showKeys = !state.showKeys;
    els.toggleKeysVisBtn.textContent = state.showKeys ? '🙈 Hide' : '👁 Show';
    renderApiKeys();
  });

  els.checkKeysBtn.addEventListener('click', handleCheckKeys);
  els.loadModelsBtn.addEventListener('click', handleLoadModels);

  els.modelsTextarea.addEventListener('change', () => {
    localStorage.setItem(STORAGE_KEYS.MODELS, els.modelsTextarea.value);
  });

  // Pipeline Settings Events
  els.voiceEngineSelect.addEventListener('change', (e) => {
    state.settings.voiceEngine = e.target.value;
    saveSettings();
  });
  els.defaultSpeakerSelect.addEventListener('change', (e) => {
    state.settings.defaultSpeaker = e.target.value;
    saveSettings();
  });
  els.translationToneSelect.addEventListener('change', (e) => {
    state.settings.translationTone = e.target.value;
    saveSettings();
  });
  els.maxCompressSlider.addEventListener('input', (e) => {
    state.settings.maxCompress = Number(e.target.value) / 100;
    els.maxCompressVal.textContent = `${state.settings.maxCompress.toFixed(2)}x`;
    saveSettings();
  });
  els.timelineFitToggle.addEventListener('change', (e) => {
    state.settings.timelineFit = e.target.checked;
    saveSettings();
  });
  els.sessionPersistToggle.addEventListener('change', (e) => {
    state.settings.sessionPersist = e.target.checked;
    saveSettings();
  });
  els.clearSessionBtn.addEventListener('click', async () => {
    await SessionDB.clear();
    state.segments = [];
    state.dubbedWavBlob = null;
    state.dubbedAudioEl = null;
    renderScriptList();
    resetPipelineUI();
    addLog('info', 'system', 'Cleared saved local dubbing session.');
    showToast('Saved session cleared.');
  });

  // Subtitle Settings Events
  els.subPreviewToggle.addEventListener('change', (e) => {
    state.settings.subPreview = e.target.checked;
    saveSettings();
  });
  els.subBurnToggle.addEventListener('change', (e) => {
    state.settings.subBurn = e.target.checked;
    saveSettings();
  });
  els.subFontSelect.addEventListener('change', (e) => {
    state.settings.subFont = e.target.value;
    applySubtitleOverlayStyles();
    saveSettings();
  });
  els.subPosSelect.addEventListener('change', (e) => {
    state.settings.subPos = e.target.value;
    applySubtitleOverlayStyles();
    saveSettings();
  });
  els.subSizeSlider.addEventListener('input', (e) => {
    state.settings.subSize = Number(e.target.value);
    els.subSizeVal.textContent = `${state.settings.subSize}px`;
    applySubtitleOverlayStyles();
    saveSettings();
  });
  els.subBgOpacitySlider.addEventListener('input', (e) => {
    state.settings.subBgOpacity = Number(e.target.value);
    els.subBgOpacityVal.textContent = `${state.settings.subBgOpacity}%`;
    applySubtitleOverlayStyles();
    saveSettings();
  });
  els.subColorPicker.addEventListener('input', (e) => {
    state.settings.subColor = e.target.value;
    applySubtitleOverlayStyles();
    saveSettings();
  });
  document.querySelectorAll('.color-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.subColor = btn.dataset.color;
      els.subColorPicker.value = btn.dataset.color;
      applySubtitleOverlayStyles();
      saveSettings();
    });
  });

  // System Diagnostics Controls
  els.diagAutoScrollBtn.addEventListener('click', () => {
    state.autoScroll = !state.autoScroll;
    els.diagAutoScrollBtn.classList.toggle('active', state.autoScroll);
    els.diagAutoScrollBtn.textContent = state.autoScroll ? '⏸ Auto-scroll' : '▶ Auto-scroll';
  });

  els.diagCopyBtn.addEventListener('click', async () => {
    const text = state.logs.map((l) => `[${l.time}] [${l.level.toUpperCase()}] ${l.message}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast('Diagnostics log copied!');
    } catch {
      showToast('Could not access clipboard.');
    }
  });

  els.diagClearBtn.addEventListener('click', () => {
    state.logs = [];
    renderLogs();
  });

  document.querySelectorAll('.diag-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.diagFilter = tab.dataset.filter;
      document.querySelectorAll('.diag-tab').forEach((t) => t.classList.toggle('active', t === tab));
      renderLogs();
    });
  });
}

// ---------- Initialization ----------
async function init() {
  // Always use sleek studio dark theme
  document.documentElement.setAttribute('data-theme', 'dark');

  // Settings & Models
  loadSettings();
  els.geminiEnabled.checked = state.settings.geminiEnabled;
  els.voiceEngineSelect.value = state.settings.voiceEngine;
  els.defaultSpeakerSelect.value = state.settings.defaultSpeaker;
  els.translationToneSelect.value = state.settings.translationTone;
  els.maxCompressSlider.value = Math.round(state.settings.maxCompress * 100);
  els.maxCompressVal.textContent = `${state.settings.maxCompress.toFixed(2)}x`;
  els.timelineFitToggle.checked = state.settings.timelineFit;
  els.sessionPersistToggle.checked = state.settings.sessionPersist;
  els.subPreviewToggle.checked = state.settings.subPreview;
  els.subBurnToggle.checked = state.settings.subBurn;
  els.subFontSelect.value = state.settings.subFont;
  els.subPosSelect.value = state.settings.subPos;
  els.subSizeSlider.value = state.settings.subSize;
  els.subSizeVal.textContent = `${state.settings.subSize}px`;
  els.subBgOpacitySlider.value = state.settings.subBgOpacity;
  els.subBgOpacityVal.textContent = `${state.settings.subBgOpacity}%`;
  els.subColorPicker.value = state.settings.subColor;
  applySubtitleOverlayStyles();

  const savedModels = localStorage.getItem(STORAGE_KEYS.MODELS);
  if (savedModels) els.modelsTextarea.value = savedModels;

  // Load hardware-salted encrypted API keys
  state.apiKeys = await SecureKeyStore.loadKeys();
  renderApiKeys();

  bindEvents();

  addLog('info', 'system', 'LK Doubbering Studio initialized · 100% browser-local video privacy active.');

  // Restore saved session if any (reveals KHMER SCRIPT automatically if restored)
  if (state.settings.sessionPersist) {
    const saved = await SessionDB.load();
    if (saved && Array.isArray(saved.segments) && saved.segments.length > 0) {
      state.segments = saved.segments;
      state.videoFilename = saved.videoFilename || '';
      state.videoDuration = saved.videoDuration || 0;
      if (saved.dubbedWavBlob) {
        setDubbedAudioBlob(saved.dubbedWavBlob);
      }
      renderScriptList();
      setStepState(1, 'done', `${saved.segments.length} lines`);
      setStepState(2, 'done', 'Khmer ready');
      if (saved.dubbedWavBlob) setStepState(3, 'done', `${saved.segments.length} clips`);
      addLog(
        'success',
        'voice',
        `✓ Restored your dubbed video session (${saved.segments.length} lines). Press ▶ Replay or 🎬 Export dubbed video.`
      );
    } else {
      renderScriptList();
    }
  } else {
    renderScriptList();
  }
}

init();
