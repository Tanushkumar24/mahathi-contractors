# Netlify deployment

Published website: https://mahathi-contractors-vijayawada.netlify.app

Netlify project ID: `87555011-3e12-4218-9909-6bd5fa29c0c0`.
Continuous deployment currently tracks `codex/mobile-login-netlify`.
The existing GoDaddy domain has not been moved to this deployment.
Check `/api/health` before relying on database-backed features.

The React website and Express API can run in one Netlify project. The database
remains in the existing Supabase project, and authentication uses the existing
Firebase project. A separate always-running Railway service is optional.

## Build and routes

- Repository: https://github.com/Tanushkumar24/mahathi-contractors
- Base directory: repository root
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- Node version: 22

The checked-in `netlify.toml` configures these settings and sends `/api/*`
requests to the Express function before the React routing fallback. The build
sets `VITE_API_URL=/`, so browsers use the same origin for the website and API.
Backend secrets must never use the `VITE_` prefix.
The build explicitly includes development dependencies so Vite is installed
even when the runtime environment sets `NODE_ENV=production`.

## Backend environment

Configure these values in Netlify with **Functions** scope and redeploy:

- `JWT_SECRET`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY` (PEM key; escaped newlines are supported)
- `NODE_ENV=production`

Signup verification and password resets use Firebase's built-in email links;
they do not require a separate email provider. Only legacy custom email-code
endpoints need Resend or Brevo:
`RESEND_API_KEY` or `BREVO_API_KEY`, plus `SMTP_FROM_NAME` and
`SMTP_FROM_EMAIL` for a verified sender. Existing SMTP configuration is also
supported, but HTTPS delivery is preferable for short-lived functions.

For project/review media uploads, configure `CLOUDINARY_CLOUD_NAME`,
`CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. Netlify uploads are limited
to 3 MB per file by this application. Larger videos need a separate direct
upload flow or an external API host.

`COOKIE_DOMAIN` is optional. Host-only cookies work on the Netlify URL and
custom domains. If it is configured, the API only sets that cookie domain
when the request hostname belongs to it.

## Database and authentication

Use `server/supabase_migration.sql` for a new database. On an existing database,
review and apply `server/migrations/20261026_restrict_user_profiles.sql` to
remove the old anonymous profile-read permission. Firebase sessions are
verified by Express; browser clients should not directly read the users table.

Add the deployed Netlify hostname and custom hostname to Firebase Authentication
authorized domains before testing Google sign-in. Keep the Firebase project
consistent between `src/firebase.js` and the backend service account.

SMS login is not enabled by these changes. Email/password and Google sign-in
remain available, with Firebase email-link verification and guest booking.

## Verification before changing DNS

1. Deploy a preview on the selected Netlify account.
2. Check `/api/health`; it must report `database: connected`.
3. Confirm direct page refreshes work on `/login`, `/services`, and `/book`.
4. Verify email/password, Google sign-in, email delivery, booking creation,
   and account-specific dashboard visibility with an authorized test account.
5. Verify optional media uploads if Cloudinary is configured.
6. Attach the existing domain in Netlify and use the DNS targets Netlify provides
   in GoDaddy. Check TLS on both the apex and www hostnames before switching traffic.

## Free hosting limits

Netlify includes Functions in its Free plan, subject to the account's monthly
usage limits. Free hosting is not unlimited, and provider pricing can change.
Do not enable a paid plan or automatic credit purchases without the owner's
explicit approval.

Official references:
- https://docs.netlify.com/build/frameworks/framework-setup-guides/express/
- https://www.netlify.com/pricing/
- https://firebase.google.com/docs/auth/limits
