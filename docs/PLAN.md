# Implementation Plan: Workshop & Certification Platform

Approved Phase 2 Plan (Guide Part 3).

## 1. Feature List
- **Universal Workshops Catalog:** Domain-agnostic catalog filtered by dynamic domain chips (loaded from data).
- **Workshop Detail & Registration:** Shows schedule (1-1.5 hrs/day, Google Meet), tutor details (text only), curriculum, fee, and external Google Form link.
- **Computed Status Engine:** `Open`, `Closed`, and `Completed` computed dynamically from current system time vs. `registrationClosesAt` and `endDate`.
- **Cryptographic Certificate Verification:** Long unguessable crypto ID lookup via rate-limited API, displaying only public verification fields.
- **QR Code & Outbound Project Link:** Resolves directly to the student's verified GitHub repository.
- **Local CLI Admin Tools:** Secure terminal-only scripts (`npm run workshop:add` and `npm run certificate:issue`) that write PDF certificates with QR codes into a gitignored directory. Zero admin logins or passwords on the web.

## 2. Architecture Sketch
```
┌─────────────────────────────────────────────────────────────┐
│                 React Client (Vite + Router)                │
│   - Plain CSS (theme.css, siteConfig.js - 1 accent colour)  │
│   - Mobile-First Responsive Design (Handheld to Desktop)    │
│   - Pages: Home, Workshops, Workshop Detail, Verify, About  │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTPS / REST (CORS restricted)
┌──────────────────────────────▼──────────────────────────────┐
│                    Express REST API Engine                  │
│   - Helmet, Rate-Limiting, JSON body limit (10kb)           │
│   - GET /api/health                                         │
│   - GET /api/workshops (?domain=) & GET /api/workshops/:slug│
│   - GET /api/certificates/:id (Public fields only)          │
└──────────────┬──────────────────────────────┬───────────────┘
               │ Mongoose ODM                 │ Local CLI (Founder/Tutor)
┌──────────────▼──────────────┐┌──────────────▼───────────────┐
│     MongoDB Atlas Cluster   ││  Local CLI Admin Scripts     │
│   (or in-memory for dev)    ││  - npm run workshop:add      │
│  - Workshops Collection     ││  - npm run certificate:issue │
│  - Certificates Collection  ││  - PDF generator + QR code   │
│  (Zero learner PII stored)  ││  (Strict zero PII stored)    │
└─────────────────────────────┘└──────────────────────────────┘
```

## 3. Data Models

### `Workshop`
- `title` (String, required, trimmed)
- `slug` (String, required, unique, indexed, trimmed)
- `domain` (String, required, indexed, trimmed) — *Domain is data only, e.g., "AI Datasets"*
- `durationDays` (Number, required)
- `dailyTime` (String, required, e.g., "1.5 hours/day, Google Meet")
- `startDate` (Date, required)
- `endDate` (Date, required)
- `registrationClosesAt` (Date, required)
- `fee` (Number, required, in INR)
- `tutorName` (String, required, trimmed)
- `tutorRole` (String, required, trimmed) — *Text only, no images*
- `summary` (String, required)
- `dayOutline` (Array of `{ day: Number, topics: String }`)
- `whatYouBuild` (String, required)
- `registerUrl` (String, required, Google Form URL)
- *`status` (Virtual/Computed)*: `Open` if `now < registrationClosesAt`, `Closed` if `registrationClosesAt <= now <= endDate`, `Completed` if `now > endDate`.

### `Certificate` (Strictly Zero PII)
- `certificateId` (String, required, unique, indexed, unguessable crypto string)
- `learnerName` (String, required, trimmed)
- `workshop` (ObjectId ref to `Workshop`, required)
- `workshopTitle` (String, required)
- `issueDate` (Date, required, defaults to now)
- `projectUrl` (String, required, validated GitHub repository URL)
- *Notice:* No learner email, phone number, or payment screenshot is stored.

## 4. Edge Cases Matrix
| Layer | Edge Case | Expected Handling |
| :--- | :--- | :--- |
| **API** | Unknown workshop slug | Clean JSON `404 Not Found` (never stack trace) |
| **API** | Malformed certificate ID / non-existent | Clean JSON `404 Certificate not found` |
| **API** | Overly long / non-alphanumeric certificate ID | Validation error, blocked before database query |
| **Security** | Excessive verification lookups | `429 Too Many Requests` via `express-rate-limit` |
| **Security** | Non-whitelisted frontend origin | CORS rejection |
| **Business Logic** | Past registration deadline | Status transitions to `Closed`; Register button hidden |
| **Admin CLI** | Tutor verification unconfirmed | CLI rejects certificate issuance immediately |
| **Admin CLI** | Invalid GitHub URL format | Validation error; refuses to issue certificate |

## 5. Phase 4 Slices (Exact Order)
1. Server skeleton: `GET /api/health`, helmet, strict CORS from `FRONTEND_ORIGIN`, JSON size limit, clean error handler.
2. Workshop model, seed script with one sample AI Datasets workshop, `GET /api/workshops` with optional `?domain=` filter and computed status. Tests for status helper and filter.
3. `GET /api/workshops/:slug`, with a clear 404 for unknown slugs.
4. Certificate model, secure ID generator, `GET /api/certificates/:id` returning only the public fields, rate limited. Tests: valid ID, unknown ID, empty, spaces-only, wrong characters, overly long ID.
5. Admin scripts: `npm run workshop:add` and `npm run certificate:issue`. Issue script enforces tutor verification, GitHub URL validation, PDF generation with QR code pointing to student's project, and gitignored `certificates-out` output.
6. Frontend shell: router, layout, navigation, footer, `theme.css`, `siteConfig.js`, API helper using `VITE_API_URL`, loading/error states, not-found page. Mobile-first responsive structure.
7. Workshops page: domain filter chips, cards with domain tag, duration, daily time, fee, status badge, View Details.
8. Workshop Detail page: outline, tutor name/role as text, what you will build, fee, deadline, Register button opening Google Form in new tab (hidden when closed), tutor verification notice.
9. Home page: hero, featured upcoming workshop card with registration countdown helper (unit tested), three steps.
10. Verify Certificate page and route `/verify/:id`: input, result card with verified badge and project link, clear not-found state, loading/error states.
11. About and Contact page: mission, tutor names and roles as text, contact email from `siteConfig.js`.
12. Quality pass: accessibility, responsive check at phone and desktop widths, confirm no images of people, confirm secrets/personal data rules, run all tests and frontend build.
