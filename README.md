<<<<<<< HEAD

=======
# REWIND — 360-Day Memory & Focus Studio

A calm, kinetic personal workspace that stores **360 days** of your focus sessions, tasks, goals, Bubble Flow pillars, and evening reflections locally in your browser — and installs cleanly on your **laptop** with a **floating always-on-top study widget**.

## Features

- **360-Day Memory Vault (`Rewind`)**: Rolling local archive with interactive 360-day heatmap (`Focus` / `Tasks` / `Energy` lenses), day-by-day replay inspector, real computed pattern insights, and one-click JSON export/import backups.
- **Installable Laptop App (PWA)**: Works offline with cached fonts and assets, installs as its own desktop window (Windows/Mac/Chrome/Edge/Safari Add to Dock), and adds dock/taskbar shortcuts (`Focus`, `Flow`, `Rewind`).
- **Floating Study Widget**: Pop out a mini always-on-top countdown timer over your PDFs, lecture slides, or VS Code (uses Document Picture-in-Picture on Chrome/Edge with an automatic in-app corner dock fallback).
- **Study Studio (`Focus`)**: `15/3`, `25/5`, `50/10`, and `90/15` study/break cycles, fullscreen **Zen mode**, offline Web Audio soundscapes (**Brown noise**, **Soft rain**, **Focus hum**), **Distraction Parking Lot** scratchpad (turn any thought into a task in 1 click), study science tips, and `Space` / `R` keyboard shortcuts.
- **Interactive Particle Studio & Up Next**: Dynamic cursor-reactive particle typography paired with a one-click **Up Next** task launcher that loads your highest-priority item directly into Focus.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Jump to any tab, start a focus block, pop out the floating widget, scatter particles, toggle theme/sound, export JSON backups, or download the source ZIP.

## Quick Start

### Option 1: Open Instantly (No Terminal)
Double-click **`index.html`** — it **is** the complete standalone offline app (all HTML, CSS, and JavaScript inlined into one file), so it opens the full REWIND studio directly in your browser with no server and no internet needed. Fonts load from Google Fonts when online and fall back gracefully offline. To regenerate `index.html` from the latest source after editing, run `npm run build:offline`.

### Option 2: Run Locally in VS Code

```bash
npm install
npm run dev
```

Open `http://localhost:3000/dev.html` (opens automatically). `index.html` is the generated offline app — edit the source in `src/` and run `npm run build:offline` to rebuild it.

## Build & Run Tests

```bash
npx tsx --test src/lib/daymarkLogic.test.ts src/lib/bubbleFlowLogic.test.ts src/lib/kineticEffects.test.ts src/lib/rewindArchive.test.ts src/lib/studyLogic.test.ts
npm run lint
npm run build
```

## Rebuild the Single-File Offline App

After editing the source, regenerate the double-clickable `index.html`:

```bash
npm run build:offline
```

This bundles `src/` (one self-contained JS + CSS payload, no service worker, dynamic imports merged) and inlines it into `index.html` via `vite.singlefile.config.ts` + `scripts/make-offline.mjs`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial REWIND commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Privacy Note

All tasks, goals, habits, scratchpad thoughts, and 360-day history stay inside your browser's `localStorage`. No cloud account, tracking, or external API key is required.
>>>>>>> 080b27a (Initial commit)
>>>>>>> 05d94b2 (Initial commit)
