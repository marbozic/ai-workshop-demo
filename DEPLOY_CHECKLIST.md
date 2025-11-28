# 🚀 Deployment Checklist

Quick checklist before deploying to production.

## Pre-Deployment

- [ ] **Code is ready**
  - [ ] All features tested locally
  - [ ] No console errors
  - [ ] Build succeeds: `npm run build`

- [ ] **Environment Variables**
  - [ ] `DATABASE_URL` - Production database connection string
  - [ ] `JWT_SECRET` - Secure random string (use `npm run generate-secret`)
  - [ ] `NODE_ENV=production`

- [ ] **Database**
  - [ ] Production database created (PostgreSQL recommended)
  - [ ] Prisma schema updated if switching from SQLite to PostgreSQL
  - [ ] Migrations ready: `npx prisma migrate deploy`

- [ ] **Security**
  - [ ] JWT_SECRET is a strong random value
  - [ ] Database credentials are secure
  - [ ] No sensitive data in code

## Deployment Steps

1. [ ] **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push
   ```

2. [ ] **Deploy to Vercel** (or your platform)
   - Import repository
   - Set environment variables
   - Deploy

3. [ ] **Run Database Migrations**
   ```bash
   DATABASE_URL="your_prod_url" npx prisma migrate deploy
   ```

4. [ ] **Create Admin User**
   ```bash
   DATABASE_URL="your_prod_url" npm run db:seed
   ```

## Post-Deployment

- [ ] **Verify**
  - [ ] Home page loads
  - [ ] Signup works
  - [ ] Login works
  - [ ] Dashboard accessible
  - [ ] Admin panel accessible (if admin created)

- [ ] **Test**
  - [ ] Create a test user
  - [ ] Log in as test user
  - [ ] Log in as admin
  - [ ] Test admin features (role changes, deactivation)

## Quick Commands

```bash
# Generate JWT secret
npm run generate-secret

# Test production build locally
npm run build
npm start

# Run migrations
npx prisma migrate deploy

# Create admin user
npm run db:seed
```

## Common Issues

**Build fails:**
- Check environment variables are set
- Verify Prisma Client is generated: `npx prisma generate`

**Database connection fails:**
- Verify DATABASE_URL format
- Check database is accessible
- For PostgreSQL: Ensure connection string includes SSL if required

**Admin panel not accessible:**
- Create an admin user first
- Check user role in database

