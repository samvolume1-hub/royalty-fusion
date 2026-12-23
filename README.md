# Royalty Fusion

**One Royalty. Four Powerful Platforms. Endless Possibilities.**

Royalty Fusion is the official portfolio gateway for four independent digital platforms. It is their shared home, not their replacement.

## Portfolio destinations
- **Royalty Music Hub** — music, artists and community.
- **Tizibane Social Media App** — social networking and digital connections.
- **VisitMe App** — profiles, people and connections.
- **Tizibane Business Connect** — A World of Business Possibilities.

## Stack
- Next.js App Router and TypeScript
- Dedicated Neon Postgres database
- Neon Managed Better Auth
- Render Node web service

## Local setup
1. Install Node.js 22 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Use the dedicated Royalty Fusion Neon project with Managed Better Auth enabled.
5. Set `DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET`, and `FUSION_ADMIN_EMAILS`.
6. Apply the SQL migrations in `db/migrations` in numeric order to the Fusion database.
7. Run `npm run dev`.

Never commit `.env.local`, database URLs, cookie secrets, or other credentials.

## Administrator security
The administrator email allowlist is configured only in the hosting environment. Self-enrolment is rejected unless the submitted email is on that allowlist. All project-management API routes validate the active Neon Auth session and allowlisted email on the server. No database credentials are sent to the browser. Use a unique password of at least 12 characters.

## Portfolio management
The private admin workspace supports adding, editing, hiding, removing and reordering portfolio cards. Changes are stored in the Fusion database and shared across devices. Administrators can also choose the public portfolio presentation layout.

## Deployment
The preview is a Render Node web service connected to `feature/royalty-fusion-foundation`. Configure environment variables in Render. Do not merge to `main` or create a public production deployment until checks pass and the owner approves.


## Portfolio media storage
Platform logos and carousel images are stored in the dedicated Neon Object Storage bucket `royalty-fusion-media` (public-read for visitor display). The Render preview requires these environment variables: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, and `FUSION_MEDIA_BUCKET`. Use a Neon branch-scoped credential with `storage:write` scope for the server-side upload signer. Never commit the credential values. The admin workspace optimizes uploads to WebP, limits each image to 1 MB, and supports up to eight carousel images per platform.


## Fusion Music Room
The Music Room reads the SamShane Music World public channel feed and embeds playback on the Fusion homepage. YouTube's embedded player supplies its native playback controls; the adjacent queue and previous/next buttons select from the channel feed. Public view and like counts require `YOUTUBE_DATA_API_KEY`. YouTube Studio impressions are not public and require a separately authorised YouTube Analytics connection; they are never fabricated.

Apply `db/migrations/004_music_room.sql` to the dedicated Fusion Neon database before enabling public comments. Fusion-native comments are checked server-side before insertion: clear matches are rejected without being stored, uncertain/local-language candidates are held, and only approved comments are returned publicly. The private moderation queue is at `/admin/music-moderation`. The initial deterministic dictionary is an English starter set plus provisional local-language candidates; it is not a complete implementation of the full Tizibane multilingual safety policy. Native-speaker validation and expanded safety coverage remain required before claiming complete coverage.


## Preserved Tizibane moderation baseline
The original Tizibane moderation module was recovered from commit `ef5120bde6114b2706202569c8c70d6594a56bc4` and preserved unchanged at `moderation/baselines/tizibane-comment-moderation.v1.ts`. Its current source contains 449 entries across 13 categories (the historical note said 446; the discrepancy is documented). See `docs/moderation/TIZIBANE_BASELINE_v1.md`. CI runs regression tests against every preserved entry. Fusion's adapter sends risk indicators and serious safety concerns to a hidden human-review queue rather than treating every match as proof.
