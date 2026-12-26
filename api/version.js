export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: 7,
      versionName: '0.0.11',
      apkUrl: 'https://github.com/oneclick310/lk-doubbering/releases/download/v1.0.0-apk/LK-Doubbering.apk',
      notes: 'បន្ថែមប្រអប់ Gemini API Key 5 ប្រឡោះ + បកប្រែដោយ Gemini + ត្រឡប់មក Online + Logo ថ្មី (v0.0.11)។',
    })
  );
}
