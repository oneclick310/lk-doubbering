export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: 8,
      versionName: '0.0.12',
      apkUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Doubbering.apk',
      notes: "អាប់ដេតប្រព័ន្ធ Version ស្វ័យប្រវត្តិ (v0.0.12) + Layout 3 ជួរ Computer + ភ្ជាប់ GitHub ថ្មី umlork2021-stack។",
    })
  );
}
