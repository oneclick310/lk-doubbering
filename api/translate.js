// LK Doubbering — Free Zero-API-Key Khmer Translation Serverless Function
// Translates batches of dialogue lines from any language (Chinese, English, Thai, Korean, Vietnamese, etc.)
// directly into Khmer (km) with zero API key and zero daily quota crashes.

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) return JSON.parse(req.body);
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function normalizeLine(s) {
  return String(s || '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Primary: Free Google Translate GTX endpoint (no key, very fast, high Khmer accuracy)
async function translateGoogleGtx(text, sourceLang = 'auto', targetLang = 'km') {
  const params = new URLSearchParams({
    client: 'gtx',
    sl: sourceLang || 'auto',
    tl: targetLang || 'km',
    dt: 't',
    q: text,
  });
  const url = `https://translate.googleapis.com/translate_a/single?${params.toString()}`;
  const resp = await fetch(url, {
    method: 'GET',
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/json,text/plain,*/*',
    },
    signal: AbortSignal.timeout(12000),
  });
  if (!resp.ok) throw new Error(`GTX HTTP ${resp.status}`);
  const data = await resp.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    throw new Error('Unexpected GTX response format');
  }
  const joined = data[0]
    .map((part) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
    .join('')
    .trim();
  if (!joined) throw new Error('Empty GTX translation');
  return joined;
}

// Secondary fallback: Google Translate clients5 endpoint
async function translateGoogleClients5(text, sourceLang = 'auto', targetLang = 'km') {
  const params = new URLSearchParams({
    client: 'dict-chrome-ex',
    sl: sourceLang || 'auto',
    tl: targetLang || 'km',
    q: text,
  });
  const url = `https://clients5.google.com/translate_a/t?${params.toString()}`;
  const resp = await fetch(url, {
    method: 'GET',
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(12000),
  });
  if (!resp.ok) throw new Error(`Clients5 HTTP ${resp.status}`);
  const data = await resp.json();
  if (Array.isArray(data)) {
    const first = data[0];
    if (typeof first === 'string' && first.trim()) return first.trim();
    if (Array.isArray(first) && typeof first[0] === 'string' && first[0].trim()) return first[0].trim();
  }
  throw new Error('Empty Clients5 translation');
}

// Tertiary fallback: MyMemory free translation API (supports explicit source or en|km)
async function translateMyMemory(text, sourceLang = 'auto', targetLang = 'km') {
  const sl = sourceLang && sourceLang !== 'auto' ? sourceLang : /[\u4e00-\u9fff]/.test(text) ? 'zh-CN' : 'en';
  const params = new URLSearchParams({
    q: text.slice(0, 480),
    langpair: `${sl}|${targetLang || 'km'}`,
  });
  const resp = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`, {
    method: 'GET',
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(12000),
  });
  if (!resp.ok) throw new Error(`MyMemory HTTP ${resp.status}`);
  const data = await resp.json();
  const translated = String(data?.responseData?.translatedText || '').trim();
  if (!translated || translated.toUpperCase().includes('MYMEMORY WARNING')) {
    throw new Error('MyMemory empty or throttled');
  }
  return translated;
}

async function translateSingleWithFallback(text, sourceLang = 'auto', targetLang = 'km') {
  const clean = normalizeLine(text);
  if (!clean) return { text: '', provider: 'noop' };

  // Already mostly Khmer script -> keep directly without mangling
  const khmerChars = (clean.match(/[\u1780-\u17FF]/g) || []).length;
  if (khmerChars >= Math.max(3, clean.length * 0.5)) {
    return { text: clean, provider: 'already-khmer' };
  }

  const attempts = [
    { name: 'google-gtx', fn: () => translateGoogleGtx(clean, sourceLang, targetLang) },
    { name: 'google-clients5', fn: () => translateGoogleClients5(clean, sourceLang, targetLang) },
    { name: 'mymemory', fn: () => translateMyMemory(clean, sourceLang, targetLang) },
  ];

  let lastErr = null;
  for (const att of attempts) {
    try {
      const out = await att.fn();
      if (out && out.trim()) {
        return { text: out.trim(), provider: att.name };
      }
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('All free translation providers failed');
}

// Fast batch translator: joins up to 8 lines with newline for 1 HTTP call,
// and cleanly falls back to parallel per-line calls if line count differs.
async function translateBatch(lines, sourceLang = 'auto', targetLang = 'km') {
  const cleaned = lines.map(normalizeLine);
  const results = new Array(cleaned.length).fill('');
  let providerUsed = 'google-gtx';

  const CHUNK_SIZE = 8;
  for (let start = 0; start < cleaned.length; start += CHUNK_SIZE) {
    const slice = cleaned.slice(start, start + CHUNK_SIZE);
    const nonEmptyIndices = [];
    const nonEmptyTexts = [];
    slice.forEach((txt, offset) => {
      if (!txt) return;
      const khChars = (txt.match(/[\u1780-\u17FF]/g) || []).length;
      if (khChars >= Math.max(3, txt.length * 0.5)) {
        results[start + offset] = txt;
      } else {
        nonEmptyIndices.push(start + offset);
        nonEmptyTexts.push(txt);
      }
    });

    if (nonEmptyTexts.length === 0) continue;

    // Fast path: 1 joined newline request if total chars <= 1400
    const joinedQuery = nonEmptyTexts.join('\n');
    let batchMatched = false;
    if (nonEmptyTexts.length > 1 && joinedQuery.length <= 1400) {
      try {
        const joinedOut = await translateGoogleGtx(joinedQuery, sourceLang, targetLang);
        const splitOut = joinedOut
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean);
        if (splitOut.length === nonEmptyTexts.length) {
          splitOut.forEach((tr, k) => {
            results[nonEmptyIndices[k]] = tr;
          });
          providerUsed = 'google-gtx-batch';
          batchMatched = true;
        }
      } catch {
        batchMatched = false;
      }
    }

    if (!batchMatched) {
      // Exact 1-to-1 parallel fallback (concurrency = 4) guarantees zero dropped or misaligned lines
      const concurrency = 4;
      for (let i = 0; i < nonEmptyTexts.length; i += concurrency) {
        const group = nonEmptyTexts.slice(i, i + concurrency);
        const settled = await Promise.all(
          group.map(async (txt) => {
            try {
              const r = await translateSingleWithFallback(txt, sourceLang, targetLang);
              providerUsed = r.provider;
              return r.text;
            } catch {
              return txt;
            }
          })
        );
        settled.forEach((tr, k) => {
          results[nonEmptyIndices[i + k]] = tr;
        });
      }
    }
  }

  return { translations: results, provider: providerUsed };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
    return;
  }

  try {
    const body = await parseBody(req);
    const targetLang = String(body.targetLang || 'km').trim() || 'km';
    const sourceLang = String(body.sourceLang || 'auto').trim() || 'auto';

    let texts = [];
    if (Array.isArray(body.texts)) {
      texts = body.texts.slice(0, 60).map((t) => String(t ?? ''));
    } else if (typeof body.text === 'string') {
      texts = [body.text];
    }

    if (texts.length === 0) {
      sendJson(res, 400, { error: 'Missing texts array or text string.' });
      return;
    }

    const { translations, provider } = await translateBatch(texts, sourceLang, targetLang);
    sendJson(res, 200, {
      ok: true,
      provider,
      translations,
    });
  } catch (err) {
    sendJson(res, 502, {
      ok: false,
      error: err?.message || 'Free translation failed',
    });
  }
}
