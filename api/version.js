export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: 12,
      versionName: '0.0.12',
      apkUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber.apk',
      winUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber-Setup.exe',
      macUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber.dmg',
      notes: "ដាក់ឡូហ្គោថ្មី LK Dubber លើ Website, Android (.apk), Windows (.exe), និង macOS (.dmg) — v0.0.12។",
    })
  );
}
