# Security Review

Date: 2026-11-12

Remediation update: the Next.js dependency and response-header findings were
addressed in the current worktree. The remaining limitations below still
require backend and deployment verification.

This review examined the Next.js frontend for production authentication and
browser-security practices. It does not replace a review of the backend API,
database policies, deployment configuration, or hosting environment.

## Findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🔴 CRITICAL | [package.json](./package.json) | 54 | Next.js 16.2.0 was in a vulnerable release range with published unauthenticated remote-code-execution issues. **Addressed: upgraded to 16.4.6.** | 10/10 |
| 2 | 🟡 MEDIUM | [next.config.mjs](./next.config.mjs) | 1-10 | Security response headers were not configured. **Addressed: CSP, frame restrictions, HSTS, and related headers are now configured.** | 9/10 |

### 1. Vulnerable Next.js dependency

The application pins `next` to `16.2.0`. The reviewed dependency audit identified
critical vulnerabilities affecting this release range, with patched versions
starting at later 16.x releases.

**Impact:** Depending on enabled Next.js features and deployment configuration,
an unauthenticated attacker may be able to execute code on the server.

**Recommendation:** Upgrade Next.js to the latest security-patched release,
regenerate `pnpm-lock.yaml`, and rerun the production dependency audit before
deployment.

### 2. Missing security headers

The current Next.js configuration only controls TypeScript build-error
handling and image optimization. It does not define security response headers.

**Impact:** This increases exposure to clickjacking and amplifies the impact of
browser-side injection issues in authenticated flows.

**Recommendation:** Add production-appropriate headers, including a restrictive
Content-Security-Policy, `frame-ancestors 'none'` or
`X-Frame-Options: DENY`, HSTS when HTTPS is guaranteed, `Referrer-Policy`, and
an appropriate `Permissions-Policy`.

## Verified strengths

- Authentication cookies were observed as `HttpOnly`, `SameSite=Lax`, and
  `Secure` in production.
- JWTs were not stored in `localStorage` or exposed to browser JavaScript.
- Backend API calls relay cookies server-side.
- React-rendered user content does not use `dangerouslySetInnerHTML`; the
  inspected usage is generated chart CSS.
- Login and registration forms use client-side Zod validation.
- `.env` and `.env*.local` are ignored.

## Important limitations

The following could not be verified from this frontend repository and must be
checked in the backend and deployment environment:

- Server-side authorization and role checks for every protected operation.
- CSRF enforcement and cookie behavior on all state-changing endpoints.
- Server-side input validation, rate limiting, and abuse protection.
- Database access controls and row-level security.
- Production HTTPS, deployment headers, secret configuration, and audit logging.

The navigation proxy decodes JWT payloads for navigation decisions without
performing signature verification. This can be acceptable only as a UI
convenience; backend authorization must remain authoritative for every API
request and server-side data operation.

The repository also ignores `.github`, so dependency-update workflows or
security automation may not be tracked in version control.
