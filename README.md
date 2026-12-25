# LK Doubbering — Free AI Khmer Video Dubbing Studio

A 100% free-tier-friendly, browser-based AI Khmer video dubbing studio. Transcribe, translate, and synthesize natural Khmer voices (**Piseth ♂** & **Sreymom ♀**) right in your browser while keeping your video files 100% private on your device.

## Features
- **100% Local Video Privacy**: Video files (`MP4`, `MOV`, `WebM`) never leave your device.
- **Multi-Key Google Gemini Rotation**: Add multiple free Google AI Studio keys stored locally with Web Crypto AES-GCM hardware-salted encryption, automatic rate-limit rotation, key verification (`✓ Check keys`), and live model loading (`↻ Load Models`).
- **Natural Free Khmer Voices**: Built-in `/api/tts` serverless route for Microsoft Edge Neural Khmer voices (`km-KH-PisethNeural` & `km-KH-SreymomNeural`), with automatic fallback to Google Gemini Native TTS.
- **Timeline Auto-Fit & Time-Compression**: Automatically synchronizes and time-compresses Khmer voice clips to match original video timing.
- **Interactive Khmer Script Editor**: Click timestamps to seek, toggle between `♂ Piseth` and `♀ Sreymom`, edit Khmer text inline, add/delete lines.
- **Exports**: Download `.srt` subtitles, `.wav` dubbed Khmer audio, or export a frame-accurate dubbed video with optional burned-in Khmer subtitles directly in the browser.
- **System Diagnostics**: Live filterable terminal (`All`, `Gemini AI`, `Voice & Audio`, `Issues / Retries`) with Auto-scroll, Copy, and Clear.

## Run Locally
```bash
npm start
# Open http://localhost:3000
```

## Deploy for Free on Vercel
Push this folder to GitHub and import it on [Vercel](https://vercel.com) — zero build configuration required (`vercel.json` and `/api/tts.js` are ready out of the box).
