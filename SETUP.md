# Complete Setup Guide for Chronicles: Infinity

## Prerequisites - What You Need to Install

### 1. Node.js (Required)
**Version**: 18.0.0 or higher

**How to install:**
- **Windows**: Download from https://nodejs.org/ (LTS version recommended)
- **macOS**: Using Homebrew: `brew install node`
- **Linux**: Using nvm: `nvm install 18`

**Verify installation:**
```bash
node --version
# Should output: v18.x.x or higher

npm --version
# Should output: 9.x.x or higher
```

### 2. PostgreSQL (Required)
**Version**: 12 or higher

**How to install:**

**Windows:**
- Download from https://www.postgresql.org/download/windows/
- Run the installer
- During installation, set a password for the `postgres` user (remember this!)
- Make sure to check "Add PostgreSQL to PATH"

**macOS:**
- Using Homebrew: `brew install postgresql@14`
- Start PostgreSQL: `brew services start postgresql@14`

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Verify installation:**
```bash
psql --version
# Should output: psql (PostgreSQL) 12.x or higher
```

### 3. Git (Required for cloning)
**Version**: Any recent version

**How to install:**
- **Windows**: Download from https://git-scm.com/downloads
- **macOS**: Usually pre-installed, or: `brew install git`
- **Linux**: `sudo apt install git`

**Verify installation:**
```bash
git --version
```

---

## Step-by-Step Setup

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd Member-Track
```

### Step 2: Install Node.js Dependencies
```bash
npm install
```

This will install all packages listed in package.json:
- next, react, react-dom (Next.js framework)
- @prisma/client, prisma (Database ORM)
- argon2 (Password hashing)
- otplib (TOTP 2FA)
- zod (Input validation)
- lucide-react (Icons)
- tailwindcss, postcss, autoprefixer (Styling)
- typescript, @types/* (TypeScript support)

### Step 3: Set Up PostgreSQL Database

**Create the database:**

**Windows (using pgAdmin or command line):**
```bash
# Open SQL Shell (psql) from PostgreSQL menu
# Enter your postgres password when prompted
CREATE DATABASE chronicles_infinity;
\q
```

**macOS/Linux:**
```bash
sudo -u postgres psql
CREATE DATABASE chronicles_infinity;
\q
```

### Step 4: Configure Environment Variables

**Copy the example file:**
```bash
cp .env.example .env
```

**Edit .env with your values:**

Open `.env` in a text editor and set:

```env
# Database connection string
# Format: postgresql://username:password@host:port/database?schema=public
# Example for local PostgreSQL:
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/chronicles_infinity?schema=public"

# Generate a secure random string for session encryption
SESSION_SECRET="your-random-session-secret-here"

# Your app URL (localhost for development)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Environment
NODE_ENV="development"
```

**Generate a secure SESSION_SECRET:**
```bash
# On Windows (PowerShell)
openssl rand -base64 32

# On macOS/Linux
openssl rand -base64 32
```

Copy the output and paste it as SESSION_SECRET in .env

### Step 5: Initialize Database

**Generate Prisma client:**
```bash
npx prisma generate
```

**Push database schema (creates tables):**
```bash
npx prisma db push
```

You should see output like:
```
✔ Generated Prisma Client
✔ Introspected 3 models and ran 3 migrations in xx seconds
```

### Step 6: Seed Initial Admin User

```bash
npx prisma db seed
```

This creates the first admin user:
- **Email**: admin@aiesecbhopal.org
- **Password**: ChangeMe123!
- **Role**: ADMIN
- **Force password change**: true (you'll be prompted to change on first login)

### Step 7: Start Development Server

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.x.x
- Local: http://localhost:3000
```

Open http://localhost:3000 in your browser.

---

## Verification Checklist

After completing setup, verify:

- [ ] Node.js version is 18+ (`node --version`)
- [ ] npm version is 9+ (`npm --version`)
- [ ] PostgreSQL is running (`psql --version`)
- [ ] Database `chronicles_infinity` exists
- [ ] `.env` file is configured with correct DATABASE_URL
- [ ] SESSION_SECRET is set in `.env`
- [ ] `npx prisma generate` completed successfully
- [ ] `npx prisma db push` completed successfully
- [ ] `npx prisma db seed` completed successfully
- [ ] `npm run dev` starts without errors
- [ ] Browser can access http://localhost:3000

---

## Common Issues and Solutions

### Issue: "node: command not found"
**Solution**: Install Node.js from https://nodejs.org/ and restart your terminal.

### Issue: "psql: command not found"
**Solution**: Install PostgreSQL and add it to your system PATH. On Windows, reinstall PostgreSQL and check "Add to PATH".

### Issue: "Connection refused" when running prisma db push
**Solution**: 
- Verify PostgreSQL is running
- Check DATABASE_URL in .env matches your PostgreSQL credentials
- Ensure database `chronicles_infinity` exists

### Issue: "Invalid connection string"
**Solution**: Verify DATABASE_URL format:
```
postgresql://username:password@localhost:5432/database_name?schema=public
```

### Issue: Port 3000 already in use
**Solution**: 
- Stop the process using port 3000, or
- Run on a different port: `npm run dev -- -p 3001`

### Issue: Prisma client not generated
**Solution**: Run `npx prisma generate` again.

### Issue: TypeScript errors
**Solution**: Ensure you have TypeScript installed: `npm install -g typescript`

---

## Quick Reference Commands

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Seed database with admin user
npx prisma db seed

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# View database in Prisma Studio (optional)
npx prisma studio
```

---

## Next Steps After Setup

1. **Login as admin**: Use `admin@aiesecbhopal.org` / `ChangeMe123!`
2. **Change password**: You'll be forced to change on first login
3. **Create users**: Go to `/admin/users` to create additional users
4. **Replace images**: Add your images to `public/images/`:
   - wolf-mascot.png
   - aiesec-logo.png
   - wolf-watermark.png

---

## Production Deployment

For deployment to Vercel, see README.md for detailed instructions.

Key points:
- Add environment variables in Vercel dashboard
- Use a production PostgreSQL database (e.g., Supabase, Neon, Railway)
- Generate a secure SESSION_SECRET for production
- Run `npx prisma db push` on the production database
