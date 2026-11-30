# Adding Future Domains as Runtime Data

Per **Rule 0** and `docs/PROJECT_BRIEF.md`, all engineering domains are **pure runtime data**.
You never need to edit React components, CSS files, or router routes to add a new domain.

---

## Step 1: Prepare the Workshop Details
Have the following information ready:
- **Title:** e.g., "Digital Signal Processing for Audio & Embedded Systems"
- **Domain:** e.g., "Embedded Systems" (or any new domain label)
- **Duration:** 3 to 7 days
- **Daily Time:** e.g., "7:00 PM – 8:30 PM IST"
- **Dates:** Start date, End date, and Registration close date
- **Fee:** Registration fee in INR (e.g., 1499)
- **Tutor:** Name and current engineering role (text only, zero images)
- **Summary:** 1-2 sentences on practical outcomes
- **What You Build:** Specific public GitHub project learners will deliver
- **Registration Form:** Official Google Form URL with UPI payment instructions
- **Day-by-Day Syllabus:** 3-5 days of topics

---

## Step 2: Add via Admin CLI
Run the following command from the project root:
```bash
npm run --prefix backend workshop:add
```
Follow the interactive prompts. The CLI will validate your inputs and generate the formatted record.

---

## Step 3: Verify the UI
1. Run the local preview:
   ```bash
   npm run --prefix frontend dev
   ```
2. Navigate to `/workshops`.
3. Notice that your new domain automatically appears as a filter chip at the top of the directory, without touching any UI code!
