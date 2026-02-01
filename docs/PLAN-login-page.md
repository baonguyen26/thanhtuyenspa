# Plan: Branded Admin Login

## Context
The default NextAuth login page is unstyled and generic. We need a professional entry point for the Admin Portal.
- **Style**: "Modern Luxury" (matching the Spa theme).
- **Function**: Credentials Login (Email/Password).
- **Tech**: React Hook Form, Zod, Server Actions, NextAuth.

## Goal
Build a secure, beautiful key-in-hand login experience at `/login`.

## Task Breakdown

### Phase 1: Logic & Validation
- [ ] **Schema (`src/lib/schemas/auth.ts`)**:
    - Zod Schema: `email` (email), `password` (min 6).
- [ ] **Action (`src/actions/auth.ts`)**:
    - `login(values)`: Wraps `signIn("credentials")` from `src/auth.ts`.
    - Handles `AuthError` and returns user-friendly messages.

### Phase 2: UI Components
- [ ] **Login Form (`src/components/auth/LoginForm.tsx`)**:
    - Card layout using Shadcn `Card` or custom div.
    - Fields: Email, Password.
    - Submit Button: "Sign In" with pending state.
    - Error Alert: Display `CredentialsSignin` errors gracefully.

### Phase 3: Page Assembly
- [ ] **Login Page (`src/app/login/page.tsx`)**:
    - Route Group `(auth)`? Or just root `app/login`.
    - Layout: Centered Card on a subtle background (e.g., blurred spa image).
    - Header: Spa Logo + "Admin Access".

### Phase 4: Middleware Update
- [ ] **Update Redirect**:
    - Change `middleware.ts` to redirect unauthenticated users to `/login` instead of `/api/auth/signin`.

## Verification
- [ ] **Visual**: Page looks premium (Glassmorphism/Soft shadows).
- [ ] **Functional**: Correct credentials redirect to `/admin`.
- [ ] **Error Handling**: Wrong password shows "Invalid credentials" toast/alert.

## Agent Assignments
- **unassigned**: All tasks.
