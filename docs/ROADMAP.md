# Dreambox Implementation Roadmap

## Phase 1 — Web foundation
- Establish Next.js, TypeScript, linting, and responsive design tokens.
- Build the dark cinematic shell, navigation, home, explore, search, title details, and profile screens.
- Use clearly labelled demo catalogue data with no playable copyrighted media.
- Add loading, empty, offline, and error states.

## Phase 2 — Identity and catalogue
- Connect Supabase Auth.
- Add account profiles and parental-control preferences.
- Create catalogue, metadata, search, watchlist, and continue-watching APIs.
- Apply database migrations, row-level security, and role-based admin access.

## Phase 3 — Monetization
- Configure Free, Premium Monthly, and Premium Yearly plans.
- Add market-specific prices and payment-provider integration.
- Implement verified subscription webhooks, renewals, cancellations, refunds, and payment history.
- Keep entitlement decisions on the server.

## Phase 4 — Authorized video
- Select a video provider after reviewing cost, supported regions, DRM needs, and device compatibility.
- Ingest only owned or licensed assets.
- Add encoding, adaptive streaming, subtitles, audio tracks, and playback progress.
- Enforce territory, licence window, plan, and device restrictions.

## Phase 5 — Advertising and operations
- Integrate an ad provider for eligible Free playback.
- Guarantee Premium playback is ad-free.
- Build admin workflows for catalogue metadata, rights, pricing, and publication.
- Add audit logs, analytics, monitoring, and support tools.

## Phase 6 — Additional clients
- Build Android and iOS clients with Flutter.
- Adapt the experience for remote-control navigation and Smart TV screens.
- Add offline downloads only for titles whose contracts explicitly permit them.

## Launch criteria
- Rights and territory checks pass automated tests.
- Payment and subscription lifecycle tests pass.
- Security review and access-control tests pass.
- Playback quality and device compatibility are verified.
- Privacy policy, terms, refund policy, and customer-support processes are ready.
