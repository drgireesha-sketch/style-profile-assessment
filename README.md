# Style Profile — Behavioral Self-Assessment

A single-page web app that runs a short, self-scoring behavioral style
assessment (inspired by the classic DISC framework) and generates a
personalized, downloadable PDF report. No backend, no database — nothing is
stored; the respondent takes the assessment and downloads their own report.

## How it's built

- **React + Vite** — static single-page app, no server required
- **Content is fully single-sourced** in `src/data/` — the question bank,
  scoring logic, style descriptions, role-based narrative variants, and the
  "working with other styles" guidance are all separated from presentation.
  Adding a new role band or tweaking wording never touches the scoring logic.
- **Custom SVG radar chart** (`src/components/RadarChart.jsx`) — no charting
  library dependency.
- **Client-side PDF export** via `html2canvas` + `jspdf` — the report renders
  in the browser and is captured directly into a downloadable PDF.

## Project structure

```
src/
  data/
    questions.js      40-item bank (10 per trait), 4-point scale, no neutral
    styles.js         Style names, colors, descriptions, blend logic
    narratives.js      32 role/tenure-tailored "how this shows up" blocks
    interactions.js    12-block "working with other styles" matrix
  utils/
    scoring.js         Trait scoring, tie-break/blend resolution, shuffle
    pdf.js              PDF export
  components/
    Landing.jsx
    Intake.jsx          Pre-assessment context (experience, tenure, scope)
    Assessment.jsx       Randomized question flow
    Report.jsx            Full report + PDF download
    RadarChart.jsx
  App.jsx                Stage state machine (landing → intake → assessment → report)
```

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Deploy to Vercel

**Option A — via GitHub (recommended)**

1. Create a new GitHub repository and push this project to it:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repo.
3. Vercel auto-detects the Vite framework preset — no configuration needed.
   Build command: `npm run build`. Output directory: `dist`.
4. Deploy. You'll get a shareable `*.vercel.app` link (or attach a custom
   domain under Project Settings → Domains).

**Option B — Vercel CLI (no GitHub required)**

```bash
npm install -g vercel
vercel
```//
Follow the prompts; it will build and deploy directly from this folder.

## Editing content

Everything a non-engineer might want to tweak — question wording, style
names/colors, narrative text, interaction tips — lives in `src/data/*.js` as
plain, commented JavaScript objects. No component code needs to change to
update copy.

## Notes on scoring

- Each trait (D/I/S/C) is scored from 10 items on a 1–4 scale (range 10–40),
  normalized to 0–100%.
- The dominant style is the highest-scoring trait. If the gap between the
  top two scores is 8 percentage points or less, the result is reported as a
  blend (e.g. "Driver–Inspirer") rather than a single style.
- Report narrative tone shifts at 10 years of overall experience
  ("growing" vs. "established"), layered on top of people-management scope,
  which is the primary driver of which narrative block renders.
