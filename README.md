```txt
# My App

A Cloudflare Workers application using:

- Hono
- Prisma
- Prisma Accelerate
- Cloudflare Workers

## Setup

Install dependencies:

```bash
npm i
```

## Database workflow

1. Create a local or initial database URL in your `.env`/`.env.example` as `DATABASE_URL`.
2. Use a core database URL first to generate and test your Prisma schema.
3. Run Prisma migration or generate commands to define table structure:

```bash
npx prisma migrate dev --name init
npx prisma db push
```

4. After your schema is generated and your tables are defined, replace the core database URL with your Prisma Accelerate connection pooling URL.

Example `.env.example`:

```env
DATABASE_URL=""
```

## Prisma Accelerate

- Use `@prisma/extension-accelerate` in your application.
- Replace the initial `DATABASE_URL` with the Prisma Accelerate URL once the schema and tables are ready.
- This enables connection pooling for serverless / Cloudflare Workers.

## Cloudflare Workers setup

1. Open `wrangler.jsonc` and add the `DATABASE_URL` application variable under `vars` or via Cloudflare dashboard.
2. Set the value to your Prisma Accelerate connection pooling URL.
3. In Cloudflare Workers, this variable is used by your app to connect to the database.

## Run locally

```bash
npm run dev
```

## Deploy to Cloudflare Workers

```bash
npm run deploy
```

> Use the free Cloudflare Workers tier to test and deploy your code.

## Notes

- Use `core_db_url` for schema generation and initial migrations.
- After schema setup, switch to the Prisma Accelerate connection pooling URL for production or Cloudflare deployment.
- Make sure `DATABASE_URL` in the Cloudflare application variables points to the connection pool URL.
- I used wrangler cli -> ```bash wrangler login``` to connect with my cloudflare account



