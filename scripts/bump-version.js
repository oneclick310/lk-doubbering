#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(rootDir, relPath), 'utf8'));
}

function writeFile(relPath, content) {
  fs.writeFileSync(path.join(rootDir, relPath), content, 'utf8');
}

function bumpPatch(ver) {
  const parts = String(ver).replace(/^v/, '').split('.').map((n) => parseInt(n, 10) || 0);
  while (parts.length < 3) parts.push(0);
  parts[2] += 1;
  return parts.join('.');
}

const currentMeta = readJson('public/apk-version.json');
const argVer = process.argv[2] && !process.argv[2].startsWith('--')
  ? process.argv[2].replace(/^v/, '')
  : bumpPatch(currentMeta.versionName || '0.0.10');
const notesArgIdx = process.argv.indexOf('--notes');
const customNotes = notesArgIdx >= 0 && process.argv[notesArgIdx + 1]
  ? process.argv[notesArgIdx + 1]
  : `អាប់ដេត LK Dubber ជំនាន់ v${argVer} (Website, APK, EXE, DMG)។`;

const codeArgIdx = process.argv.indexOf('--code');
const explicitCode = codeArgIdx >= 0 ? parseInt(process.argv[codeArgIdx + 1], 10) : NaN;
const nextCode = Number.isFinite(explicitCode) && explicitCode > 0
  ? explicitCode
  : (Number(currentMeta.versionCode) || 9) + 1;

const RELEASE_BASE = 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk';
const apkUrl = `${RELEASE_BASE}/LK-Dubber.apk`;
const winUrl = `${RELEASE_BASE}/LK-Dubber-Setup.exe`;
const macUrl = `${RELEASE_BASE}/LK-Dubber.dmg`;

// 1. public/apk-version.json
writeFile(
  'public/apk-version.json',
  JSON.stringify(
    {
      versionCode: nextCode,
      versionName: argVer,
      apkUrl,
      winUrl,
      macUrl,
      notes: customNotes,
    },
    null,
    2
  ) + '\n'
);

// 2. api/version.js
writeFile(
  'api/version.js',
  `export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: ${nextCode},
      versionName: '${argVer}',
      apkUrl: '${apkUrl}',
      winUrl: '${winUrl}',
      macUrl: '${macUrl}',
      notes: ${JSON.stringify(customNotes)},
    })
  );
}
`
);

// 3. package.json
const pkg = readJson('package.json');
pkg.version = argVer;
pkg.description = 'LK Dubber — Free Browser-Based AI Khmer Video Dubbing Studio';
pkg.scripts = pkg.scripts || {};
pkg.scripts['version:bump'] = 'node scripts/bump-version.js';
writeFile('package.json', JSON.stringify(pkg, null, 2) + '\n');

// 4. desktop/package.json (Windows .exe & macOS .dmg)
const desktopPkgPath = path.join(rootDir, 'desktop/package.json');
if (fs.existsSync(desktopPkgPath)) {
  const desktopPkg = readJson('desktop/package.json');
  desktopPkg.version = argVer;
  desktopPkg.versionCode = nextCode;
  writeFile('desktop/package.json', JSON.stringify(desktopPkg, null, 2) + '\n');
}

// 5. public/index.html
let html = fs.readFileSync(path.join(rootDir, 'public/index.html'), 'utf8');
html = html
  .replace(/(id="stInstalledVerVal">)v[\d.]+(<\/strong>)/g, `$1v${argVer}$2`)
  .replace(/(id="stLatestVerVal"[^>]*>)v[\d.]+(<\/strong>)/g, `$1v${argVer}$2`)
  .replace(/(id="stAboutVerVal">LK Dubber · )v[\d.]+(<\/span>)/g, `$1v${argVer}$2`)
  .replace(/(id="apkStVersionTag">)v[\d.]+(<\/span>)/g, `$1v${argVer}$2`)
  .replace(/(\.\/styles\.css\?v=)[^"]+/g, `$1${argVer}`)
  .replace(/(\.\/lk-auth\.js\?v=)[^"]+/g, `$1${argVer}`)
  .replace(/(\.\/lk-studio\.js\?v=)[^"]+/g, `$1${argVer}`)
  .replace(/(apple-touch-icon(?:-precomposed)?\.png\?v=)[^"]+/g, `$1${argVer}`)
  .replace(/(favicon\.ico\?v=)[^"]+/g, `$1${argVer}`)
  .replace(/(icons\/(?:logo|icon-192)\.png\?v=)[^"]+/g, `$1${argVer}`);
writeFile('public/index.html', html);

// 6. public/lk-studio.js
let studioJs = fs.readFileSync(path.join(rootDir, 'public/lk-studio.js'), 'utf8');
studioJs = studioJs
  .replace(/(getAppVersion\(\) \|\| ')v[\d.]+(')/g, `$1v${argVer}$2`)
  .replace(/(return ')v[\d.]+(';\s*\n\s*\},\s*\n\s*getAppVersionCode)/g, `$1v${argVer}$2`)
  .replace(/(Number\(window\.(?:AndroidBridge|DesktopBridge)\.getAppVersionCode\(\)\) \|\| )\d+/g, `$1${nextCode}`)
  .replace(/(return )\d+(;\s*\n\s*\},\s*\n\s*latestApkUrl)/g, `$1${nextCode}$2`)
  .replace(/(latestApkUrl:\s*')[^']+(')/g, `$1${apkUrl}$2`)
  .replace(/(latestWinUrl:\s*')[^']+(')/g, `$1${winUrl}$2`)
  .replace(/(latestMacUrl:\s*')[^']+(')/g, `$1${macUrl}$2`)
  .replace(/(versionCode:\s*)\d+(,\s*\n\s*versionName:\s*')[\d.]+(')/g, `$1${nextCode}$2${argVer}$3`)
  .replace(/(const latestCode = Number\(meta\.versionCode\) \|\| )\d+/g, `$1${nextCode}`)
  .replace(/(: ')v[\d.]+(';\s*\n\s*this\.latestApkUrl)/g, `$1v${argVer}$2`);
writeFile('public/lk-studio.js', studioJs);

// 7. public/sw.js
let sw = fs.readFileSync(path.join(rootDir, 'public/sw.js'), 'utf8');
sw = sw.replace(/\(v[\d.]+\)/, `(v${argVer})`);
writeFile('public/sw.js', sw);

// 8. android/app/build.gradle
let gradle = fs.readFileSync(path.join(rootDir, 'android/app/build.gradle'), 'utf8');
gradle = gradle
  .replace(/(versionCode\s+)\d+/, `$1${nextCode}`)
  .replace(/(versionName\s+")[\d.]+(")/, `$1${argVer}$2`);
writeFile('android/app/build.gradle', gradle);

// 9. android/app/src/main/java/com/lkdoubbering/app/MainActivity.java
const javaPath = 'android/app/src/main/java/com/lkdoubbering/app/MainActivity.java';
let javaSrc = fs.readFileSync(path.join(rootDir, javaPath), 'utf8');
javaSrc = javaSrc
  .replace(/(DEFAULT_APK_UPDATE_URL = ")[^"]+(")/, `$1${apkUrl}$2`)
  .replace(/(return ")v[\d.]+(";\s*\n\s*\}\s*\n\s*@JavascriptInterface\s*\n\s*public int getAppVersionCode)/, `$1v${argVer}$2`)
  .replace(/(return )\d+(;\s*\n\s*\}\s*\n\s*@JavascriptInterface\s*\n\s*public boolean startInAppApkUpdate)/, `$1${nextCode}$2`)
  .replace(/(LK-Dubber-Android\/)[\d.]+/, `$1${argVer}`);
writeFile(javaPath, javaSrc);

console.log(`✅ Bumped LK Dubber cleanly to v${argVer} (versionCode ${nextCode}) across Website, Android (.apk), Windows (.exe), and macOS (.dmg)`);
