# YUWA Storefront

Next.js 15 storefront + admin, Prisma/PostgreSQL, Cloudinary media, Resend email.

## Local dev

```
npm install
cp .env.example .env   # fill in DATABASE_URL, JWT_SECRET, etc.
npm run prisma:migrate
npm run dev
```

## Deploying to Coolify and Vercel

Import the repository in Coolify with `compose.coolify.yml`. The commerce API exposes
port 3000 and applies Prisma migrations at startup. PostgreSQL stays on the private
Compose network with a persistent volume. Use independent stacks for staging and
production. Check `/api/health` before routing the storefront to a new release.

On Vercel, set `STORE_API_ORIGIN` to the production HTTPS API origin for Production
and to the staging HTTPS origin for Preview. Leave `NEXT_PUBLIC_API_URL` empty for
same-origin browser requests. Keep database, JWT, email and media credentials in
Coolify. When rolling back an app image, verify that its Prisma schema expectations
are compatible with the database migrations already applied.

Live checkout needs a payment provider. `COMMERCE_TEST_CHECKOUT=true` is for an
isolated staging instance with synthetic data only.

## Deploying to Railway

1. Create a Railway project, add a **Postgres** plugin.
2. Deploy this repo as a service; set `DATABASE_URL` to `${{Postgres.DATABASE_URL}}`.
3. Set the remaining env vars from `.env.example` (`JWT_SECRET`, `RESEND_API_KEY`,
   `RESEND_FROM_EMAIL`, `CLOUDINARY_*`).
4. Railway runs `npm run build` then `npm run start`; `start` applies pending
   Prisma migrations (`prisma migrate deploy`) before booting `next start`.
