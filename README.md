# Chronicles: Infinity

A private, login-only web application for the iGV department of AIESEC in Bhopal.

## Tech Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS with custom "my_eb_theme" (INFINITY theme)
- **Authentication**: Custom session-based auth with httpOnly cookies
- **Password Hashing**: Argon2id
- **2FA**: TOTP-based (using otplib)
- **Validation**: Zod
- **Deployment**: Vercel

## Features

- Secure login with email/password authentication
- Role-based access control (ADMIN, HEAD, MB, GB)
- TOTP-based 2FA (required for ADMIN, optional for others)
- Forced password change on first login
- User management (ADMIN only)
- Audit logging for all sensitive actions
- Rate limiting on login endpoints
- Responsive sidebar navigation
- Custom dark theme with cosmic/night sky aesthetics

## Setup

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Member-Track
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/chronicles_infinity?schema=public"
SESSION_SECRET="your-random-session-secret-here-change-in-production"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

**Important**: Generate a secure `SESSION_SECRET` using:
```bash
openssl rand -base64 32
```

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Seed the initial admin user:
```bash
npx prisma db seed
```

This creates an admin user with:
- Email: `admin@aiesecbhopal.org`
- Password: `ChangeMe123!`
- Role: ADMIN
- Force password change: true

**Important**: Change this password immediately on first login.

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Creating Users

After logging in as ADMIN:

1. Navigate to `/admin/users`
2. Click "Create User"
3. Fill in the user details:
   - Name
   - Email
   - Role (GB, MB, HEAD, or ADMIN)
   - Temporary password (min 6 characters, letters plus numbers or special characters)
4. The user will be forced to change their password on first login

## Role Permissions

Permissions are defined in `src/lib/permissions.ts`:

| Section | ADMIN | HEAD | MB | GB |
|---------|-------|------|-----|-----|
| Stats   | Edit  | View | View | View |
| Target  | Edit  | Edit | View | View |
| Resource| Edit  | Edit | Edit | View |
| History | View  | View | View | View |
| Time Zone| Edit | Edit | View | View |
| Department| Edit| Edit | View | View |
| Calendar| Edit  | Edit | View | View |
| Admin   | Edit  | View | View | View |

## Deployment to Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Import the project in Vercel

3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `SESSION_SECRET`: A secure random string (generate with `openssl rand -base64 32`)
   - `NEXT_PUBLIC_APP_URL`: Your production URL (e.g., `https://your-app.vercel.app`)
   - `NODE_ENV`: `production`

4. Deploy:
   - Vercel will automatically run `npm run build`
   - The app will be deployed to a Vercel URL

5. Set up the production database:
   ```bash
   npx prisma db push
   ```

6. Seed the admin user (if needed):
   ```bash
   npx prisma db seed
   ```

## Security Notes

- All passwords are hashed using Argon2id
- Sessions use httpOnly + Secure + SameSite=Lax cookies
- Login is rate-limited (5 attempts per 15 minutes per IP and email)
- The app uses security headers (CSP, HSTS, X-Frame-Options, etc.)
- All inputs are validated using Zod
- Audit logs track all sensitive actions
- The site is set to `noindex` to prevent search engine indexing
- Only ADMIN can create/edit users and change roles
- The system prevents deactivating or demoting the last active admin

## Theme

The app uses the "my_eb_theme" (INFINITY) with:
- Midnight navy / dark teal base
- Blue-violet and cosmic purple gradients
- Soft gold accents (#E8C46A) for highlights
- Night sky, Milky Way, snow peak, calm reflective water mood

## Image Placeholders

Replace the placeholder images in `public/images/`:
- `wolf-mascot.png` - Wolf mascot for sidebar
- `aiesec-logo.png` - AIESEC logo for header
- `wolf-watermark.png` - Faint wolf watermark for content pages

## Troubleshooting

### Database Connection Issues
- Ensure your PostgreSQL database is running
- Verify `DATABASE_URL` in `.env` is correct
- Check that your database user has proper permissions

### Prisma Issues
```bash
npx prisma generate
npx prisma db push
```

### Session Issues
- Clear your browser cookies
- Verify `SESSION_SECRET` is set in `.env`
- Check that cookies are enabled in your browser

## License

Internal use for AIESEC in Bhopal iGV department.
