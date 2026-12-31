const { app, BrowserWindow, ipcMain, shell, session } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');
const http = require('node:http');
const pkg = require('./package.json');

const APP_URL = process.env.LK_APP_URL || 'https://lk-doubbering-pv9n.vercel.app/';
const APP_HOST = (() => {
  try {
    return new URL(APP_URL).host;
  } catch {
    return 'lk-doubbering-pv9n.vercel.app';
  }
})();

const DEFAULT_WIN_UPDATE_URL =
  'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber-Setup.exe';
const DEFAULT_MAC_UPDATE_URL =
  'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber.dmg';

let mainWindow = null;
let isUpdating = false;

function emitUpdateProgress(info) {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  mainWindow.webContents.send('desktop:update-progress', info);
}

function getDefaultUpdateUrl() {
  return process.platform === 'darwin' ? DEFAULT_MAC_UPDATE_URL : DEFAULT_WIN_UPDATE_URL;
}

function downloadFileWithRedirects(targetUrl, destPartPath, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 8) {
      reject(new Error('Too many redirects'));
      return;
    }

    const parsed = new URL(targetUrl);
    const client = parsed.protocol === 'http:' ? http : https;
    const req = client.get(
      targetUrl,
      {
        headers: {
          'User-Agent': `LK-Dubber-Desktop/${pkg.version || '0.0.10'} (${process.platform})`,
        },
        timeout: 30000,
      },
      (res) => {
        const status = res.statusCode || 0;
        if (status >= 300 && status < 400 && res.headers.location) {
          const nextUrl = new URL(res.headers.location, targetUrl).toString();
          res.resume();
          downloadFileWithRedirects(nextUrl, destPartPath, redirectCount + 1)
            .then(resolve)
            .catch(reject);
          return;
        }

        if (status < 200 || status >= 300) {
          res.resume();
          reject(new Error(`Server returned HTTP ${status}`));
          return;
        }

        const totalBytes = Number(res.headers['content-length'] || 0);
        const totalMB = totalBytes > 0 ? (totalBytes / (1024 * 1024)).toFixed(1) : '?';
        let downloaded = 0;
        let lastEmit = 0;

        const out = fs.createWriteStream(destPartPath);
        res.on('data', (chunk) => {
          downloaded += chunk.length;
          const now = Date.now();
          if (now - lastEmit >= 160 || (totalBytes > 0 && downloaded >= totalBytes)) {
            lastEmit = now;
            const percent = totalBytes > 0
              ? Math.max(2, Math.min(99, Math.round((downloaded / totalBytes) * 100)))
              : Math.min(95, Math.round(downloaded / (1024 * 250)));
            const downloadedMB = (downloaded / (1024 * 1024)).toFixed(1);
            emitUpdateProgress({
              state: 'downloading',
              percent,
              downloadedMB,
              totalMB,
              message:
                totalBytes > 0
                  ? `កំពុងទាញយក LK Dubber ជំនាន់ថ្មី... ${downloadedMB} / ${totalMB} MB`
                  : `កំពុងទាញយក LK Dubber ជំនាន់ថ្មី... ${downloadedMB} MB`,
            });
          }
        });

        res.pipe(out);
        out.on('finish', () => {
          out.close(() => resolve({ downloaded, totalMB }));
        });
        out.on('error', (err) => {
          out.close(() => reject(err));
        });
        res.on('error', (err) => {
          out.close(() => reject(err));
        });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Connection timed out'));
    });
    req.on('error', reject);
  });
}

async function startDesktopInAppUpdate(rawUrl) {
  if (isUpdating) {
    emitUpdateProgress({
      state: 'downloading',
      percent: 5,
      downloadedMB: '0.0',
      totalMB: '?',
      message: 'កំពុងទាញយក Update រួចហើយ សូមរង់ចាំបន្តិច...',
    });
    return { ok: true, alreadyRunning: true };
  }

  const targetUrl = String(rawUrl || getDefaultUpdateUrl()).trim();
  if (!/^https?:\/\//i.test(targetUrl)) {
    emitUpdateProgress({
      state: 'error',
      percent: 0,
      downloadedMB: '0.0',
      totalMB: '0.0',
      message: 'URL ទាញយក Update មិនត្រឹមត្រូវ។',
    });
    return { ok: false };
  }

  isUpdating = true;
  const isMac = process.platform === 'darwin';
  const ext = isMac ? '.dmg' : '.exe';
  const fileName = isMac ? 'LK-Dubber-update.dmg' : 'LK-Dubber-Setup-update.exe';
  const updateDir = path.join(app.getPath('temp'), 'lk-dubber-updates');
  const partFile = path.join(updateDir, `${fileName}.part`);
  const finalFile = path.join(updateDir, fileName);

  try {
    fs.mkdirSync(updateDir, { recursive: true });
    if (fs.existsSync(partFile)) fs.unlinkSync(partFile);
    if (fs.existsSync(finalFile)) fs.unlinkSync(finalFile);

    emitUpdateProgress({
      state: 'downloading',
      percent: 2,
      downloadedMB: '0.0',
      totalMB: '?',
      message: `កំពុងភ្ជាប់ដើម្បីទាញយក LK Dubber (${ext}) ផ្ទាល់ក្នុងកម្មវិធី...`,
    });

    const { downloaded, totalMB } = await downloadFileWithRedirects(targetUrl, partFile);
    fs.renameSync(partFile, finalFile);

    const finalMB = (downloaded / (1024 * 1024)).toFixed(1);
    emitUpdateProgress({
      state: 'installing',
      percent: 100,
      downloadedMB: finalMB,
      totalMB: totalMB !== '?' ? totalMB : finalMB,
      message: isMac
        ? 'ទាញយករួចរាល់ 100%! កំពុងបើកឯកសារដំឡើង (.dmg) — សូមទាញ LK Dubber ចូល Applications។'
        : 'ទាញយករួចរាល់ 100%! កំពុងបើកកម្មវិធីដំឡើង (.exe) ដើម្បី Update...',
    });

    const openErr = await shell.openPath(finalFile);
    if (openErr) {
      throw new Error(openErr);
    }

    // On Windows, close the running app shortly after launching installer so NSIS can replace files cleanly.
    if (process.platform === 'win32') {
      setTimeout(() => {
        app.quit();
      }, 1500);
    }

    return { ok: true, path: finalFile };
  } catch (err) {
    try {
      if (fs.existsSync(partFile)) fs.unlinkSync(partFile);
    } catch {}
    emitUpdateProgress({
      state: 'error',
      percent: 0,
      downloadedMB: '0.0',
      totalMB: '0.0',
      message: `មិនអាចទាញយក Update បានទេ៖ ${err?.message || 'Unknown error'}`,
    });
    return { ok: false, error: err?.message || 'Update failed' };
  } finally {
    isUpdating = false;
  }
}

function buildOfflineHtml(url) {
  return `<!DOCTYPE html>
<html lang="km">
<head>
<meta charset="UTF-8" />
<title>LK Dubber — Offline</title>
<style>
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #060913; color: #e2e8f0; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
  .card { max-width: 420px; padding: 28px; border-radius: 16px; background: #0f172a; border: 1px solid #1e293b; text-align: center; }
  h1 { margin: 0 0 8px; font-size: 22px; color: #38bdf8; }
  p { margin: 0 0 20px; color: #94a3b8; font-size: 14px; line-height: 1.6; }
  button { background: #2563eb; color: #fff; border: 0; border-radius: 10px; padding: 10px 20px; font-size: 14px; font-weight: 600; cursor: pointer; }
  button:hover { background: #1d4ed8; }
</style>
</head>
<body>
  <div class="card">
    <h1>LK Dubber</h1>
    <p>មិនអាចភ្ជាប់ទៅ Server បានទេ។ សូមពិនិត្យអ៊ីនធឺណិតរបស់អ្នក រួចចុចសាកល្បងម្តងទៀត។</p>
    <button onclick="location.href=${JSON.stringify(url)}">🔄 សាកល្បងម្តងទៀត</button>
  </div>
</body>
</html>`;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 980,
    minHeight: 640,
    title: 'LK Dubber',
    backgroundColor: '#060913',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url);
      if (target.host === APP_HOST) {
        return { action: 'allow' };
      }
    } catch {}
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('did-fail-load', (_event, errorCode, _desc, validatedURL, isMainFrame) => {
    if (!isMainFrame || errorCode === -3) return;
    mainWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(buildOfflineHtml(validatedURL || APP_URL))}`);
  });

  mainWindow.loadURL(APP_URL);
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    const allowed = ['media', 'audioCapture', 'clipboard-read', 'clipboard-sanitized-write', 'notifications'];
    callback(allowed.includes(permission));
  });

  ipcMain.handle('desktop:start-update', async (_event, downloadUrl) => {
    return await startDesktopInAppUpdate(downloadUrl);
  });

  ipcMain.handle('desktop:open-external', async (_event, url) => {
    const clean = String(url || '').trim();
    if (/^https?:\/\//i.test(clean)) {
      await shell.openExternal(clean);
      return true;
    }
    return false;
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
