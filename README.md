# Sports Articles Monorepo

Fullstack assessment implemented as a pnpm workspace with an Apollo Server backend (Express + Prisma + PostgreSQL) and a Next.js frontend powered by Apollo Client with SSR and CRUD UI.

## Requirements
- Node.js 18 (see `.nvmrc`)
- pnpm 8 (`corepack enable` or install manually)
- PostgreSQL 15+ (a `docker-compose.yml` is included)

## Environment
Copy `.env.example` to `.env` (and optionally `apps/backend/.env`). Update `DATABASE_URL` if your DB host differs (use `db` when running via docker compose, `localhost` otherwise).

```
DATABASE_URL=postgresql://admin:admin@localhost:5432/sports_articles?schema=public
GRAPHQL_API_URL=http://localhost:4000/graphql
NEXT_PUBLIC_GRAPHQL_API_URL=http://localhost:4000/graphql
```

## Install dependencies
```
pnpm install
```

> Note: If `corepack enable` is blocked, run `npx pnpm@8.15.4 install`.

## Database & Prisma
1. Start Postgres locally or via docker compose:
   ```
   docker compose up -d db
   ```
2. Run migrations + generate Prisma client:
   ```
   pnpm --filter backend prisma:generate
   pnpm --filter backend prisma:migrate
   ```
3. Seed sample articles (optional but recommended):
   ```
   pnpm --filter backend prisma:seed
   ```
   This reads `apps/backend/prisma/sports-articles.csv`, so adjust that file to seed different content.

## Running apps
Run both (backend + frontend):
```
pnpm dev
```

Backend only:
```
pnpm --filter backend dev
```
Frontend only:
```
pnpm --filter frontend dev
```

## Features
- Backend GraphQL API (`/graphql`) with Article CRUD, validation, soft delete, Prisma ORM.
- Frontend Next.js SSR pages:
  - `/articles` list with initial SSR batch, client-side infinite load and CRUD actions (root `/` redirects here).
  - `/articles/[id]` detail page via SSR.
  - `/articles/new`, `/articles/[id]/edit` forms with validation + error handling.
- Shared tooling: ESLint, Prettier, TypeScript base config, `.nvmrc`.

## Project structure
```
.
├── apps
│   ├── backend
│   │   ├── prisma
│   │   │   ├── migrations
│   │   │   ├── schema.prisma
│   │   │   └── seed.ts
│   │   └── src
│   │       ├── app.ts
│   │       ├── index.ts
│   │       ├── articles
│   │       │   ├── article.mapper.ts
│   │       │   ├── article.service.ts
│   │       │   └── article.validation.ts
│   │       ├── graphql
│   │       │   ├── schema.ts
│   │       │   ├── types.ts
│   │       │   └── resolvers
│   │       │       └── article.resolver.ts
│   │       └── prisma
│   │           └── client.ts
│   └── frontend
│       ├── components
│       ├── constants
│       ├── graphql
│       ├── lib
│       ├── pages
│       │   ├── _app.tsx
│       │   ├── index.tsx
│       │   ├── article/[id].tsx
│       │   └── articles/{create,[id]/edit}.tsx
│       └── styles
├── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── tsconfig.base.json
└── README.md
```

## Scripts
- `pnpm dev:backend` / `pnpm dev:frontend`
- `pnpm --filter backend prisma:migrate|generate|seed`
- `pnpm --filter backend lint`
- `pnpm --filter frontend lint`

## Notes
- Frontend fetches articles via SSR for SEO, then enables infinite loading.
- Delete mutation performs soft delete by setting `deletedAt`.
- Update `.env` values to point to your DB (`host=db`, user=`admin`, pass=`admin`, port=`5432`).
