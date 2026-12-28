# Royalty Fusion — Fortress Operations

This document separates application protections implemented in this branch from provider controls that still require owner configuration.

## Implemented in the application

- A database-independent `/api/health` endpoint is available for hosting health checks and external uptime monitors.
- Baseline browser security headers are applied to all application routes. Content Security Policy is initially report-only to avoid breaking existing YouTube embeds, remote artwork, or authentication flows.
- Mutating administrator API routes require an exact same-origin HTTPS Origin header before session authorization is evaluated.
- Existing administrator email allowlisting and session checks remain in place.
- CI uses read-only repository permissions, cancels superseded runs, checks dependencies, runs lint/tests, and builds production.
- CodeQL, dependency review, Dependabot, and CODEOWNERS are included.
- An encrypted database-backup workflow is included but inactive until its two GitHub Actions secrets are configured.

## GitHub repository settings — owner action required

The repository currently has no GitHub rulesets. The connected integration cannot read classic branch-protection settings or create rulesets, so enable these in GitHub Settings → Rules → Rulesets:

1. Create an active ruleset targeting main.
2. Require a pull request before merging.
3. Require the CI build and CodeQL checks to pass.
4. Dismiss stale approvals after new commits. Require a CODEOWNERS review only after a second trusted reviewer is added; a sole repository owner cannot approve their own pull request.
5. Block force pushes and branch deletion.
6. Enable secret scanning and push protection where available; require multi-factor authentication on GitHub, Render, Neon, and the administrator email account.
7. Avoid broad bypass actors; reserve administrator bypass for emergencies.
8. Keep production deployment tied to main. Never deploy a feature branch to the live Render service.

CODEOWNERS is present but is not enforced until the ruleset is active.

## Cloudflare edge protection — custom domain prerequisite

The current public address is a Render onrender.com subdomain. Cloudflare cannot proxy a hostname that the user does not control in DNS. To enable edge WAF and rate limiting:

1. Use a domain you own and add it as a custom domain in Render.
2. Add the exact DNS record Render provides in Cloudflare and enable proxying.
3. Set Cloudflare SSL/TLS to Full (strict).
4. Enable managed WAF rules and DDoS protections.
5. Add rate limits for /api/admin/* and authentication endpoints; tune thresholds against legitimate traffic.
6. Do not cache HTML, authentication responses, or /api/*; cache only immutable static assets.
7. After the health route is deployed, set the Render service health check path to `/api/health` and configure an independent uptime monitor against that URL.
8. Test the custom domain and all app launches before making it the public address.

Do not guess DNS targets or attempt to proxy the current Render subdomain.

## Neon database protection

The Royalty Fusion Neon project currently has no IP allowlist entries and is on the Free plan. Do not enable an allowlist until the application has stable, known outbound IP addresses; otherwise Render may lose database access. Do not enable public-connection blocking or change database roles without a verified connection plan and recovery route.

After hosting egress is known, use a least-privilege application database role, separate administrative write permissions where the schema supports it, and restrict direct database access to approved sources.

## Encrypted database backups

The workflow .github/workflows/backup.yml runs daily and can also be started manually. It requires these GitHub Actions repository secrets:

- FUSION_BACKUP_DATABASE_URL — a database connection string with read-only export permission.
- FUSION_BACKUP_ENCRYPTION_KEY — a long, randomly generated encryption passphrase stored separately from downloaded backups.

When both secrets are present, the workflow creates a PostgreSQL custom-format dump, encrypts it with GPG symmetric AES-256 encryption with integrity protection, verifies that the encrypted file can be decrypted and listed, then stores it as a private Actions artifact for 30 days. If either secret is absent, the workflow skips the backup safely.

The existing /api/admin/backup endpoint exports portfolio configuration only; it is not a full database backup. Media objects also need a separate copy in a different private bucket or storage account. Do not treat the media bucket as its own backup.

A backup is not proven until restoration has been tested against a separate non-production database. Never test restoration against the live database.

## Incident response

1. Preserve the current deployment and note the time, URL, and symptoms.
2. Review Render deploy history and logs, GitHub commits/workflow runs, and Neon activity.
3. If a bad release is suspected, roll back to the last known-good Render deployment.
4. Rotate credentials only after identifying which credential may be exposed; update the application secret store and verify service recovery.
5. Preserve relevant logs and the affected commit before making further changes.
6. After recovery, test homepage availability, all four destinations, Music Room, carousels, social strip, and admin sign-in.
