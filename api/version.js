export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: 6,
      versionName: '0.0.10',
      apkUrl: 'https://github.com/oneclick310/lk-doubbering/releases/download/v1.0.0-apk/LK-Doubbering.apk',
      notes: 'ជួសជុល OrtRun error 6 + បន្ថែមប៊ូតុង បញ្ចប់ + បិទការចម្លងអក្សរ + កែលម្អ Setting & សំឡេងផ្ទៃខាងក្រោយ (v0.0.10)។',
    })
  );
}
