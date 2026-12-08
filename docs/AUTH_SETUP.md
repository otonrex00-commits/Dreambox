# Dreambox authentication setup

Dreambox uses Supabase Auth with the Next.js App Router and `@supabase/ssr`.

## Environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`: the Dreambox Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: the project's publishable key.

The publishable key is designed for browser use and is protected by database grants and RLS. Never put a Supabase secret or legacy service-role key in a `NEXT_PUBLIC_*` variable, browser code, or Git.

## Supabase Auth URL configuration

Before testing hosted email verification or password resets, configure the Supabase Auth URL settings:

1. Set the Site URL to the canonical Dreambox web origin.
2. Add the local development callback, `http://localhost:3000/auth/callback`, to the redirect allow list.
3. Add the exact Vercel preview and production callback URLs when those deployments exist:
   - `https://YOUR-PREVIEW-DOMAIN/auth/callback`
   - `https://YOUR-PRODUCTION-DOMAIN/auth/callback`
4. Use the same origin for the password-reset callback, with `/auth/callback?next=/account`.

Do not add wildcard redirect domains unless there is a clear need. Keep the allow list limited to origins controlled by Dreambox.

## Implemented flows

- Email/password registration with display name metadata.
- Email/password sign-in.
- Email verification code exchange at `/auth/callback`.
- Password reset email request.
- Server-side session refresh in `middleware.ts`.
- Server-side profile session check using `auth.getUser()`.
- POST sign-out at `/account/signout`.
- Database trigger creates the account profile and default viewer profile after signup.

## Verification checklist

Before enabling public account creation:

- Configure the Auth Site URL and redirect allow list.
- Confirm email delivery and verification on the deployed domain.
- Test registration, duplicate email, invalid password, sign-in, sign-out, expired session and password reset.
- Confirm unauthenticated users are redirected away from `/profile`.
- Test two separate accounts and verify neither can read or change the other's profile rows.
- Review Supabase security issues after schema or policy changes.

The demo catalogue and its watchlist interactions are still preview data. They are not yet synchronized to the database. Do not treat a demo title as licensed or playable content.
