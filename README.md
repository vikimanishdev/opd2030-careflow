# OPD 2030 — CareFlow Presentation, Live Demo & Agent View

Interactive 3-in-1 web app for the **OPD 2030 (CareFlow)** team presentation:
- **Present (`P`)** — 16 story-first slides (Intro + 5 stages, Patient View vs Hospital View, 11 story photos)
- **Live Demo (`D`)** — Interactive 12-step patient journey with multi-persona switching (`Divya`, `Lobby Kiosk & Map`, `Gate Admin`, `Triage Nurse`, `Doctor`, `Pharmacist`, `Follow-Up Nurse`) and English / Tamil / Hindi support
- **Agent View (`A`)** — Visual agentic workflow graph with decision branches and tech stack details

## Quick Start (No Server Needed)
Double-click `careflow_opd2030.html` (or `index.html`) to open directly in Chrome or Safari.

Keyboard shortcuts:
- `P` / `D` / `A` — Switch between Present, Demo, and Agent view
- `←` / `→` — Navigate slides or demo steps
- `0` and `1`–`5` — Jump to Intro or Stages 1–5
- `N` — Toggle speaker cues
- `F` — Full screen

## How to Edit & Contribute Your Stage
1. Pull the latest changes:
   ```bash
   git pull origin main
   ```
2. Edit the source file for your part inside `_build/`:
   - `_build/slides.js` — Slide headlines, Patient/Hospital bullets, photos, and speaking cues
   - `_build/personas.js` — Multi-persona Demo screens and the Live Hospital Map
   - `_build/tail.js` — Agent View workflow graphs, nodes, and tech stack
   - `_build/add.css` — Styling and layout
   - `images/` — Story photos used in the slides
3. Rebuild the HTML files:
   ```bash
   python3 build.py
   ```
4. Open `careflow_opd2030.html` in your browser to verify, then commit and push:
   ```bash
   git add .
   git commit -m "Update Stage X"
   git push origin main
   ```
