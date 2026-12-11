# SplitGrid v7 — 100% All-in-Netlify Fitness PWA + Privacy-Safe Admin Report

**SplitGrid v7** runs **entirely inside Netlify** using **Netlify Functions** (`netlify/functions/api.mjs`) and **Netlify Blobs** (`@netlify/blobs`) — **no Supabase account, no external database, and no email ID or phone number required during signup.**

## Deploy Directly to Netlify (Zero External Services)

### Option A: Connect a GitHub / GitLab Repo (Recommended)
1. Push the extracted folder to a GitHub/GitLab repository.
2. In Netlify Dashboard, go to **Projects → Add new project → Import an existing project** and select your repo.
3. Netlify automatically installs `@netlify/blobs`, bundles `netlify/functions/api.mjs`, and enables `/api/*` + Blobs storage on your live URL.

### Option B: Netlify Dashboard Logged-In Upload or CLI
- Logged into Netlify, upload the project folder (Netlify detects `package.json` and runs the build automatically), **or** run `npm install && npx netlify deploy --prod` from the extracted folder.
- *(Note: Anonymous/logged-out Netlify Drop serves static files only and skips Functions, in which case SplitGrid automatically falls back to single-device Local Vault Mode.)*

## Grant Yourself Admin Access (No SQL Needed)
1. In Netlify Dashboard, open your project → **Project configuration → Environment variables**.
2. Add one variable:
   - **Key:** `ADMIN_USERNAMES`
   - **Value:** `coach_admin` *(or comma-separated usernames like `coach_admin,trainer2`)*
3. Trigger a redeploy (**Deploys → Trigger deploy**).
4. Open your live site and sign up with `coach_admin` (username + password only — no email or phone). The **Admin Report** tab unlocks automatically for that username only.

## Privacy Guarantee
- `splitgrid-private` blob store: holds body weight, height, protein targets, posture notes, equipment, split, and kg weights — accessible **only** to the matching logged-in member.
- `splitgrid-progress` blob store: holds **only** non-personal workout completion, streak, weekly %, muscle groups trained, and 14-day continuation dates — the only store read by the Admin Report.
