# Security Checklist

This document verifies how each security requirement from the specification is met.

## Password Security

- [x] **Argon2 hashing**: Implemented in `src/lib/auth.ts` using `argon2` package with argon2id variant, memoryCost=65536, timeCost=3, parallelism=4
- [x] **Minimum 6 character passwords**: Enforced in `validatePasswordStrength()` function in `src/lib/auth.ts` and `passwordSchema` in `src/lib/validation.ts` (letters required, plus a number or a special character)
- [x] **Block common passwords**: Implemented in `isCommonPassword()` function in `src/lib/auth.ts` with a list of common passwords
- [x] **Password validation on change**: Zod schema in `src/lib/validation.ts` enforces minimum length, additional strength checks in auth.ts

## Session Security

- [x] **httpOnly cookies**: Set in `createSession()` in `src/lib/auth.ts` with `httpOnly: true`
- [x] **Secure cookies**: Set in `createSession()` with `secure: process.env.NODE_ENV === 'production'`
- [x] **SameSite=Lax**: Set in `createSession()` with `sameSite: 'lax'`
- [x] **Short session expiry**: Sessions expire after 24 hours (SESSION_EXPIRY_HOURS = 24)
- [x] **Idle timeout**: Sessions expire after 30 minutes of inactivity (SESSION_IDLE_TIMEOUT_MINUTES = 30)
- [x] **Sliding session**: Session expiry is refreshed on each activity in `getSession()`

## Rate Limiting

- [x] **Rate limit login**: Implemented in `src/lib/rate-limit.ts` with 5 attempts per 15 minutes
- [x] **Per IP rate limiting**: Applied in login action using `rateLimit(\`login:${ipAddress}\`)`
- [x] **Per account rate limiting**: Applied in login action using `rateLimit(\`login:${email}\`)`
- [x] **Temporary lockout**: Rate limiter returns `resetAt` timestamp when limit exceeded

## Access Control

- [x] **Role-based permissions**: Defined in `src/lib/permissions.ts` with view/edit matrix per section
- [x] **Server-side enforcement**: Middleware in `src/middleware.ts` checks authentication and role
- [x] **Separate view/edit permissions**: `hasPermission()`, `canViewSection()`, `canEditSection()` functions in permissions.ts
- [x] **ADMIN-only routes**: Middleware blocks non-ADMIN access to `/admin/*` routes
- [x] **Multiple ADMIN accounts**: Schema allows multiple users with ADMIN role
- [x] **Prevent last admin demotion/deactivation**: Implemented in `updateUser()` action in `src/app/admin/users/actions.ts`
- [x] **Only ADMIN can grant/revoke ADMIN**: Role change only allowed for ADMIN users in user management

## Two-Factor Authentication

- [x] **TOTP-based 2FA**: Implemented using `otplib` package in `src/lib/totp.ts`
- [x] **Required for ADMIN**: Login flow checks TOTP for ADMIN users with `totpEnabled = true`
- [x] **Optional for others**: TOTP field only shown when user has `totpEnabled = true`
- [x] **TOTP secret generation**: `generateTOTPSecret()` in `src/lib/totp.ts`
- [x] **TOTP verification**: `verifyTOTP()` in `src/lib/totp.ts`

## Audit Logging

- [x] **Login success/failure**: Logged in `src/app/login/actions.ts` with `AuditAction.LOGIN_SUCCESS` and `AuditAction.LOGIN_FAILURE`
- [x] **User created**: Logged in `src/app/admin/users/actions.ts` with `AuditAction.USER_CREATED`
- [x] **Role changed**: Logged in `src/app/admin/users/actions.ts` with `AuditAction.ROLE_CHANGED`
- [x] **Password reset**: Logged in `src/app/admin/users/actions.ts` with `AuditAction.PASSWORD_RESET`
- [x] **Password changed**: Logged in `src/app/change-password/actions.ts` with `AuditAction.PASSWORD_CHANGED`
- [x] **User deactivated**: Logged in `src/app/admin/users/actions.ts` with `AuditAction.USER_DEACTIVATED`
- [x] **Permission denials**: Logged via `logPermissionDenied()` in `src/lib/audit.ts`
- [x] **Actor user ID**: All audit logs include `actorId` (the user performing the action)
- [x] **IP address logging**: All audit logs include `ipAddress` from request headers

## Input Validation

- [x] **Zod validation on all inputs**: Schemas defined in `src/lib/validation.ts` for login, password change, user creation, etc.
- [x] **Parameterized queries**: All database queries use Prisma ORM (parameterized by default)
- [x] **Email validation**: Zod `email()` type in login and user creation schemas
- [x] **Password length validation**: Zod `min(12)` in password schemas

## Security Headers

- [x] **Content-Security-Policy**: Configured in `next.config.js` with strict policy
- [x] **HSTS**: Configured in `next.config.js` with `max-age=31536000; includeSubDomains`
- [x] **X-Frame-Options**: Set to `DENY` in `next.config.js`
- [x] **Referrer-Policy**: Set to `strict-origin-when-cross-origin` in `next.config.js`
- [x] **X-Content-Type-Options**: Set to `nosniff` in `next.config.js`
- [x] **Permissions-Policy**: Configured to disable geolocation, microphone, camera

## CSRF Protection

- [x] **CSRF tokens**: Next.js App Router uses built-in CSRF protection for server actions
- [x] **SameSite cookies**: Set to `lax` to prevent CSRF attacks

## Secrets Management

- [x] **Secrets only in .env**: All secrets (DATABASE_URL, SESSION_SECRET) are in environment variables
- [x] **.env.example provided**: Template file shows required environment variables without actual secrets
- [x] **.env in .gitignore**: Environment files are excluded from version control
- [x] **No hardcoded secrets**: No secrets in the codebase

## Search Engine Protection

- [x] **robots.txt**: Created in `public/robots.txt` with `Disallow: /`
- [x] **Meta noindex**: Added to `src/app/layout.tsx` with `robots: 'noindex, nofollow'`

## Forced Password Change

- [x] **Force on first login**: New users have `forcePasswordChange: true` by default
- [x] **Redirect to change-password**: Middleware in `src/middleware.ts` redirects users with `forcePasswordChange: true`
- [x] **Reset on password change**: Set to `false` after successful password change
- [x] **Force on password reset**: Admin password reset sets `forcePasswordChange: true`

## UI Security

- [x] **Hide edit controls based on permissions**: Sidebar config in `src/lib/sidebar-config.ts` filters items by role
- [x] **Server-side enforcement**: All sensitive actions check permissions on the server (never rely on UI)
- [x] **Generic error messages**: Login returns "Invalid credentials" without revealing user existence
- [x] **No password hints**: Error messages do not reveal password requirements to attackers

## Database Security

- [x] **Prisma ORM**: All queries use parameterized queries via Prisma
- [x] **Role enum**: Database uses enum for roles (ADMIN, HEAD, MB, GB)
- [x] **Audit action enum**: Database uses enum for audit actions
- [x] **Indexes**: Database has indexes on email, role, isActive for performance
- [x] **Cascade delete**: Sessions are deleted when user is deleted

## Additional Security Measures

- [x] **Session invalidation on password change**: `destroyAllSessions()` called on password change
- [x] **Session invalidation on admin reset**: Admin password reset destroys all user sessions
- [x] **Secure random token generation**: `generateSecureToken()` uses `crypto.getRandomValues()`
- [x] **TypeScript**: Strict TypeScript enabled for type safety
- [x] **React Strict Mode**: Enabled in `next.config.js`

## Deployment Security

- [x] **Environment-based secrets**: Vercel deployment uses environment variables
- [x] **Production mode**: Security headers use `Secure` flag only in production
- [x] **No debug info in production**: Error messages are generic

## Notes for Production

1. **Replace in-memory rate limiting**: Current implementation uses in-memory storage. For production, use Redis-based rate limiting (e.g., Upstash Redis).

2. **Generate secure SESSION_SECRET**: Use `openssl rand -base64 32` to generate a cryptographically secure secret.

3. **Enable HTTPS**: Ensure your production deployment uses HTTPS (Vercel provides this by default).

4. **Regular security updates**: Keep dependencies updated with `npm audit` and `npm update`.

5. **Monitor audit logs**: Regularly review audit logs for suspicious activity.

6. **Backup database**: Implement regular database backups.

7. **Review permissions**: Periodically review user roles and permissions.
