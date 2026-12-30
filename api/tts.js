import crypto from 'node:crypto';

const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const CHROMIUM_FULL_VERSION = '143.0.3650.75';
const SEC_MS_GEC_VERSION = `1-${CHROMIUM_FULL_VERSION}`;
const WIN_EPOCH = 11644473600n;

const EDGE_VOICE_MAP = {
  Piseth: 'km-KH-PisethNeural',
  Sreymom: 'km-KH-SreymomNeural',
  'piseth-km-kh': 'km-KH-PisethNeural',
  'sreymom-km-kh': 'km-KH-SreymomNeural',
  male: 'km-KH-PisethNeural',
  female: 'km-KH-SreymomNeural',
  'km-KH-PisethNeural': 'km-KH-PisethNeural',
  'km-KH-SreymomNeural': 'km-KH-SreymomNeural',
};

const KIRI_VOICE_MAP = {
  Piseth: 'Chanda',
  Sreymom: 'Maly',
  'piseth-km-kh': 'Chanda',
  'sreymom-km-kh': 'Maly',
  male: 'Chanda',
  female: 'Maly',
  'km-KH-PisethNeural': 'Chanda',
  'km-KH-SreymomNeural': 'Maly',
  Chanda: 'Chanda',
  Bora: 'Bora',
  Arun: 'Arun',
  Maly: 'Maly',
  Nita: 'Nita',
};

function generateSecMsGec() {
  const unixSec = BigInt(Math.floor(Date.now() / 1000));
  let ticks = unixSec + WIN_EPOCH;
  ticks -= ticks % 300n;
  ticks *= 10000000n;
  const strToHash = `${ticks.toString()}${TRUSTED_CLIENT_TOKEN}`;
  return crypto.createHash('sha256').update(strToHash, 'ascii').digest('hex').toUpperCase();
}

function generateMuid() {
  return crypto.randomBytes(16).toString('hex').toUpperCase();
}

function escapeXml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatRate(rate) {
  const num = Number(rate);
  if (!Number.isFinite(num) || num === 1) return '+0%';
  const pct = Math.round((Math.max(0.5, Math.min(2.0, num)) - 1) * 100);
  return `${pct >= 0 ? '+' : ''}${pct}%`;
}

function formatPitch(pitch) {
  const num = Number(pitch);
  if (!Number.isFinite(num) || num === 0) return '+0Hz';
  const hz = Math.round(Math.max(-30, Math.min(30, num)));
  return `${hz >= 0 ? '+' : ''}${hz}Hz`;
}

function splitTextForFallbackTts(text, maxLen = 160) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];
  const parts = [];
  let rest = clean;
  while (rest.length > maxLen) {
    let cut = rest.lastIndexOf(' ', maxLen);
    if (cut < 40) cut = rest.lastIndexOf('។', maxLen);
    if (cut < 40) cut = maxLen;
    parts.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) parts.push(rest);
  return parts;
}

// Kiri TTS (https://kiritts.com) official API synthesis (Human Khmer Voices + Custom Cloned Voice IDs)
export async function synthesizeKiriTTS({ text, voice = 'Piseth', kiriVoice = '', kiriApiKey }) {
  const apiKey = String(kiriApiKey || process.env.KIRI_API_KEY || '').trim();
  if (!apiKey) {
    throw new Error('Kiri TTS API key not configured');
  }
  const cleanText = String(text || '').trim();
  if (!cleanText) throw new Error('Text is required');
  const explicitVoice = String(kiriVoice || '').trim();
  const resolvedVoice =
    explicitVoice && explicitVoice !== 'auto'
      ? (KIRI_VOICE_MAP[explicitVoice] || explicitVoice)
      : (KIRI_VOICE_MAP[voice] || 'Chanda');

  const resp = await fetch('https://api.kiritts.com/v1/audio/speech', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'kiritts',
      voice: resolvedVoice,
      input: cleanText,
    }),
  });

  if (!resp.ok) {
    const errTxt = await resp.text().catch(() => '');
    throw new Error(`Kiri TTS HTTP ${resp.status}: ${errTxt.slice(0, 120)}`);
  }

  const arrBuf = await resp.arrayBuffer();
  if (arrBuf.byteLength < 128) {
    throw new Error('Kiri TTS returned empty audio');
  }
  return {
    audio: Buffer.from(arrBuf),
    contentType: resp.headers.get('content-type') || 'audio/mpeg',
    voiceUsed: resolvedVoice,
  };
}

// Authentic Microsoft Edge Neural WebSocket synthesis (km-KH-PisethNeural & km-KH-SreymomNeural)
function synthesizeEdgeWsEndpoint(wsUrl, { text, neuralVoice, rate, pitch }) {
  return new Promise((resolve, reject) => {
    const audioChunks = [];
    let settled = false;
    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        try { ws.close(); } catch {}
        reject(new Error('Edge TTS timeout'));
      }
    }, 14000);

    const ws = new WebSocket(wsUrl, {
      headers: {
        Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
        Cookie: `muid=${generateMuid()};`,
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
      },
    });

    ws.binaryType = 'arraybuffer';

    ws.addEventListener('open', () => {
      const timestamp = new Date().toUTCString();
      const configMsg =
        `X-Timestamp:${timestamp}\r\n` +
        `Content-Type:application/json; charset=utf-8\r\n` +
        `Path:speech.config\r\n\r\n` +
        JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: {
                  sentenceBoundaryEnabled: 'false',
                  wordBoundaryEnabled: 'false',
                },
                outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
              },
            },
          },
        });
      ws.send(configMsg);

      const requestId = crypto.randomUUID().replace(/-/g, '');
      const ssml =
        `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='km-KH'>` +
        `<voice name='${neuralVoice}'>` +
        `<prosody pitch='${formatPitch(pitch)}' rate='${formatRate(rate)}' volume='+0%'>` +
        `${escapeXml(text)}` +
        `</prosody></voice></speak>`;

      const ssmlMsg =
        `X-RequestId:${requestId}\r\n` +
        `Content-Type:application/ssml+xml\r\n` +
        `X-Timestamp:${timestamp}\r\n` +
        `Path:ssml\r\n\r\n` +
        ssml;
      ws.send(ssmlMsg);
    });

    ws.addEventListener('message', (event) => {
      if (typeof event.data === 'string') {
        if (event.data.includes('Path:turn.end')) {
          if (!settled) {
            settled = true;
            clearTimeout(timeout);
            ws.close();
            if (audioChunks.length > 0) {
              resolve(Buffer.concat(audioChunks));
            } else {
              reject(new Error('Edge TTS returned empty audio'));
            }
          }
        }
      } else if (event.data instanceof ArrayBuffer) {
        const buf = Buffer.from(event.data);
        if (buf.length > 2) {
          const headerLen = buf.readUInt16BE(0);
          const audioStart = headerLen + 2;
          if (audioStart < buf.length) {
            audioChunks.push(buf.subarray(audioStart));
          }
        }
      }
    });

    ws.addEventListener('error', (err) => {
      if (!settled) {
        settled = true;
        clearTimeout(timeout);
        reject(new Error(`Edge TTS socket error: ${err?.message || 'connection failed'}`));
      }
    });

    ws.addEventListener('close', () => {
      if (!settled) {
        settled = true;
        clearTimeout(timeout);
        if (audioChunks.length > 0) {
          resolve(Buffer.concat(audioChunks));
        } else {
          reject(new Error('Edge TTS closed before returning audio'));
        }
      }
    });
  });
}

export async function synthesizeEdgeTTS({ text, voice = 'Piseth', rate = 1.0, pitch = 0 }) {
  const neuralVoice = EDGE_VOICE_MAP[voice] || 'km-KH-PisethNeural';
  const cleanText = String(text || '').trim();
  if (!cleanText) throw new Error('Text is required');

  const connectionId = crypto.randomUUID().replace(/-/g, '');
  const secMsGec = generateSecMsGec();

  // 1) Primary migrated Microsoft Edge Services endpoint (fixes Oct 2026 HTTP 403)
  const msedgeservicesUrl =
    `wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1` +
    `?Ocp-Apim-Subscription-Key=${TRUSTED_CLIENT_TOKEN}` +
    `&ConnectionId=${connectionId}` +
    `&Sec-MS-GEC=${secMsGec}` +
    `&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}`;

  try {
    const audio = await synthesizeEdgeWsEndpoint(msedgeservicesUrl, {
      text: cleanText,
      neuralVoice,
      rate,
      pitch,
    });
    return { audio, provider: 'edge-neural-v2', voiceUsed: neuralVoice };
  } catch {
    // 2) Legacy Bing ReadAloud endpoint (still active in some Azure regions)
    const legacyUrl =
      `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1` +
      `?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}` +
      `&ConnectionId=${crypto.randomUUID().replace(/-/g, '')}` +
      `&Sec-MS-GEC=${secMsGec}` +
      `&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}`;

    const audio = await synthesizeEdgeWsEndpoint(legacyUrl, {
      text: cleanText,
      neuralVoice,
      rate,
      pitch,
    });
    return { audio, provider: 'edge-neural', voiceUsed: neuralVoice };
  }
}

async function synthesizeGoogleKhmerFallback(text) {
  const chunks = splitTextForFallbackTts(text, 160);
  const buffers = [];
  for (const part of chunks) {
    const encoded = encodeURIComponent(part);
    const urls = [
      `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=km&q=${encoded}`,
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=km&ttsspeed=1&q=${encoded}`,
    ];
    let gotBuf = null;
    for (const url of urls) {
      try {
        const resp = await fetch(url, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
            Referer: 'https://translate.google.com/',
          },
        });
        if (!resp.ok) continue;
        const arrBuf = await resp.arrayBuffer();
        if (arrBuf.byteLength >= 128) {
          gotBuf = Buffer.from(arrBuf);
          break;
        }
      } catch {}
    }
    if (!gotBuf) throw new Error('Fallback Khmer TTS returned empty audio');
    buffers.push(gotBuf);
  }
  return Buffer.concat(buffers);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Expose-Headers', 'X-TTS-Provider, X-TTS-Voice');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  try {
    let body = req.body;
    if (!body || typeof body === 'string') {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const raw = Buffer.concat(chunks).toString('utf8');
      body = raw ? JSON.parse(raw) : {};
    }

    const text = body.text;
    const voice = body.voice || 'Piseth';
    const rate = body.rate ?? 1.0;
    const pitch = body.pitch ?? 0;
    const engine = body.engine || 'auto';
    const kiriApiKey = body.kiriApiKey || '';
    const kiriVoice = body.kiriVoice || '';

    let audio;
    let contentType = 'audio/mpeg';
    let provider = 'edge-neural-v2';
    let voiceUsed = EDGE_VOICE_MAP[voice] || 'km-KH-PisethNeural';

    // Option A: Kiri TTS (https://kiritts.com) when explicitly requested or when Kiri API key is provided
    if ((engine === 'kiri' || (engine === 'auto' && kiriApiKey)) && (kiriApiKey || process.env.KIRI_API_KEY)) {
      try {
        const kiriRes = await synthesizeKiriTTS({ text, voice, kiriVoice, kiriApiKey });
        audio = kiriRes.audio;
        contentType = kiriRes.contentType;
        provider = 'kiri-tts';
        voiceUsed = kiriRes.voiceUsed;
      } catch (kiriErr) {
        if (engine === 'kiri') throw kiriErr;
      }
    }

    // Option B: Authentic Microsoft Edge Neural (km-KH-PisethNeural Male / km-KH-SreymomNeural Female)
    if (!audio) {
      try {
        const edgeRes = await synthesizeEdgeTTS({ text, voice, rate, pitch });
        audio = edgeRes.audio;
        provider = edgeRes.provider;
        voiceUsed = edgeRes.voiceUsed;
      } catch {
        // Option C: Emergency Khmer fallback so synthesis never fails silently
        audio = await synthesizeGoogleKhmerFallback(text);
        provider = 'khmer-fallback';
        voiceUsed = 'google-km';
      }
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', contentType);
    res.setHeader('X-TTS-Provider', provider);
    res.setHeader('X-TTS-Voice', voiceUsed);
    res.setHeader('Cache-Control', 'no-store');
    res.end(audio);
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: err.message || 'TTS synthesis failed' }));
  }
}
