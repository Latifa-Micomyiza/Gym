# Deployment Guide

This guide will help you push your code to GitHub and deploy to Vercel.

## Step 1: Install Git (if not already installed)

### Option A: Install Git for Windows
1. Download Git from: https://git-scm.com/download/win
2. Run the installer with default settings
3. Restart your terminal/PowerShell after installation

### Option B: Use GitHub Desktop (Easier)
1. Download GitHub Desktop from: https://desktop.github.com/
2. Install and sign in with your GitHub account

## Step 2: Push to GitHub

### Using Command Line (Git installed):

1. **Open PowerShell in your project directory** (C:\Users\BBG\Desktop\Gym)

2. **Initialize Git repository:**
```bash
git init
```

3. **Add all files:**
```bash
git add .
```

4. **Create initial commit:**
```bash
git commit -m "Initial commit: The Great Warriors Gym website"
```

5. **Add your GitHub repository as remote:**
```bash
git remote add origin https://github.com/Latifa-Micomyiza/Gym.git
```

6. **Rename branch to main (if needed):**
```bash
git branch -M main
```

7. **Push to GitHub:**
```bash
git push -u origin main
```

You may be prompted for your GitHub username and password (use a Personal Access Token instead of password).

### Using GitHub Desktop:

1. Open GitHub Desktop
2. Click "File" → "Add Local Repository"
3. Navigate to `C:\Users\BBG\Desktop\Gym`
4. Click "Publish repository"
5. Name: `Gym`
6. Description: "The Great Warriors Gym website"
7. Make sure "Keep this code private" is unchecked (or checked if you want it private)
8. Click "Publish repository"

## Step 3: Deploy to Vercel

### Method 1: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel:**
   - Visit: https://vercel.com
   - Sign up or log in with your GitHub account

2. **Import your repository:**
   - Click "Add New..." → "Project"
   - Select your GitHub account
   - Find and select the `Gym` repository
   - Click "Import"

3. **Configure project:**
   - **Framework Preset:** Next.js (should be auto-detected)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build` (should be auto-detected)
   - **Output Directory:** `.next` (should be auto-detected)
   - **Install Command:** `npm install` (should be auto-detected)

4. **Environment Variables:**
   - Click "Environment Variables"
   - Add the following:
     - `JWT_SECRET`: (Generate a random secret, e.g., use: https://generate-secret.vercel.app/32)
     - `DATABASE_URL`: For production, you'll need a PostgreSQL database. You can use:
       - Vercel Postgres (recommended)
       - Supabase (free tier available)
       - Railway
       - Neon

5. **Deploy:**
   - Click "Deploy"
   - Wait for the build to complete
   - Your site will be live at: `https://your-project-name.vercel.app`

### Method 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel
```

Follow the prompts to link your project.

## Step 4: Set Up Production Database

Since SQLite doesn't work well in serverless environments like Vercel, you need to switch to PostgreSQL.

### Option A: Use Vercel Postgres (Easiest)

1. In your Vercel project dashboard, go to "Storage"
2. Click "Create Database" → "Postgres"
3. Create a new database
4. Copy the connection string
5. Update your `DATABASE_URL` environment variable in Vercel
6. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
7. Push the changes and redeploy

### Option B: Use Supabase (Free tier)

1. Go to https://supabase.com
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string
5. Add it as `DATABASE_URL` in Vercel environment variables
6. Update `prisma/schema.prisma` as shown above

### After Setting Up PostgreSQL:

1. **Generate Prisma Client:**
```bash
npx prisma generate
```

2. **Run migrations:**
```bash
npx prisma migrate deploy
```

3. **Seed the database:**
```bash
npm run db:seed
```

## Step 5: Update Prisma Schema for Production

Update `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // Change from "sqlite"
  url      = env("DATABASE_URL")
}
```

## Important Notes:

1. **Environment Variables:** Make sure to set `JWT_SECRET` and `DATABASE_URL` in Vercel
2. **Database:** SQLite won't work on Vercel - you need PostgreSQL
3. **Build Settings:** Vercel should auto-detect Next.js, but verify the build command
4. **Logo:** Make sure `/public/logo.png` is committed to Git
5. **Seeding:** Run the seed script after setting up the production database

## Troubleshooting:

- **Build fails:** Check the build logs in Vercel dashboard
- **Database errors:** Ensure `DATABASE_URL` is set correctly
- **Authentication issues:** Verify `JWT_SECRET` is set
- **Missing files:** Ensure `.gitignore` doesn't exclude necessary files

## Next Steps After Deployment:

1. Test all features on the live site
2. Set up custom domain (optional)
3. Configure analytics (optional)
4. Set up monitoring and error tracking

