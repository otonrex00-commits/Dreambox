# Dreambox Product Foundation

## 1. Monetization

### Free
- Access only to titles marked free and available in the viewer's territory.
- Ad-supported playback.
- Standard quality where the source asset and delivery plan support it.
- Watchlist and continue-watching features.

### Premium Monthly
- No in-stream advertisements.
- Access to titles included in the Premium entitlement.
- Higher quality where available and licensed.
- Downloads only when the title's rights permit offline use.

### Premium Yearly
- Same entitlements as Premium Monthly.
- Annual billing at a discounted price configured by an administrator.
- Renewal and cancellation terms shown before checkout.

### Optional rentals
- Per-title rental windows configured from the distributor agreement.
- Rental entitlement expires automatically.
- Rental is unavailable where the title's rights do not permit it.

Prices, taxes, currencies, trial availability, and renewal terms must be configurable by market. Never hard-code a single global price.

## 2. Main application navigation

- Home
- Explore
- Search
- Downloads
- Watchlist
- Profile

Live TV is a later module and must contain only channels Dreambox is authorized to distribute.

## 3. Catalogue model

A catalogue title should support:
- Title, synopsis, release year, runtime, maturity rating.
- Type: movie, series, anime, documentary, or special.
- Genres, languages, cast, crew, and artwork.
- Seasons and episodes for episodic content.
- Trailer metadata.
- Availability status and publication schedule.
- Territory allowlist/blocklist.
- Licence start/end timestamps.
- Permitted plans, rental eligibility, and offline-playback permission.
- Video asset/provider reference, stored privately.

## 4. Entitlement checks

The backend—not the client—decides whether a user may play a title.

Inputs:
- Account and active profile.
- Market/territory.
- Requested title and device.
- Active subscription or valid rental.
- Title licence window and permitted plans.
- Parental-control limits.

The server returns a short-lived playback authorization only after all checks pass. Do not expose permanent provider secrets or unrestricted media URLs in the client.

## 5. Advertising rules

- Ads may be served only for Free-plan playback and only where the title's agreement permits advertising.
- Premium playback must remain ad-free.
- Do not insert ads into titles whose rights prohibit it.
- Record ad impressions and failures without collecting unnecessary personal data.
- Provide clear ad disclosures and privacy controls.

## 6. Admin roles

- **Super Admin:** platform configuration and role management.
- **Catalogue Manager:** metadata, artwork, schedules, and title publication.
- **Rights Manager:** licences, territories, windows, and permitted usage.
- **Finance Admin:** plans, prices, payment reconciliation, and refunds.
- **Support Agent:** limited account and playback troubleshooting access.

All privileged actions require role checks and audit logging.

## 7. Initial database entities

- profiles
- user_profiles
- titles
- seasons
- episodes
- people
- title_credits
- genres
- title_genres
- title_assets
- rights_licences
- title_availability
- plans
- subscriptions
- payments
- rentals
- playback_sessions
- watch_progress
- watchlist_items
- ad_events
- admin_roles
- audit_logs

Use UUID primary keys, UTC timestamps, foreign keys, indexes for common catalogue queries, and row-level security for user-owned records. Secrets and payment-provider credentials belong in server-side secret storage, never database rows readable by clients.

## 8. Release gates

Do not launch paid playback until:
- Rights documentation is recorded for every available title.
- Subscription state is verified server-side.
- Payment success, failure, cancellation, and refund flows are tested.
- Playback authorization rejects expired or out-of-territory rights.
- Premium playback is verified ad-free.
- Free playback respects ad eligibility.
- Account deletion, privacy, and support processes are documented.
