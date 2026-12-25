import crypto from 'node:crypto';

const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const CHROMIUM_FULL_VERSION = '143.0.3650.75';
const SEC_MS_GEC_VERSION = `1-${CHROMIUM_FULL_VERSION}`;
const WIN_EPOCH = 11644473600n;

const VOICE_MAP = {
  Piseth: 'km-KH-PisethNeural',
  Sreymom: 'km-KH-SreymomNeural',
  male: 'km-KH-PisethNeural',
  female: 'km-KH-SreymomNeural',
  'km-KH-PisethNeural': 'km-KH-PisethNeural',
  'km-KH-SreymomNeural': 'km-KH-SreymomNeural',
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

// Reliable server-side Khmer MP3 fallback if Edge Neural WebSocket is rate-limited on cloud IPs
async function synthesizeGoogleKhmerFallback(text) {
  const chunks = splitTextForFallbackTts(text, 160);
  const buffers = [];
  for (const part of chunks) {
    const url =
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=km&ttsspeed=1&q=` +
      encodeURIComponent(part);
    const resp = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
        Referer: 'https://translate.google.com/',
      },
    });
    if (!resp.ok) {
      throw new Error(`Fallback Khmer TTS HTTP ${resp.status}`);
    }
    const arrBuf = await resp.arrayBuffer();
    if (arrBuf.byteLength < 128) {
      throw new Error('Fallback Khmer TTS returned empty audio');
    }
    buffers.push(Buffer.from(arrBuf));
  }
  return Buffer.concat(buffers);
}

export async function synthesizeEdgeTTS({ text, voice = 'Piseth', rate = 1.0, pitch = 0 }) {
  const neuralVoice = VOICE_MAP[voice] || 'km-KH-PisethNeural';
  const cleanText = String(text || '').trim();
  if (!cleanText) {
    throw new Error('Text is required');
  }

  const connectionId = crypto.randomUUID().replace(/-/g, '');
  const secMsGec = generateSecMsGec();
  const wsUrl =
    `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1` +
    `?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}` +
    `&Sec-MS-GEC=${secMsGec}` +
    `&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}` +
    `&ConnectionId=${connectionId}`;

  return new Promise((resolve, reject) => {
    const audioChunks = [];
    let settled = false;
    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        try { ws.close(); } catch {}
        reject(new Error('Edge TTS timeout'));
      }
    }, 15000);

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
        `${escapeXml(cleanText)}` +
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

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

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

    let audio;
    let provider = 'edge-neural';
    try {
      audio = await synthesizeEdgeTTS({
        text: body.text,
        voice: body.voice,
        rate: body.rate ?? 1.0,
        pitch: body.pitch ?? 0,
      });
    } catch (edgeErr) {
      // Automatic fallback to free Khmer MP3 TTS so Khmer speech is never silent
      audio = await synthesizeGoogleKhmerFallback(body.text);
      provider = 'khmer-fallback';
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('X-TTS-Provider', provider);
    res.setHeader('Cache-Control', 'no-store');
    res.end(audio);
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: err.message || 'TTS synthesis failed' }));
  }
}
