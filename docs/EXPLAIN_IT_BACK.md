# Explain It Back: 15 Plain Questions & Answers

Use this guide to review and verify your understanding of every architectural, security, and operational concept in this platform.

---

### 1. What does the `check:setup` script do, and why did we build it before writing app code?
**Answer:** It verifies the developer environment (Node LTS, Git, credentials, `.env` files, `.gitignore` protections) so that missing prerequisites are caught immediately with single-line fixes rather than failing unpredictably later.

### 2. Why is Rule 0 protected, and what does it prevent?
**Answer:** Rule 0 defines the platform mission: domains are runtime data, not code rewrites. Protecting it prevents accidental drift where someone hardcodes a specific domain (like AI Datasets) into the application source code.

### 3. How does the frontend handle workshops without hardcoding any domain categories?
**Answer:** In `dataService.js`, the `extractUniqueDomains()` function inspects the loaded workshops dynamically and generates domain filter chips from the data itself.

### 4. How is workshop status (`Open`, `Closed`, `Completed`) calculated?
**Answer:** It is dynamically computed at runtime by comparing the current system time (`new Date()`) against `workshop.endDate` and `workshop.registrationClosesAt`.

### 5. Why are there zero learner emails or phone numbers stored in the database?
**Answer:** Per Rule 9, learner privacy is strictly protected. Registration occurs via Google Form and payment is reconciled manually via UPI. Public verification requires only the recipient's name and repository URL.

### 6. Why are tutor profiles text-only without portrait photos?
**Answer:** To eliminate vanity credentials and focus strictly on engineering output. Tutors are identified by their verified professional roles and direct code reviews.

### 7. What five fields are returned when verifying a certificate?
**Answer:**
1. `certificateId`
2. `learnerName`
3. `workshopTitle`
4. `issueDate`
5. `projectUrl` (the learner's public GitHub repository)

### 8. Why does the certificate verification page display a QR code?
**Answer:** The QR code encodes the canonical verification URL (`/verify/:id`), allowing anyone (e.g. an employer reading a resume PDF or paper printout) to scan it with their phone and instantly view the live certificate and GitHub code.

### 9. What is the purpose of `vercel.json` SPA rewrites?
**Answer:** In a single-page React app with React Router, requesting a route like `/verify/CERT-2026-AID-001` directly would result in a static server 404. The rewrite instructs Vercel to route all traffic to `/index.html`, where React Router takes over.

### 10. Why is CSS written without UI frameworks like Tailwind or Bootstrap?
**Answer:** Per Rule 3, plain CSS ensures human-simple code, zero dependency overhead, zero build tooling bloat, and total transparency into how styling tokens and media queries work.

### 11. How does the mobile navigation drawer ensure accessibility?
**Answer:** It uses semantic HTML buttons, `aria-expanded` attributes, clear keyboard focus outlines, and minimum 44px tap targets adhering to Apple/WCAG guidelines.

### 12. What prevents unverified certificates from being issued?
**Answer:** The CLI script `issue-certificate.js` requires explicit confirmation: "Has the lead tutor personally inspected and approved the student project?" If the operator does not answer yes, the process halts immediately.

### 13. What makes the certificate ID unguessable?
**Answer:** It incorporates 4 cryptographically secure random bytes generated with Node's `crypto.randomBytes()`, preventing sequential enumeration attacks.

### 14. How does the platform work on Vercel without a database connection?
**Answer:** The client `dataService.js` attempts to query the backend API if `VITE_API_URL` is set, but gracefully falls back to rich embedded seed data if running standalone on Vercel.

### 15. How do you add a new workshop domain in the future?
**Answer:** You simply add a new workshop record (via `npm run workshop:add` or JSON entry) with the new domain name (e.g., `Image Processing` or `DSA & Systems`). The platform automatically displays the new category without any code changes.
