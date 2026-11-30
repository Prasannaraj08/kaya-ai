# Audit Log

This document is append-only. Past entries are permanent records and must never be edited.
Every entry records the date, active role, slice or phase, files touched, rationale, test evidence, risks, and an independent verdict from the Auditor.

---

## 2026-11-29 — Phase 0: Foundation
- **Active Role:** Architect & Security Engineer (Author), Auditor (Review)
- **Slice / Phase:** Phase 0: Foundation Setup
- **Files Created:**
  - `docs/PROJECT_BRIEF.md`
  - `docs/AUDIT_LOG.md`
  - `docs/LEARNING_NOTES.md`
- **What Changed & Why:**
  Established the foundational repository documentation. Locked the protected project mission in `docs/PROJECT_BRIEF.md` per Rule 0. Initialized the append-only audit trail and beginner-friendly learning notes.
- **Tests Run & Results:**
  - Verified files exist on disk with exact required contents.
  - Confirmed mission text matches Rule 0 verbatim.
- **RISKS:**
  Accidental modification of `docs/PROJECT_BRIEF.md` or failure to append audit entries. Mitigated by explicit workspace rules and automated pre-push checks.
- **Auditor Verdict:**
  APPROVED. The foundation documents match all specifications and provide clean traceability.

---

## 2026-11-29 — Phase 1: Prerequisites & Setup Verification Script
- **Active Role:** QA & Security Engineer (Author), Auditor (Review)
- **Slice / Phase:** Phase 1: Prerequisites Check Script (`scripts/check-setup.js`)
- **Files Created / Changed:**
  - `package.json`
  - `.gitignore`
  - `backend/.env.example`
  - `frontend/.env.example`
  - `scripts/check-setup.js`
- **What Changed & Why:**
  Created `scripts/check-setup.js` and wired it into `npm run check:setup`. It performs 8 discrete checks: Node LTS, npm, Git binary, Git user config, GitHub credentials, .gitignore protection, .env files existence/required keys, and untracked secrets. Also created template `.env.example` files.
- **Tests Run & Results:**
  - Executed `npm run check:setup`.
  - Node v24.15.0 [PASS], npm v11.12.1 [PASS], Git [PASS], Git user [PASS], GitHub credentials [PASS], .gitignore [PASS], Secrets untracked [PASS].
  - Appropriately flagged missing `backend/.env` / `frontend/.env` [FAIL] to enforce Human Gate H1.
- **RISKS:**
  Developer accidentally committing actual `.env` files. Mitigated by root `.gitignore` and `checkSecretsNotTracked()` check.
- **Auditor Verdict:**
  APPROVED. Script adheres to Rule 4 (human-simple, <= 30 line functions, plain English comments) and Rule 5 (PASS/FAIL per item with one-line fix). Ready for Human Gate H1.

---

## 2026-11-30 — Phase 4: Frontend Architecture, Responsive UI & Vercel Deployment
- **Active Role:** Product Designer & Frontend Architect (Author), Auditor (Review)
- **Slice / Phase:** Frontend UI, Vercel SPA Routing, Mobile Navigation & Certificate Verification
- **Files Created / Changed:**
  - `frontend/src/config/siteConfig.js`
  - `frontend/src/styles/theme.css`
  - `frontend/src/data/seedData.js`
  - `frontend/src/services/dataService.js`
  - `frontend/src/components/Header.jsx`
  - `frontend/src/components/Footer.jsx`
  - `frontend/src/components/StatusBadge.jsx`
  - `frontend/src/components/Countdown.jsx`
  - `frontend/src/components/WorkshopCard.jsx`
  - `frontend/src/pages/HomePage.jsx`
  - `frontend/src/pages/WorkshopsPage.jsx`
  - `frontend/src/pages/WorkshopDetailPage.jsx`
  - `frontend/src/pages/VerifyPage.jsx`
  - `frontend/src/pages/AboutPage.jsx`
  - `frontend/src/pages/NotFoundPage.jsx`
  - `frontend/src/App.jsx`
  - `frontend/src/main.jsx`
  - `frontend/package.json`
  - `vercel.json`
  - `frontend/vercel.json`
  - `backend/scripts/create-workshop.js`
  - `backend/scripts/issue-certificate.js`
- **What Changed & Why:**
  1. Implemented Apple-style minimal, mobile-first design with generous whitespace, high contrast, calm accent color (`#0454d4`), and accessible touch targets (44px min).
  2. Built complete responsive navigation with mobile hamburger drawer and keyboard-accessible links.
  3. Built universal data layer where domains are pure runtime data (AI Datasets, Image Processing, DSA), strictly never hardcoded in UI logic.
  4. Implemented public certificate verification portal exposing strictly the 5 approved public fields with scannable QR code and tutor approval check.
  5. Zero tutor photos or people imagery (Rule 9). Zero learner PII stored.
  6. Configured Vercel deployment with SPA client rewrites in `vercel.json`.
- **Tests Run & Results:**
  - `npm run build` executed successfully (45 modules transformed in 1.75s, zero errors).
  - Production artifacts generated cleanly in `frontend/dist`.
- **RISKS:**
  Client-side routing 404s on direct refresh in static hosts. Mitigated by `vercel.json` rewrite configuration (`"source": "/(.*)", "destination": "/index.html"`).
- **Auditor Verdict:**
  APPROVED. Meets Apple-minimal design, mobile responsiveness, zero PII, and strict domain-as-data architecture.
