# Dreambox — Complete Product Specification

## Product promise
Dreambox is a premium, multi-device entertainment service for licensed films, series, anime, documentaries and African cinema. Its business model combines a free, ad-supported tier with paid ad-free Premium membership. Optional rentals may be enabled title-by-title where contracts permit.

## Platforms
- Responsive web application and installable PWA.
- Android and iOS applications with shared product behaviour.
- Desktop web experience.
- Smart TV experience designed for remote-control navigation and 10-foot viewing.
- A consistent account, profile, catalogue, entitlement and playback model across devices.

## Consumer experience
### Discovery
- Home feed with editorial collections, continue watching, trending and personalized rows.
- Explore by films, series, seasons, episodes, anime, documentaries, African cinema and curated collections.
- Search title, cast, crew, genre, language and year.
- Filters for content type, genre, language, maturity rating and availability.
- Title detail pages with synopsis, cast, crew, runtime, release date, ratings, trailers, seasons/episodes, related titles and availability.
- Recommendations based on explicit preferences and viewing activity, with controls to reset or disable personalization.

### Playback
- Adaptive bitrate streaming, quality selection, resume position and playback history.
- Subtitle and audio-track selection, playback speed, picture-in-picture and accessible player controls where supported by the platform.
- 4K/HDR only when the source, device, subscription and delivery path support it.
- Downloads only for titles whose contracts permit offline use; downloads must expire/revalidate as required by rights.
- Playback must never use demo catalogue assets as if they were licensed films.

### Account and profiles
- Email/phone registration and sign-in, verification, password reset, session/device management and account deletion.
- Multiple profiles per account, profile avatars, profile-specific history, watchlist, preferences and maturity settings.
- Profile switching and account-level membership.
- Secure PIN-protected child profiles and purchase controls.

### Watchlist and history
- Add/remove titles from watchlist and sync across devices.
- Continue watching and resume position sync.
- Watch history and clear-history controls.
- Downloads library with expiry and device status.

### Membership and monetization
- Free tier: selected titles with advertising only where ad rights are granted.
- Premium monthly and yearly: ad-free playback and eligible premium catalogue; quality/download entitlements depend on title and device rights.
- Optional rental: title-specific price, viewing window and device limits.
- Country-configured pricing and currency display. Never hardcode Nigerian or any other market's price.
- Payments through approved regional providers; webhook verification and idempotent ledger updates required.
- Cancellation, renewal, refunds, failed payments and grace-period handling.

### Advertising
- Ads may play only for Free users and only on titles whose rights explicitly allow advertising.
- Premium users receive ad-free playback.
- Frequency caps, ad-break rules, consent, measurement and regional restrictions.
- Ads must not bypass content age settings or interrupt protected playback flows.

### Family safety
- Profile maturity rating and age category.
- Child profile restrictions, PIN-protected profile switching and purchase controls.
- Enforce restrictions in server-side catalogue and playback authorization, not only in the UI.

## Dreambox Studio (admin)
- Role-protected admin portal with least-privilege roles and audit trail.
- Manage title metadata, artwork, trailers, cast, crew, seasons, episodes, subtitles and audio tracks.
- Upload and validate approved video assets through a secure media pipeline.
- Manage distributor contracts and rights metadata: territory, start/end dates, plan access, ads, rentals, offline rights, device limits and exclusivity.
- Configure price books, promotions, ads, featured rows and editorial collections.
- Review content submissions and contract status.
- Operational dashboards for catalogue, payments, playback failures, ad delivery and customer support.
- No admin permission may be granted from user-editable profile metadata.

## Content supply and rights
- Dreambox-owned productions.
- Licensed distributor catalogues.
- Independent producers and filmmakers under signed agreements.
- Every title must have verified evidence of rights before publication or playback.
- Rights records are granular by country, date window, business model, device and permitted use.
- Netflix and other streaming services are not assumed to be content suppliers; separate distribution agreements are required.

## Non-functional requirements
- Secure by default; least privilege and row-level authorization.
- High availability, observability, backups and incident response.
- Accessible UI: keyboard navigation, visible focus, captions, contrast, screen-reader labels and reduced motion.
- Responsive layouts with touch targets and TV remote focus states.
- Localization, time-zone-aware dates and country-specific price books.
- Privacy-by-design, retention controls, consent and account deletion.
- Performance budgets for first render, search, catalogue images and player startup.

## Current repository implementation status
The current repository contains a responsive web UI preview for home, explore, watchlist, downloads, profile, plans, parental controls, admin preview, account access and a protected-player placeholder. Catalogue data is demo-only. Several interactions are client-side preview state only. Authentication, database persistence, billing, ads, recommendation services, media ingest, DRM and licensed playback are not connected. The admin preview is not an authorization boundary and must not be exposed as a production admin tool until server-side roles are implemented.
