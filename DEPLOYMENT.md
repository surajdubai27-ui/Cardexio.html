# CARDEXIO Official Website — Deployment & Configuration Guide

## Architecture & Honesty Summary

This official website was built inside the existing **Next.js (App Router) + PostgreSQL (Drizzle ORM)** project workspace.

- **No existing Android app source files or Firebase config files were found** in this repository.
- Therefore, **zero Firebase credentials, Firestore collections, redeem codes, courses, ratings, download counts, file sizes, screenshots, or support contact details were invented.**
- The public site displays only verified configuration stored in PostgreSQL and gracefully renders honest empty/placeholder states until you supply your real data.

## Exact Preserved Details

- **APK Download URL**: `https://www.mediafire.com/file/zwn4whx740or7m8/CARDEXIO.apk/file` (always opened externally on MediaFire with `rel="noopener noreferrer"`)
- **Redeem Code Placeholder**: `[YOUR_REDEEM_CODE]`
- **Membership Tier Codes**: `FREE`, `SHADOW_PRO`, `ROYAL_MEMBER` (unverified until updated inside `/admin`)

## Environment Variables

Configure these in `.env` (never commit secrets or expose private keys to `NEXT_PUBLIC_*`):

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Optional: Seed the initial owner admin account via CLI (recommended)
ADMIN_EMAIL=owner@yourdomain.com
ADMIN_PASSWORD=your-strong-password-at-least-12-chars
ADMIN_NAME=CARDEXIO Owner

# Optional: Enable one-time web setup at /admin/login ONLY when zero admins exist
# ADMIN_SETUP_TOKEN=random-long-secret-token

# Optional: Existing Firebase project detection (read-only status in src/lib/firebase-config.ts)
# FIREBASE_PROJECT_ID=
# NEXT_PUBLIC_FIREBASE_API_KEY=
# NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
# NEXT_PUBLIC_FIREBASE_PROJECT_ID=
```

## Database Setup & Seed

```bash
npx drizzle-kit push
npx tsx src/db/seed.ts
```

`src/db/seed.ts` is completely idempotent:
- Seeds default `site_settings` with the exact MediaFire URL
- Seeds the `first-course-free` offer with `[YOUR_REDEEM_CODE]`
- Seeds `FREE`, `SHADOW_PRO`, and `ROYAL_MEMBER` with `isVerified = false`
- Seeds the 8 honest FAQ entries
- Creates an admin account **only** if `ADMIN_EMAIL` and `ADMIN_PASSWORD` (12+ chars) are present in the environment
- Inserts **zero** fake courses, fake screenshots, fake reviews, or fake contact details

## Protected Admin Management (`/admin`)

All `/api/admin/*` endpoints verify an opaque server-side session token hashed in PostgreSQL (`admin_sessions`) with `scrypt` password hashing and `httpOnly`, `SameSite=Lax` cookies.

From `/admin`, the owner can configure:
1. **Exclusive Offer**: Title, real redeem code, eligible course note, status (`placeholder` / `active` / `paused` / `expired`), dates, limit note
2. **Settings & Links**: Announcement banner, hero & about text, APK URL, verified Android compatibility, WhatsApp support, support email, social links JSON
3. **Courses**: Create, publish, and delete verified courses (dedicated pages served at `/courses/[slug]`)
4. **Memberships**: Toggle `Verified` status and enter actual prices and benefits for `FREE`, `SHADOW_PRO`, and `ROYAL_MEMBER`
5. **Screenshots**: Upload HTTPS URLs for real CARDEXIO Android screenshots
6. **FAQs**: Manage FAQ entries
7. **Inquiries**: Review and triage messages submitted through the public Support Inquiry form

## Items Still Requiring Owner Configuration

1. Replace `[YOUR_REDEEM_CODE]` with the real promo code and set offer status to `active` (and expiry date/limits).
2. Enter real courses (or connect your existing verified Firestore schema inside `src/lib/firebase-config.ts`).
3. Upload real CARDEXIO Android screenshots.
4. Set verified minimum Android OS compatibility (if confirmed).
5. Enter verified membership pricing and benefits (`isVerified = true`).
6. Enter verified WhatsApp support number, support email, and official social links.
7. Review and customize `/privacy` and `/terms` template pages for legal compliance.
8. Set `NEXT_PUBLIC_SITE_URL` to your production domain for canonical Open Graph tags, `sitemap.xml`, and `robots.txt`.
