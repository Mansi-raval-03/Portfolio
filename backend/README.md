# ClickCraze Backend

Production-ready REST API for the ClickCraze Creations portfolio.
**Stack:** Node.js · Express · TypeScript · Prisma · PostgreSQL · Zod · JWT.

## Folder structure

```
backend/
├── prisma/
│   ├── schema.prisma          # DB schema (AdminUser, ContactMessage, Booking, ChatSession, ChatMessage)
│   └── seed.ts                # Seeds initial admin user
├── src/
│   ├── config/
│   │   ├── env.ts             # Zod-validated env loader
│   │   └── prisma.ts          # Prisma client singleton
│   ├── middleware/
│   │   ├── auth.ts            # JWT requireAuth
│   │   ├── errorHandler.ts    # Central error + 404
│   │   ├── rateLimit.ts       # publicLimiter / authLimiter
│   │   └── validate.ts        # Zod request validator
│   ├── modules/
│   │   ├── auth/              # POST /api/auth/login · GET /api/auth/me
│   │   ├── booking/           # POST /api/bookings · GET (admin)
│   │   ├── chat/              # POST /api/chat (AI concierge)
│   │   └── contact/           # POST /api/contact · GET/PATCH (admin)
│   ├── utils/
│   │   ├── httpError.ts
│   │   └── logger.ts          # pino
│   ├── app.ts                 # Express factory (helmet, cors, morgan, routes)
│   └── server.ts              # Entry point
├── .env.example
├── package.json
└── tsconfig.json
```

## Setup

```bash
cd backend
cp .env.example .env           # then edit DATABASE_URL, JWT_SECRET, etc.
npm install
npm run prisma:generate
npm run prisma:migrate         # creates tables in your Postgres DB
npm run seed                   # creates admin user from .env
npm run dev                    # http://localhost:4000
```

### Production build

```bash
npm run build
npm run prisma:deploy
npm start
```

## REST API

| Method | Path                       | Auth   | Description                               |
|--------|----------------------------|--------|-------------------------------------------|
| GET    | /api/health                | —      | Health check                              |
| POST   | /api/contact               | —      | Submit contact form (rate-limited)        |
| GET    | /api/contact               | admin  | List contact submissions                  |
| PATCH  | /api/contact/:id/status    | admin  | Update message status                     |
| POST   | /api/bookings              | —      | Book a tier (starter/mini-mvp/hourly)     |
| GET    | /api/bookings              | admin  | List bookings                             |
| POST   | /api/chat                  | —      | AI concierge chat (persists session)      |
| POST   | /api/auth/login            | —      | Admin login → JWT                         |
| GET    | /api/auth/me               | admin  | Current admin from JWT                    |

All POST bodies validated with Zod. Errors return `{ error, issues? }`. Admin endpoints require `Authorization: Bearer <jwt>`.

## Environment

See `.env.example`. `LOVABLE_API_KEY` is optional — if missing, `/api/chat` returns a graceful "email me" fallback.

## Connecting from the frontend

The frontend reads `VITE_API_URL` (defaults to `http://localhost:4000`). See `src/lib/api.ts`.
