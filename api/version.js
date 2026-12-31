export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: 10,
      versionName: '0.0.10',
      apkUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber.apk',
      winUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber-Setup.exe',
      macUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber.dmg',
      notes: "LK Dubber v0.0.10 — ប្តូរឈ្មោះទៅ LK Dubber + ដំឡើងបានលើ Website, Android (.apk), Windows (.exe), macOS (.dmg) និងប៊ូតុង Update ក្នុង App។",
    })
  );
}
