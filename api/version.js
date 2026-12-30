export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      versionCode: 9,
      versionName: '0.0.13',
      apkUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Doubbering.apk',
      notes: "កែអានអក្សរលើវីដេអូឱ្យត្រូវ ១០០% + បំបាត់សំឡេងរំខាន + កែ Background ទាំងអស់សម្រាប់ Light & Night Mode (v0.0.13)។",
    })
  );
}
