# mycoffe

Coffee shop landing + admin built with Next.js (App Router), Tailwind CSS, shadcn/base-ui and Prisma (MongoDB).

## Features

- Landing, about, contact and menu pages with route groups and their own layouts
- Prisma-backed `coffee` and `posts` models
- REST API:
  - `GET/POST /api/coffee`
  - `GET/PATCH/DELETE /api/coffee/[id]`
  - `GET/POST /api/posts`
  - `GET/PATCH/DELETE /api/posts/[id]`
- Admin dashboard (`/admin`) for creating and deleting coffee and posts
- Dynamic product pages: `/menu/[id]` with `generateMetadata`

## Getting Started

1. Copy `.env.example` to `.env` and set `DATABASE_URL` (MongoDB).
2. Install dependencies and generate the Prisma client:

```bash
npm install
npx prisma generate
```

3. Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — run ESLint
