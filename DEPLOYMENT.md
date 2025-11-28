# Deployment Guide

This guide covers deploying the AI Workshop Demo to production.

## 🚀 Quick Deploy to Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free tier works)

### Steps

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure environment variables (see below)
   - Click "Deploy"

3. **Set Environment Variables in Vercel**
   - Go to Project Settings → Environment Variables
   - Add the following:
     ```
     DATABASE_URL=your_production_database_url
     JWT_SECRET=your_secure_random_secret_key
     NODE_ENV=production
     ```

## 📦 Database Options

### Option 1: PostgreSQL (Recommended for Production)

SQLite doesn't work well on serverless platforms. Use PostgreSQL instead:

1. **Get a PostgreSQL database:**
   - [Vercel Postgres](https://vercel.com/storage/postgres) (free tier)
   - [Supabase](https://supabase.com) (free tier)
   - [Railway](https://railway.app) (free tier)
   - [Neon](https://neon.tech) (free tier)

2. **Update Prisma schema:**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

3. **Run migrations:**
   ```bash
   npx prisma migrate deploy
   ```

### Option 2: Keep SQLite (For Self-Hosted)

If deploying to a traditional server (not serverless), SQLite can work:

- Ensure the database file is in a persistent volume
- Set `DATABASE_URL="file:./prisma/prod.db"`

## 🔐 Environment Variables

Create a `.env.production` file (or set in your hosting platform):

```env
# Database
DATABASE_URL="your_database_connection_string"

# JWT Secret (generate a secure random string)
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Node Environment
NODE_ENV="production"
```

**Generate a secure JWT_SECRET:**
```bash
# On Linux/Mac:
openssl rand -base64 32

# On Windows (PowerShell):
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

## 🏗️ Build & Test Locally

Before deploying, test the production build:

```bash
# Install dependencies
npm install

# Generate Prisma Client
npx prisma generate

# Run migrations (if using PostgreSQL)
npx prisma migrate deploy

# Build the application
npm run build

# Test production build locally
npm start
```

## 📋 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Environment variables configured
- [ ] Database set up and migrations run
- [ ] JWT_SECRET set to a secure random value
- [ ] Production build tested locally
- [ ] Admin user created (use seed script or manual method)

## 🔄 Post-Deployment

1. **Create an admin user:**
   ```bash
   # Connect to your production database and run:
   npm run db:seed
   # Or use Prisma Studio:
   DATABASE_URL="your_prod_url" npx prisma studio
   ```

2. **Verify deployment:**
   - Visit your deployed URL
   - Test signup/login
   - Test admin panel (if you created an admin)

## 🐛 Troubleshooting

### Build Errors
- Ensure all environment variables are set
- Check that Prisma Client is generated: `npx prisma generate`
- Verify database connection string format

### Runtime Errors
- Check Vercel function logs
- Verify environment variables are set correctly
- Ensure database is accessible from Vercel's IP ranges

### Database Connection Issues
- For PostgreSQL: Check connection string format
- For SQLite: Ensure file path is correct and writable
- Verify database credentials

## 📚 Additional Resources

- [Vercel Deployment Docs](https://vercel.com/docs)
- [Prisma Deployment Guide](https://www.prisma.io/docs/guides/deployment)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

