# Dreambox data model and service boundaries

This document defines the target backend contract. It is not an applied database migration.

## Core entities
- `accounts`: authenticated owner identity, account status, country, locale, created/updated timestamps.
- `profiles`: account-owned profiles, display name, avatar, profile type, maturity ceiling, PIN hash metadata, active state.
- `devices`: account/profile device registration, platform, app version, last seen, revocation state.
- `titles`: canonical title metadata, type, synopsis, release year/date, runtime, language, maturity rating, publication state.
- `title_people`: cast and crew credits, role, ordering.
- `genres`, `title_genres`: normalized taxonomy.
- `seasons`, `episodes`: series hierarchy and episode metadata.
- `artwork`, `trailers`, `subtitle_tracks`, `audio_tracks`: approved presentation assets and track metadata.
- `rights_deals`: licensor, contract reference, evidence location, status and internal notes.
- `title_rights`: title/deal link, territories, start/end window, allowed plans, ads, rentals, offline, quality and device restrictions.
- `catalogue_collections`, `collection_titles`: editorial and algorithmic rows.
- `watchlist_items`: profile-owned saved titles.
- `watch_progress`: profile/title position, duration, completion and last-played timestamp.
- `playback_sessions`: short-lived playback authorization audit, device, territory, entitlement decision and provider asset reference.
- `subscriptions`, `subscription_events`: plan, provider references, state transitions and verified webhook events.
- `price_books`, `prices`: country/currency/period-specific price configuration.
- `rentals`: title-specific purchase, viewing window and device policy.
- `payment_transactions`, `ledger_entries`: immutable payment and balance accounting records.
- `ad_campaigns`, `ad_decisions`, `ad_events`: ad eligibility, delivery and measurement.
- `parental_controls`: profile maturity and purchase controls.
- `recommendation_events`, `user_preferences`: personalization signals and user controls.
- `admin_roles`, `admin_audit_log`: privileged roles and immutable audit trail.
- `support_cases`: customer support workflow.

## Authorization rules
1. User-facing rows are scoped to the authenticated account and selected profile.
2. Ownership checks use trusted auth identity and server-validated relationships, never client-provided account IDs as proof.
3. Admin authorization uses server-controlled role assignments, not editable user metadata.
4. Every exposed table must have row-level security enabled and explicit policies.
5. Privileged functions are minimized, placed outside exposed schemas where possible, have fixed search paths and explicit grants.
6. Payment provider secrets and media signing secrets remain server-side.
7. Service-role keys must never be shipped to browsers or mobile apps.

## Playback authorization decision
Before issuing a short-lived provider playback token, the server verifies:
- authenticated account and active profile;
- account, profile and device status;
- user territory and title licence window;
- title publication status and approved media asset;
- plan entitlement or valid rental window;
- permitted device count, offline/quality rules and parental maturity ceiling;
- advertising permission if the account is Free;
- provider asset is mapped to this exact title and rights record.

The authorization result is short-lived and auditable. Never expose permanent unrestricted media URLs or provider credentials.

## Payment invariants
- Verify provider webhook signatures server-side.
- Make webhook processing idempotent using provider event IDs.
- Treat the provider's verified event as authoritative; never trust a client success redirect.
- Record immutable transaction/ledger events and reconcile provider settlement.
- Separate subscription state from payment transaction state.
- Apply refunds, chargebacks, cancellation and renewal as explicit state transitions.

## Media pipeline
1. Admin submits a source file and rights evidence.
2. Backend validates upload authorization and file metadata.
3. Video provider ingests and transcodes; webhook status is verified.
4. Admin attaches generated asset IDs and approved captions/audio tracks to the title.
5. Rights review approves publication.
6. Playback service signs a short-lived token only after entitlement checks.

## Suggested service boundaries
- Identity and profiles
- Catalogue and search
- Rights and content operations
- Billing, entitlements and ledger
- Playback authorization and media provider adapter
- Advertising decisioning
- Recommendations
- Notifications and customer support
- Admin and audit

## Required integration secrets
Provision per environment using secret storage: Supabase project URL and publishable key for clients; server-only secret/service key; payment provider credentials and webhook secrets; video provider signing keys; email/SMS provider credentials. Never commit real secrets.
