const { contextBridge, ipcRenderer } = require('electron');
const pkg = require('./package.json');

const APP_VERSION = pkg.version ? `v${String(pkg.version).replace(/^v/, '')}` : 'v0.0.10';
const APP_VERSION_CODE = Number(pkg.versionCode) || 10;

function getPlatformLabel() {
  if (process.platform === 'win32') return 'Windows App (.exe)';
  if (process.platform === 'darwin') return 'macOS App (.dmg)';
  return 'Desktop App';
}

contextBridge.exposeInMainWorld('DesktopBridge', {
  isDesktop: true,
  platform: process.platform,
  getPlatformLabel: () => getPlatformLabel(),
  getAppVersion: () => APP_VERSION,
  getAppVersionCode: () => APP_VERSION_CODE,
  startInAppUpdate: (downloadUrl) => ipcRenderer.invoke('desktop:start-update', downloadUrl),
  openExternalUrl: (url) => ipcRenderer.invoke('desktop:open-external', url),
  onUpdateProgress: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const listener = (_event, info) => callback(info);
    ipcRenderer.on('desktop:update-progress', listener);
    return () => ipcRenderer.removeListener('desktop:update-progress', listener);
  },
});
