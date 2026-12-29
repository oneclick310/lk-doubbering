import fs from 'node:fs/promises';
import path from 'node:path';

const LOCAL_STORE_PATH = path.resolve(process.cwd(), '.lk-auth-store.json');

// In-memory fallback ONLY used if running on Vercel before Upstash Redis is connected.
const memoryFallback = new Map();

function getUpstashConfig() {
  const url = String(
    process.env.KV_REST_API_URL ||
      process.env.UPSTASH_REDIS_REST_URL ||
      process.env.REDIS_REST_URL ||
      ''
  )
    .trim()
    .replace(/\/+$/, '');
  const token = String(
    process.env.KV_REST_API_TOKEN ||
      process.env.UPSTASH_REDIS_REST_TOKEN ||
      process.env.REDIS_REST_TOKEN ||
      ''
  ).trim();
  if (url && token) {
    return { url, token };
  }
  return null;
}

export function getStorageMode() {
  if (getUpstashConfig()) return 'upstash';
  if (!process.env.VERCEL) return 'local-file';
  return 'unconfigured';
}

export function isPersistentStorageConfigured() {
  const mode = getStorageMode();
  return mode === 'upstash' || mode === 'local-file';
}

async function upstashCommand(args) {
  const cfg = getUpstashConfig();
  if (!cfg) throw new Error('Upstash Redis is not configured');

  const resp = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(args),
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Upstash Redis HTTP ${resp.status}: ${errText.slice(0, 200)}`);
  }

  const data = await resp.json();
  if (data && data.error) {
    throw new Error(`Upstash Redis error: ${data.error}`);
  }
  return data ? data.result : null;
}

async function readLocalStore() {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

async function writeLocalStore(obj) {
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(obj, null, 2), 'utf8');
}

export async function storeGetJson(key, fallback = null) {
  const mode = getStorageMode();
  if (mode === 'upstash') {
    const raw = await upstashCommand(['GET', key]);
    if (raw === null || raw === undefined) return fallback;
    if (typeof raw === 'string') {
      try {
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    }
    return raw;
  }

  if (mode === 'local-file') {
    const all = await readLocalStore();
    return Object.prototype.hasOwnProperty.call(all, key) ? all[key] : fallback;
  }

  return memoryFallback.has(key) ? memoryFallback.get(key) : fallback;
}

export async function storeSetJson(key, value) {
  const mode = getStorageMode();
  if (mode === 'upstash') {
    await upstashCommand(['SET', key, JSON.stringify(value)]);
    return;
  }

  if (mode === 'local-file') {
    const all = await readLocalStore();
    all[key] = value;
    await writeLocalStore(all);
    return;
  }

  memoryFallback.set(key, value);
}

export const STORE_KEYS = {
  USERS: 'lk:doubbering:users',
  CONFIG: 'lk:doubbering:config',
  ADMIN: 'lk:doubbering:admin',
  DEMOS: 'lk:doubbering:demos',
};
