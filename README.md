# LK Dubber — Free AI Khmer Video Dubbing Studio

A 100% free-tier-friendly, cross-platform AI Khmer video dubbing studio (**Website PWA**, **Android `.apk`**, **Windows `.exe`**, and **macOS `.dmg`**). Transcribe, translate, and synthesize natural Khmer voices (**Piseth ♂** & **Sreymom ♀**) while keeping your video files private on your device.

## Platforms & Installers
- **Website (PWA)**: Deploy directly on Vercel or run locally (`npm start`) — installable directly from your browser.
- **Android (`.apk`)**: Native WebView wrapper in [`android/`](android/) with in-app self-updater (`LK-Dubber.apk`).
- **Windows (`.exe`)**: Electron NSIS installer in [`desktop/`](desktop/) with in-app self-updater (`LK-Dubber-Setup.exe`).
- **macOS (`.dmg`)**: Universal (Apple Silicon + Intel) Electron DMG installer in [`desktop/`](desktop/) with in-app self-updater (`LK-Dubber.dmg`).

All platforms share the same **Settings → Updates → Update App** flow right inside the app, synchronized via `/api/version` and `public/apk-version.json`.

## Version Management (`0.0.10` → `0.0.11` → ...)
Bump the version across Website, Android `.apk`, Windows `.exe`, and macOS `.dmg` in a single command:
```bash
npm run version:bump
# or specify a version & notes:
node scripts/bump-version.js 0.0.11 --notes "Release notes..."
```

## Run Locally
```bash
npm start
# Open http://localhost:3000
```

## Build Desktop Installers Locally
```bash
cd desktop
npm install
npm run build:win   # Windows (.exe)
npm run build:mac   # macOS (.dmg)
```
