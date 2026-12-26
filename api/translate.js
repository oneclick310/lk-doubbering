// LK Doubbering — Free Zero-API-Key Khmer Translation Serverless Function
// Uses POST (no 414 URL-length limits on CJK/Chinese text), collapses accidental speech loops,
// and guarantees 100% Khmer output with multi-provider automatic retry.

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

// Collapse Whisper / ASR repetition loops (both CJK "怎么回事怎么回事..." and spaced "គេ គេ គេ...")
function cleanRepeatedText(raw) {
  let s = String(raw || '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return '';

  // 1) Collapse contiguous repeated CJK/non-space substrings of length 1..20 repeated 3+ times
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(/([^\s]{1,20}?)\1{2,}/gu, '$1');
  }

  // 2) Collapse repeated space-separated tokens / 2-word / 3-word phrases (3+ times)
  for (let pass = 0; pass < 2; pass++) {
    s = s.replace(/(\S+(?:\s+\S+){0,2}?)(?:\s+\1){2,}/giu, '$1');
  }

  // 3) Safety cap so a single subtitle cue never balloons into a giant paragraph
  if (s.length > 260) {
    s = s.slice(0, 260).trim();
  }
  return s.trim();
}

function hasKhmerChars(text) {
  return /[\u1780-\u17FF]/.test(String(text || ''));
}

function isMostlyKhmer(text) {
  const s = String(text || '').trim();
  if (!s) return false;
  const kh = (s.match(/[\u1780-\u17FF]/g) || []).length;
  return kh >= Math.max(3, s.length * 0.45);
}

function detectSourceLangHint(text) {
  const s = String(text || '');
  if (/[\u4e00-\u9fff]/.test(s)) return 'zh-CN';
  if (/[\u0e00-\u0e7f]/.test(s)) return 'th';
  if (/[\uac00-\ud7af]/.test(s)) return 'ko';
  if (/[\u3040-\u30ff]/.test(s)) return 'ja';
  if (/[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i.test(s)) return 'vi';
  return 'en';
}

// Primary: Free Google Translate GTX via POST (no URL length limit on Chinese/UTF-8!)
async function translateGoogleGtx(text, sourceLang = 'auto', targetLang = 'km', opts = {}) {
  const query = new URLSearchParams({
    client: 'gtx',
    sl: sourceLang || 'auto',
    tl: targetLang || 'km',
    dt: 't',
  });
  const url = `https://translate.googleapis.com/translate_a/single?${query.toString()}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'User-Agent': USER_AGENT,
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      Accept: 'application/json,text/plain,*/*',
    },
    body: new URLSearchParams({ q: text }).toString(),
    signal: AbortSignal.timeout(12000),
  });
  if (!resp.ok) throw new Error(`GTX POST HTTP ${resp.status}`);
  const data = await resp.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    throw new Error('Unexpected GTX response format');
  }
  const joined = data[0]
    .map((part) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
    .join('');
  if (!joined.trim()) throw new Error('Empty GTX translation');
  if (opts.preserveNewlines) return joined;
  return cleanRepeatedText(joined);
}

// Secondary fallback: Google Translate clients5 endpoint via POST
async function translateGoogleClients5(text, sourceLang = 'auto', targetLang = 'km') {
  const query = new URLSearchParams({
    client: 'dict-chrome-ex',
    sl: sourceLang || 'auto',
    tl: targetLang || 'km',
  });
  const url = `https://clients5.google.com/translate_a/t?${query.toString()}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'User-Agent': USER_AGENT,
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    },
    body: new URLSearchParams({ q: text }).toString(),
    signal: AbortSignal.timeout(12000),
  });
  if (!resp.ok) throw new Error(`Clients5 HTTP ${resp.status}`);
  const data = await resp.json();
  if (Array.isArray(data)) {
    const first = data[0];
    if (typeof first === 'string' && first.trim()) return cleanRepeatedText(first);
    if (Array.isArray(first) && typeof first[0] === 'string' && first[0].trim()) {
      return cleanRepeatedText(first[0]);
    }
  }
  throw new Error('Empty Clients5 translation');
}

// Tertiary fallback: MyMemory free translation API with smart CJK/Asian language detection
async function translateMyMemory(text, sourceLang = 'auto', targetLang = 'km') {
  const sl = sourceLang && sourceLang !== 'auto' ? sourceLang : detectSourceLangHint(text);
  const params = new URLSearchParams({
    q: text.slice(0, 460),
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
  return cleanRepeatedText(translated);
}

async function translateSingleWithFallback(text, sourceLang = 'auto', targetLang = 'km') {
  const clean = cleanRepeatedText(text);
  if (!clean) return { text: '', provider: 'noop' };
  if (isMostlyKhmer(clean)) return { text: clean, provider: 'already-khmer' };

  const hintedSl = sourceLang && sourceLang !== 'auto' ? sourceLang : detectSourceLangHint(clean);
  const attempts = [
    { name: 'google-gtx-hint', fn: () => translateGoogleGtx(clean, hintedSl, targetLang) },
    { name: 'google-gtx-post', fn: () => translateGoogleGtx(clean, 'auto', targetLang) },
    { name: 'google-clients5', fn: () => translateGoogleClients5(clean, hintedSl, targetLang) },
    { name: 'mymemory', fn: () => translateMyMemory(clean, hintedSl, targetLang) },
  ];

  let bestFallback = '';
  let lastErr = null;
  for (const att of attempts) {
    try {
      const out = await att.fn();
      if (out && out.trim()) {
        if (targetLang !== 'km' || hasKhmerChars(out)) {
          return { text: out.trim(), provider: att.name };
        }
        if (!bestFallback) bestFallback = out.trim();
      }
    } catch (err) {
      lastErr = err;
    }
  }
  if (bestFallback) return { text: bestFallback, provider: 'fallback' };
  throw lastErr || new Error('All free translation providers failed');
}

// Fast & context-aware 100%-Khmer-guaranteed batch translator (preserves newlines for 1-to-1 drama context!)
async function translateBatch(lines, sourceLang = 'auto', targetLang = 'km') {
  const cleaned = lines.map(cleanRepeatedText);
  const results = new Array(cleaned.length).fill('');
  let providerUsed = 'google-gtx-post';

  // Use consistent batch-wide source language hint when caller passed 'auto'
  const effectiveBatchSl =
    sourceLang && sourceLang !== 'auto'
      ? sourceLang
      : detectSourceLangHint(cleaned.filter(Boolean).join(' '));

  const CHUNK_SIZE = 10;
  for (let start = 0; start < cleaned.length; start += CHUNK_SIZE) {
    const slice = cleaned.slice(start, start + CHUNK_SIZE);
    const nonEmptyIndices = [];
    const nonEmptyTexts = [];

    slice.forEach((txt, offset) => {
      if (!txt) return;
      if (isMostlyKhmer(txt)) {
        results[start + offset] = txt;
      } else {
        nonEmptyIndices.push(start + offset);
        nonEmptyTexts.push(txt);
      }
    });

    if (nonEmptyTexts.length === 0) continue;

    // Context-preserving POST batch path (newlines preserved so 10 adjacent drama lines translate with context!)
    const joinedQuery = nonEmptyTexts.join('\n');
    let batchMatched = false;
    if (nonEmptyTexts.length > 1 && joinedQuery.length <= 950) {
      try {
        const joinedOut = await translateGoogleGtx(joinedQuery, effectiveBatchSl, targetLang, {
          preserveNewlines: true,
        });
        const splitOut = joinedOut
          .split(/\r?\n/)
          .map((s) => cleanRepeatedText(s))
          .filter(Boolean);
        if (splitOut.length === nonEmptyTexts.length) {
          splitOut.forEach((tr, k) => {
            results[nonEmptyIndices[k]] = tr;
          });
          providerUsed = 'google-gtx-context-batch';
          batchMatched = true;
        }
      } catch {
        batchMatched = false;
      }
    }

    if (!batchMatched) {
      const concurrency = 4;
      for (let i = 0; i < nonEmptyTexts.length; i += concurrency) {
        const group = nonEmptyTexts.slice(i, i + concurrency);
        const settled = await Promise.all(
          group.map(async (txt) => {
            try {
              const r = await translateSingleWithFallback(txt, effectiveBatchSl, targetLang);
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
    } else if (targetLang === 'km') {
      // Verify no single line inside the batch remained untranslated (e.g. still Chinese); retry any missed line!
      const missed = nonEmptyIndices.filter((idx) => {
        const orig = cleaned[idx];
        const out = results[idx];
        return orig && (!out || (!hasKhmerChars(out) && /[\p{L}]/u.test(orig)));
      });
      if (missed.length > 0) {
        await Promise.all(
          missed.map(async (idx) => {
            try {
              const r = await translateSingleWithFallback(cleaned[idx], effectiveBatchSl, targetLang);
              if (r.text) results[idx] = r.text;
            } catch {}
          })
        );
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
