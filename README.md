# Dreambox

Dreambox is a premium, multi-platform streaming and discovery service for licensed films, series, anime, documentaries, and African cinema.

## Business model

- **Free:** an ad-supported catalogue with clear ad controls.
- **Premium Monthly:** ad-free access to eligible premium titles and higher quality where available.
- **Premium Yearly:** discounted annual access.
- **Optional rentals:** selected releases may be rented when distributor agreements permit.

## Product principles

- Stream only content owned by Dreambox or covered by valid distribution licences.
- Enforce territory, subscription tier, device, release-window, and licence-expiry restrictions.
- Provide accessible playback, subtitles, audio tracks, and responsive layouts.
- Mark demo catalogue entries clearly; do not imply that they are licensed or playable.
- Keep billing, playback authorization, and advertising decisions server-side.

## Planned platforms

1. Responsive web application.
2. Android and iOS applications.
3. Desktop installation/PWA experience.
4. Smart TV experience in a later delivery phase.

## Product modules

- Identity, authentication, and profiles.
- Catalogue, search, discovery, and metadata.
- Watchlist and continue watching.
- Plans, subscriptions, payments, and entitlements.
- Playback authorization and adaptive video delivery.
- Free-plan advertising integration.
- Admin catalogue and rights management.
- Analytics, audit logs, and customer support operations.

## Initial architecture

- **Web client:** Next.js and TypeScript.
- **Mobile clients:** Flutter after the web foundation is validated.
- **Identity and data:** Supabase Auth and PostgreSQL.
- **Video delivery:** managed encoding and adaptive streaming through an approved provider.
- **Artwork and assets:** object storage with CDN delivery.
- **Payments:** providers selected for supported markets, including Nigeria.
- **Operations:** role-based admin access, audit trails, and monitoring.

## Core playback authorization

A playback request must verify:
1. The authenticated account and active profile.
2. The title's availability in the user's territory.
3. The title's current licence window and permitted devices.
4. The user's plan, rental, or other valid entitlement.
5. Any parental-control restrictions.

Only then should the backend issue a short-lived playback authorization.

## Delivery sequence

1. Product foundation and responsive interface.
2. Authentication, profiles, catalogue, search, and watchlist.
3. Subscription entitlements and payment integration.
4. Secure playback authorization and video delivery.
5. Advertising integration and admin operations.
6. Mobile and Smart TV clients, then offline playback and advanced features.

## Project status

This repository contains the initial product foundation. Production authentication, payment processing, video delivery, licensed catalogue content, and deployment still need to be connected and tested.


## Current implementation status

The web preview now uses a shared Dreambox application shell with routes for:
- Home and discovery
- Explore and genre filters
- Watchlist
- Downloads
- Account access
- Profile
- Membership plans
- Parental controls
- Dreambox Studio admin interface preview
- Protected player preview
- Loading, not-found and error recovery states

The UI currently uses clearly labelled demo catalogue entries and local preview interactions. It is not yet a production streaming service. Authentication, persistent database storage, payment processing, advertising, recommendation services, licensed media delivery, DRM, offline playback and server-side admin authorization still require their dedicated services and verification.

See [Complete Product Specification](docs/COMPLETE_PRODUCT_SPEC.md) and [Backend Data Model](docs/DATA_MODEL.md).
