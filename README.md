# ARTHA – THE LIFE SAVER

Interactive IoT structural health monitoring and earthquake-like vibration detection web application powered by ESP32, dual MPU6050 (`0x68` / `0x69`), VL53 ToF sensor, and **QUAKE AI** routed through a single server-side `GEMINI_API_KEY` on Cloudflare Pages (`/api/quake`).

## Included Files

- `index.html` — Full frontend dashboard with Light/Dark mode, 20-color palette switcher, Live Hardware / Simulated Demo modes, seismograph canvas, floor-by-floor drift bars, shock simulation, before/after reports with CSV export, post-shock checklist, custom shock lab, Admin Lock (`atharva`), and QUAKE AI assistant.
- `functions/api/quake.js` — Clean single-line-string Cloudflare Pages Function proxy reading `GEMINI_API_KEY` from server environment secrets.
- `wrangler.toml` — Cloudflare Pages configuration.
- `docs/DEPLOYMENT_GUIDE.md` — Step-by-step GitHub upload and Cloudflare Pages deployment guide.
