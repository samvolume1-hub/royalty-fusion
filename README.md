# Royalty Fusion

**One Royalty. Four Powerful Platforms. Endless Possibilities.**

Royalty Fusion is the official portfolio gateway for four independent digital platforms. It is their shared home, not their replacement.

## Portfolio destinations
- **Royalty Music Hub** — music, artists and community.
- **Tizibane Social Media App** — social networking and digital connections.
- **VisitMe App** — profiles, people and connections.
- **Tizibane Business World** — A World of Business Possibilities.

## Stack
- Next.js App Router and TypeScript
- Dedicated Neon Postgres database
- Neon Managed Better Auth
- Render Node web service (planned)

## Local setup
1. Install Node.js 22 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Create a dedicated Neon project on the Free plan and enable Managed Better Auth.
5. Set `DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET`, and `FUSION_ADMIN_EMAILS`.
6. Apply `db/migrations/001_initial.sql` to the Fusion database.
7. Run `npm run dev`.

Never commit `.env.local`, database URLs, cookie secrets, or other credentials.

## Administrator security
The administrator email allowlist is configured only in the hosting environment. Self-enrolment is rejected unless the submitted email is on that allowlist. All project-management API routes validate the active Neon Auth session and allowlisted email on the server. No database credentials are sent to the browser. Use a unique password of at least 12 characters.

## Portfolio management
The private admin workspace supports adding, editing, hiding, removing and reordering portfolio cards. Changes are stored in the Fusion database and shared across devices.

## Deployment
The intended host is a Render Node web service connected to this repository and the `feature/royalty-fusion-foundation` branch for preview. Configure environment variables in Render. Do not merge to `main` or create a public production deployment until checks pass and the owner approves.
