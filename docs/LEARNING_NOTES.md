# Learning Notes: Building a Full-Stack MERN Project

A beginner-friendly guide explaining every file, function, and architecture decision in this project. Written in plain English so you can confidently explain every single line.

---

## Phase 0: Foundation

### 1. `docs/PROJECT_BRIEF.md`
- **What it does:** It stores the exact core mission of the platform in writing.
- **Why it exists:** In software development, team members or requirements can drift over time. This file is our "single source of truth". Rule 0 explicitly protects it so nobody changes the core product mission by mistake.
- **How data flows:** This is documentation only. It informs all architectural and design decisions.
- **One thing to try:** Open the file and notice how it specifies that future domains (like robotics or web development) are treated as **data** (entries in the database), not as code rewrites.

### 2. `docs/AUDIT_LOG.md`
- **What it does:** It acts as a permanent, append-only flight recorder for every slice of work.
- **Why it exists:** High-performing engineering teams (Google, Apple, Microsoft) do not rely on guesses or verbal claims. Every commit must have an audit entry showing who acted, what changed, how it was tested, any security risks, and an auditor's stamp of approval.
- **How data flows:** Developers and Auditors add entries at the bottom of the log after finishing each slice. Old entries are never edited.
- **One thing to try:** Check the first entry above. Notice how every section is clearly labeled so anyone auditing the code can see exactly why decisions were made.

### 3. `docs/LEARNING_NOTES.md` (this file)
- **What it does:** Explains the project line-by-line and file-by-file in simple English.
- **Why it exists:** Building software with AI should teach you, not confuse you. By reading these notes after each slice, you will understand the fundamentals and be able to explain the entire system to anyone.
- **How data flows:** Read sequentially as the project progresses from Part 1 to Part 10.
- **One thing to try:** Read through the walkthrough after each slice and try the small suggested exercise at the end of each section!

---

## Phase 1: Prerequisites Check Script

### 1. `scripts/check-setup.js`
- **What it does:** Runs automated diagnostics on your machine before any code is built. It checks Node version, npm, Git, credentials, `.gitignore`, and required environment variables.
- **Why it exists:** Real-world engineering teams don't say "it works on my machine" and leave teammates guessing. By writing a check script first, any developer or learner can immediately see what tools they are missing and get a single-line command to fix it.
- **How data flows:** When you type `npm run check:setup`, Node executes `scripts/check-setup.js`. The script runs small shell commands (like `git --version`), checks file contents using `node:fs`, and logs `[PASS]` or `[FAIL]` for each requirement.
- **One thing to try:** Open your terminal and run `npm run check:setup`. Observe how it clearly flags what is missing so you don't have to guess.

### 2. `package.json` & `.gitignore`
- **What they do:** `package.json` manages scripts and project configuration; `.gitignore` tells Git which files (like passwords, secret keys in `.env`, and downloaded dependencies in `node_modules`) must NEVER be uploaded to GitHub.
- **Why they exist:** Security rule #9 is non-negotiable: secrets must never leak into git history. Keeping `.gitignore` at the root guarantees safety from day one.
- **One thing to try:** Open `.gitignore` and confirm that `.env` and `node_modules` are clearly listed.

---

## Phase 4: Frontend Architecture & Vercel Deployment

### 1. `frontend/src/styles/theme.css`
- **What it does:** Sets global design system CSS variables (Apple-minimal aesthetic, calm accent `#0454d4`, generous whitespace, high contrast).
- **Why it exists:** Keeps styles consistent and predictable without heavy UI libraries like Tailwind or Bootstrap. Everything uses standard CSS variables.
- **How data flows:** Loaded once in `main.jsx`, providing styling tokens across all React components.

### 2. `frontend/src/services/dataService.js`
- **What it does:** Centralizes all data fetching for workshops and certificates. Automatically calculates live workshop status (`Open`, `Closed`, `Completed`) against real-time clocks.
- **Why it exists:** Provides transparent fallback to local data when deployed standalone on Vercel without an active MongoDB connection.

### 3. `vercel.json`
- **What it does:** Configures Vercel's build command (`cd frontend && npm run build`), output directory (`frontend/dist`), and Single Page Application (SPA) URL rewrites.
- **Why it exists:** Without SPA rewrites, navigating directly to `/workshops` or `/verify/CERT-2026-AID-001` on Vercel causes a 404 error because the static web server looks for an actual file named `verify/CERT-2026-AID-001.html`. The rewrite rule sends all routes to `index.html`, allowing React Router to handle client-side rendering smoothly.
