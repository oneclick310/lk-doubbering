export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: 5,
      versionName: '0.0.1',
      apkUrl: 'https://github.com/oneclick310/lk-doubbering/releases/download/v1.0.0-apk/LK-Doubbering.apk',
      notes: 'ប្តូរជំនាន់មក v0.0.1 + បង្កើនល្បឿនចាក់វីដេអូ និងសំឡេងបកប្រែខ្មែរឱ្យរលូន 100% និងបង្ហាញប៊ូតុង Setting ទាំងលើ Website និង App។',
    })
  );
}
