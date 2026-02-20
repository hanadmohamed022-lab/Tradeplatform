# SuuqExchange

B2B trade marketplace – connect buyers and suppliers.

## Stack

- **Next.js** (App Router), **TypeScript**, **Tailwind CSS**
- **Prisma** + **Supabase Postgres**
- Email/password auth (no OAuth)

## Setup

1. **Clone and install**
   ```bash
   cd suuqexchange
   npm install
   ```

2. **Environment**
   - Copy `.env.example` to `.env`
   - Set `DATABASE_URL` to your Supabase Postgres connection string  
     (Supabase → Settings → Database → Connection string → URI)

3. **Database**
   ```bash
   npm run db:generate   # Generate Prisma client
   npm run db:migrate    # Run migrations (creates tables)
   ```
   Or for a quick sync without migration history:
   ```bash
   npm run db:push
   ```

4. **Run locally**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|--------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to DB (no migration files) |
| `npm run db:migrate` | Run migrations |
| `npm run db:studio` | Open Prisma Studio |

## Creating an admin user

Admins are created by setting the role in the database. After signing up a normal user:

1. Open Prisma Studio: `npm run db:studio`
2. Open the `users` table, find your user, set `role` to `ADMIN`
3. Or run SQL in Supabase: `UPDATE users SET role = 'ADMIN' WHERE email = 'your@email.com';`

## Deploy later

- **Vercel**: Connect your GitHub repo, add `DATABASE_URL` in project env, deploy.
- **Database**: Use the same Supabase project; ensure connection string uses a pooler URL if required (e.g. Supabase’s “Transaction” or “Session” mode).
- After deploy, run migrations against production DB (e.g. `DATABASE_URL="production-url" npx prisma migrate deploy`).

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial SuuqExchange setup"
git remote add origin https://github.com/YOUR_USERNAME/suuqexchange.git
git branch -M main
git push -u origin main
```

Then add `.env` to `.gitignore` (already done) and never commit real secrets.
