# AUDIOLUX AI — PWA Starter Kit

**Your World. Your Library. Your Voice.**

A ready-to-deploy Progressive Web App (PWA) for reading PDFs, books, and articles with **Gemini HD TTS** (Primary), **ElevenLabs HD TTS** (Optional), and **Local Browser TTS** (Free Offline Fallback).

## Folder Structure
```text
audiolux-pwa/
├── index.html               # Complete AUDIOLUX AI PWA
├── manifest.json            # iOS & Android PWA manifest
├── sw.js                    # Offline shell service worker
├── package.json             # ESM config for Vercel serverless functions
├── .env.example             # Environment variable template
├── icons/
│   ├── apple-touch-icon.png # 180x180 iPhone Home Screen icon
│   ├── icon-192.png         # 192x192 PWA icon
│   └── icon-512.png         # 512x512 PWA icon
└── api/
    ├── status.js            # Safe server-side key status check
    ├── gemini-tts.js        # Primary HD TTS proxy (Gemini)
    ├── gemini-chat.js       # AI Reading Companion proxy (Gemini)
    ├── elevenlabs-tts.js    # Optional HD TTS proxy (ElevenLabs)
    └── elevenlabs-voices.js # Optional ElevenLabs voice list fetcher
```

## Quick Deploy (GitHub + Vercel)
1. Unzip `audiolux-pwa-starter-kit.zip` and upload the contents of `audiolux-pwa/` to a new **private GitHub repository**.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Under **Environment Variables**, add:
   - `GEMINI_API_KEY` = your paid Google AI Studio API key
   - `ELEVENLABS_API_KEY` = *(optional)* your ElevenLabs `sk_...` key
4. Click **Deploy**. No custom build command or `vercel.json` needed.

## Install on iPhone (Safari)
1. Open your live Vercel HTTPS URL in **Safari**.
2. Tap the **Share** button → **Add to Home Screen** → **Add**.
3. Launch **AUDIOLUX** from your Home Screen with your custom Apple icon and lock-screen audio controls.
