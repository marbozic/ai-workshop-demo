# AI Workshop Demo

A full-stack Next.js application demonstrating authentication, user roles, and admin functionality.

## 🚀 Features

- **Authentication**: Signup and login with JWT sessions
- **User Roles**: USER and ADMIN roles
- **Admin Panel**: Manage users, change roles, activate/deactivate accounts
- **Protected Routes**: Server-side authentication checks
- **Modern Stack**: Next.js 16, Prisma, TypeScript, Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: SQLite (dev) / PostgreSQL (production)
- **ORM**: Prisma
- **Styling**: Tailwind CSS
- **Authentication**: JWT with httpOnly cookies

## 📦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-workshop-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set your `DATABASE_URL` and `JWT_SECRET`

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Create an admin user (optional)**
   ```bash
   npm run db:seed
   ```
   This creates: `admin@example.com` / `admin123`

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open [http://localhost:3000](http://localhost:3000)**

## 👤 Creating Admin Users

### Option 1: Seed Script
```bash
npm run db:seed
```

### Option 2: Promote Existing User
```bash
npm run make-admin <email>
```

### Option 3: Prisma Studio
```bash
npx prisma studio
```
Then edit the user's role in the browser interface.

## 📁 Project Structure

```
ai-workshop-demo/
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── seed.ts            # Seed script for admin user
│   └── migrations/        # Database migrations
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   │   ├── auth/      # Authentication endpoints
│   │   │   └── admin/     # Admin endpoints
│   │   ├── admin/         # Admin page
│   │   ├── dashboard/     # User dashboard
│   │   ├── login/         # Login page
│   │   └── signup/        # Signup page
│   └── lib/
│       ├── auth.ts        # Auth utilities
│       └── prisma.ts       # Prisma client
└── scripts/
    └── make-admin.ts      # Script to promote users to admin
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `file:./dev.db` (SQLite) or `postgresql://...` |
| `JWT_SECRET` | Secret key for JWT tokens | Generate with `openssl rand -base64 32` |
| `NODE_ENV` | Environment mode | `development` or `production` |

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy!

**Note**: For production, use PostgreSQL instead of SQLite.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:seed` - Create admin user
- `npm run make-admin <email>` - Promote user to admin

## 🧪 Testing

1. Sign up as a regular user
2. Log in and check dashboard
3. Create an admin user (see above)
4. Log in as admin and test admin panel
5. Try changing user roles and deactivating users

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📄 License

This is a demo project for educational purposes.
