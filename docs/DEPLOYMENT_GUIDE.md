# Step-by-Step GitHub & Cloudflare Deployment Guide

## 1. Upload Files to GitHub
1. Extract `artha-life-saver-v3.zip` on your computer.
2. Upload or create all files inside `artha-life-saver/` in your GitHub repository:
   - `index.html`
   - `wrangler.toml`
   - `README.md`
   - `functions/api/quake.js`
   - `docs/DEPLOYMENT_GUIDE.md`

## 2. Deploy on Cloudflare Pages
1. In Cloudflare Pages, keep **Build output directory** set to `.` and leave **Build command** blank.
2. Deploy or retry deployment so both `index.html` and `functions/api/quake.js` build cleanly.

## 3. Configure Your Single Gemini API Key
1. Open your Cloudflare Pages project -> **Settings** -> **Variables and Secrets**.
2. Add a **Secret** named `GEMINI_API_KEY` with your Gemini API key.
3. Redeploy if needed and use password `atharva` for Admin Lock.
