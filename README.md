# CSoft IT Solutions

Official portfolio, digital solutions platform, and single Master Admin CMS for **CSoft IT Solutions** — the personal technology brand of **Balwant Kaur Sundarani** (*System Analyst cum Developer | Senior Software Developer | Web & Digital Solutions Developer*).

> **Taglines:** *Turning Ideas into Digital Solutions.* • *Design. Develop. Manage. Grow.*
> **Theme Policy:** Strict Light Theme only (`#FFFFFF`, `#F4F7FA`, `#EFF6FF`, `#0B1F3A`, `#2563EB`, `#00D4FF`, `#E2E8F0`).

---

## 1. Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
- **Backend:** Next.js Route Handlers (REST JSON APIs, server-side validation & authorization)
- **Database & ORM:** PostgreSQL 17 + Prisma ORM (`prisma/schema.prisma`)
- **Security:** `bcryptjs` (cost 12), `jose` HS256 `HttpOnly` signed session cookies, HMAC-bound CSRF tokens, `Origin` verification, Zod input validation, DB-backed login rate limiting, magic-byte file upload verification
- **Brand Asset Pipeline:** Vector SVG + Resvg PNG + Multi-frame ICO generator (`scripts/generate-brand-assets.ts`)

---

## 2. Project Structure

```text
├── prisma/
│   ├── schema.prisma               # PostgreSQL relational schema (21 models)
│   └── seed.ts                     # Initial verified content seed
├── public/
│   ├── favicon.ico / favicon.svg / site.webmanifest / apple-touch-icon.png
│   └── assets/
│       ├── logos/                  # Primary, compact, CS monogram, icon-only, white-bg, social
│       ├── favicons/               # 16, 32, 48, 150, 180, 192, 512 px icons
│       ├── social/                 # LinkedIn banner, OG image, preview & cover banners
│       ├── illustrations/          # Custom tech illustrations
│       ├── projects/               # LearningPlex showcase & project placeholders
│       └── certificates/           # Non-fabricated certificate placeholder
├── scripts/
│   ├── generate-brand-assets.ts    # Generates SVG/PNG/ICO brand kit
│   ├── setup-admin.ts              # Interactive CLI Master Admin setup
│   ├── reset-admin-password.ts     # Secure CLI Master Admin password reset
│   ├── backup-db.ts                # CLI database JSON snapshot export
│   └── test-suite.ts               # Automated public, CMS & security E2E tests
├── src/
│   ├── app/
│   │   ├── (public)/               # Public light-theme pages
│   │   ├── admin/                  # Master Admin login, one-time setup & 20 CMS modules
│   │   ├── api/                    # Public contact, upload serving & authenticated CMS APIs
│   │   ├── sitemap.ts              # Dynamic XML sitemap
│   │   └── robots.ts               # Search crawler rules (blocks /admin)
│   ├── components/                 # Header, Footer, ContactForm, Portfolio filter, Admin UI
│   └── lib/                        # Prisma client, auth, security, validation, CMS queries
└── storage/uploads/                # Private uploaded media & certificates (UUID filenames)
```

---

## 3. Environment Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Configure `DATABASE_URL`, a strong random `SESSION_SECRET` (at least 32 characters), and `NEXT_PUBLIC_SITE_URL`.
3. Never commit `.env` or secrets to version control.

---

## 4. Installation, Database Migrations & Seeding

1. Install dependencies:
   ```bash
   npm install
   ```
2. Generate Prisma Client & apply PostgreSQL migrations:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```
3. Seed initial website content (settings, homepage, about, 12 services, LearningPlex & portfolio, career timeline, skills, education, recognition placeholder, SEO defaults, navigation, social links):
   ```bash
   npm run db:seed
   ```
4. (Optional) Regenerate branding assets:
   ```bash
   npm run assets:generate
   ```

---

## 5. Initial Master Admin Setup & Password Reset

Only **one** Master Admin account exists. Public registration is disabled. No default password is ever hardcoded.

- **Option A — One-Time Web Setup Wizard:** Start the app and visit `/admin/setup`. Once created, `/admin/setup` permanently locks and redirects to `/admin/login`.
- **Option B — Secure CLI Setup:**
  ```bash
  npm run admin:setup
  ```
- **Password Reset (CLI):**
  ```bash
  npm run admin:reset
  ```
  Changing the password (via `/admin/security` or CLI) increments `sessionVersion` and immediately invalidates all prior sessions.

---

## 6. Development & Testing

Start the development server:
```bash
npm run dev
```

Run automated verification (build + public pages + CMS auth/CSRF/CRUD/upload/security tests):
```bash
npm run test:e2e
```

---

## 7. Free Cloud Hosting (Vercel + Neon PostgreSQL)

Uploaded CMS files (`Media.data`) are stored directly in PostgreSQL, so the project deploys cleanly to serverless hosts with no lost uploads:

1. Push this repository to a **private GitHub repo**.
2. Create a free PostgreSQL database on **Neon** (`neon.tech`) and copy its `DATABASE_URL`.
3. Import the repo into **Vercel** (`vercel.com`), set the project name (e.g. `csoftit13` for `csoftit13.vercel.app`), and configure Environment Variables:
   - `DATABASE_URL` = Neon PostgreSQL connection string
   - `SESSION_SECRET` = 64-character random hex string
   - `NEXT_PUBLIC_SITE_URL` = `https://csoftit13.vercel.app`
   - `COOKIE_SECURE` = `"true"`
4. Vercel runs `npm run vercel-build` (`prisma generate && prisma migrate deploy && npm run db:seed && next build`) automatically.
5. Visit `/admin/setup` immediately after first deploy to create your single Master Admin account.

---

## 8. Production VPS Deployment Checklist

- Set `NODE_ENV=production`, `COOKIE_SECURE="true"`, a unique 64+ character `SESSION_SECRET`, and `NEXT_PUBLIC_SITE_URL="https://yourdomain.com"`.
- Run `npm run prisma:deploy` against your production PostgreSQL instance.
- Build and run behind an HTTPS-terminating reverse proxy (Nginx / Caddy / Cloud Platform):
  ```bash
  npm run build
  npm run start
  ```
- Verify DNS A/AAAA/CNAME records and SSL/TLS certificates (`https://` redirect enabled).
- Upload authentic certificates (e.g. LearningPlex Certificate of Appreciation) and genuine project screenshots from `/admin/certificates` and `/admin/portfolio`.
- Schedule regular off-site PostgreSQL backups (`pg_dump -Fc csoft_db > backup.dump`) and store snapshots outside `public/`.

---

## 8. Backup & Restore

- **Authenticated Admin Snapshot:** Download JSON snapshot from `/admin/backup` (or `npm run db:backup`, saved to gitignored `backups/`).
- **PostgreSQL Native Backup:**
  ```bash
  pg_dump -U postgres -d csoft_db -F c -f csoft_backup.dump
  ```
- **PostgreSQL Restore:**
  ```bash
  pg_restore -U postgres -d csoft_db --clean --if-exists csoft_backup.dump
  ```

---

## 9. Security Summary

- Passwords hashed with `bcryptjs` (cost 12); never returned in API responses.
- Sessions stored in `HttpOnly`, `SameSite=Lax` signed JWT cookies with `sessionVersion` revocation.
- All CMS state-changing endpoints enforce `Origin` validation, `X-CSRF-Token` verification, and server-side session checks.
- Login attempts are rate-limited (5 failures per 15 minutes per IP + account lockout) and logged to `AdminActivityLog`.
- File uploads check MIME type, max size (5 MB), and binary magic bytes; files are stored with random UUID names under `storage/uploads/`.
- Contact form enforces Zod validation, honeypot spam trap, submission timing check, and IP-hashed rate limiting.
- Optional SMTP email notifications: configure `SMTP_*` and `ADMIN_NOTIFY_EMAIL` in `.env` if desired; contact enquiries are always persisted securely to PostgreSQL and visible in `/admin/enquiries`.
