# OLSync Nova

**Sri Lanka G.C.E. O/L Result Reporting & Smart PDF Generator**

A modern, mobile-first web app (Next.js 14 + TypeScript) that monitors whether the
latest G.C.E. O/L results have been released, lets a candidate privately enter
their **own** result, analyzes it, and generates a clean, unofficial A4 PDF report.
Tamil + English UI, dark/light themes, glassmorphism design.

---

## ✨ Features

| Module | What it does |
| --- | --- |
| **Hero + Scanner** | Animated release scanner, live status badge, last-checked time |
| **Live Release Monitor** | Check now / Auto Monitor (15-min safe polling) / Stop, with confidence levels |
| **Result Collection** | Candidate form with required consent checkbox; real collection stays disabled until an official release |
| **Manual Entry Demo** | 9 O/L subjects with A/B/C/S/W/Absent grades |
| **Smart Result Analyzer** | Grade counts, Strong Pass / Pass / Risk verdict, best subjects, subjects to improve, core-subject (Maths/English/Science) risk flags |
| **PDF Report** | jsPDF A4 report with masked index number (`12345****`), watermark "Unofficial PDF Report", source note, generated timestamp |
| **Release Intelligence** | Official / News / Demo source cards, visually separated, with citation fields |
| **Notifications** | Browser Notification API with in-app fallback; email / WhatsApp / SMS marked as future |
| **i18n** | Full Tamil + English label dictionary (`src/lib/i18n.ts`) |

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Requires Node.js 18+.

## 🧪 How demo mode works

There is **no public official API** for O/L results, so the app ships with an
honest demo monitor:

- `GET /api/status` always returns `status: NOT_RELEASED`, `sourceType: DEMO`,
  `confidence: Unverified`, with a 60-second server-side cache so repeated
  clicks never hammer anything.
- Because the status is not `RELEASED`, the **Collect Result** button is
  disabled. Only **Manual Entry Demo** is available — the candidate types their
  own grades, and everything (analysis + PDF) runs fully client-side.
- Demo data is stored in `localStorage` only. Nothing is uploaded anywhere.

The app never fakes a release: news expectations ("mid-June 2026") are shown as
expectations only and never as a confirmed date.

## 🔌 Connecting a real official sync later

All integration points live server-side in `src/app/api/status/route.ts`:

```
checkOfficialResultStatus()  → call an authorised Department of Examinations source
checkNewsMentions()          → poll a curated, trusted news feed
updateReleaseStatus()        → merge + cache the combined status
notifySubscribers()          → fan out email/push/SMS (requires backend + privacy policy)
generateCandidatePDF()       → already implemented client-side (src/utils/pdfGenerator.ts)
```

Rules baked into the architecture:

- **Official-source-first**: `status` may only become `RELEASED` from a verified
  official source. News can raise expectations, never confirm.
- **Safe polling**: client auto-monitor is hard-floored at **15 minutes**
  (`MIN_POLL_INTERVAL_MS`); the server cache rate-limits manual checks.
- **No aggressive scraping**: until an authorised integration exists, the
  monitor is explicitly labelled `DEMO` / `Auto Sync: Future-ready`.

## 🔒 Privacy & legal limitations

- Sri Lanka examination results are **government-owned official data**. The
  official Department of Examinations result portal is the only place to verify
  released results.
- The generated PDF is clearly watermarked **Unofficial** and carries the note:
  *"This is a candidate-generated report. Verify official results through the
  Department of Examinations Sri Lanka."*
- A consent checkbox is required before collecting or generating anything; the
  app must never be used to store or publish another student's result without
  permission.
- Index numbers are partially masked in the PDF (`12345****`).
- All demo data is local-only. Do **not** add any upload path without a
  published backend privacy policy.

## 🗂 Project structure

```
src/
  app/
    layout.tsx, page.tsx, globals.css
    api/status/route.ts        # server-side cached status endpoint
  components/                  # StatusCard, ReleaseMonitor, ResultForm,
                               # ResultAnalyzer, PDFReportCard, SourcePanel,
                               # LanguageToggle, ThemeToggle, NotificationSettings, Hero
  services/                    # statusService (safe polling), notificationService
  lib/i18n.ts                  # Tamil + English dictionary
  types/index.ts
  data/mockSources.ts          # official / news / demo labelled placeholder data
  utils/                       # resultAnalyzer, pdfGenerator (jsPDF)
```

## 📱 Mobile readiness

The UI is mobile-first and the domain logic (`types`, `utils`, `services`,
`lib/i18n`) is framework-agnostic TypeScript, so it can be reused directly in a
React Native / Expo app later. The API route can serve a future mobile client
unchanged.
