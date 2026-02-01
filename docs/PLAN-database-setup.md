# Plan: Database & Auth Setup

## Context
We are establishing the backend foundation for **Thanh Tuyen Spa**.
- **Deployment**: Vercel (Requires connection pooling or serverless-friendly DB config).
- **Auth**: NextAuth.js (Auth.js v5) with Prisma Adapter.
- **Database**: PostgreSQL (Prisma ORM).

## Goal
Initialize the database schema and authentication system to support User accounts, Services, and Bookings.

## Task Breakdown

### Phase 1: Database Initialization
- [ ] **Install Dependencies**:
    - `npm install prisma @prisma/client @auth/prisma-adapter`
    - `npm install next-auth@beta` (Using v5 beta for Next.js 14/15/16 compatibility)
- [ ] **Prisma Init**:
    - Run `npx prisma init`.
    - Configure `datasource db` in `schema.prisma` (Add `directUrl` for migrations if using connection pooling later).

### Phase 2: Schema Design
- [ ] **Define Auth Models** (Required by Adapter):
    - `User`, `Account`, `Session`, `VerificationToken`.
    - *Decision*: User ID will be `String @id @default(cuid())` for best compatibility.
- [ ] **Define Business Models**:
    - `Service`: id, name, description, price, duration, image.
    - `Booking`: id, userId, serviceId, date, status (PENDING, CONFIRMED, CANCELLED).
    - `Review`: id, bookingId, rating, comment.

### Phase 3: Auth Implementation
- [ ] **Environment Setup**:
    - Add `AUTH_SECRET`, `DATABASE_URL` to `.env.local`.
- [ ] **Auth Config (`src/admin/auth.ts`)**:
    - Configure providers (Credentials for testing, Google/Facebook optional for now).
    - Attach `PrismaAdapter`.
- [ ] **Middleware (`middleware.ts`)**:
    - Protect `/admin` and `/api/user` routes.
- [ ] **Session Provider**:
    - Create `SessionProvider` wrapper if strict client-side access is needed (Optional in v5, often just `auth()` on server).

### Phase 4: Verification
- [ ] **Schema Check**: Run `npx prisma format` & `npx prisma generate`.
- [ ] **DB Push**: Run `npx prisma db push` to sync with dev DB (requires connection string).
- [ ] **Studio**: Run `npx prisma studio` to verify tables exist.

## Agent Assignments
- **unassigned**: All tasks.

## Verification
- [ ] `npx prisma studio` opens without errors.
- [ ] Middleware blocks access to `/admin` when not logged in (to be tested after implementation).
