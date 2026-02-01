# Plan: Service Management (CMS) - UI/UX Pro Max Edition

## Context
The "Services" are the core product of Thanh Tuyen Spa. We need a premium Admin Interface to manage them.
- **Visual Style**: "Modern Luxury" (Clean, Minimal, Soft Shadows).
- **Tech Stack**: Uploadthing (Images), React Hook Form + Zod (Validation), Server Actions.

## Goal
Build a high-fidelity CRUD interface for `Service` management that feels "app-like" and responsive.

## Design System Specs (Auto-Generated)
- **Palette**: `bg-zinc-50` (Surface), `text-zinc-900` (Primary), `text-zinc-500` (Muted), `accent-rose-500` (Brand).
- **Typography**: Headings `font-serif` (Playfair), Body `font-sans` (Inter/Vietnam).
- **Cards**: `bg-white rounded-xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow`.
- **Inputs**: `h-10 rounded-lg border-zinc-200 focus:ring-2 focus:ring-rose-500/20`.

## Task Breakdown

### Phase 1: Infrastructure & Assets
- [ ] **Uploadthing Setup**:
    - Install `uploadthing @uploadthing/react`.
    - Create API Route `src/app/api/uploadthing/core.ts` & `route.ts`.
    - Env Vars: `UPLOADTHING_SECRET`, `UPLOADTHING_APP_ID`.
- [ ] **UI Components** (shadcn/ui compatible):
    - `Button` (Variants: default, outline, ghost).
    - `Input`, `Textarea`, `Label`.
    - `Table` (Modern, sticky header).
    - `Dialog` (for Delete confirmation).
    - `Toast` (Sonner - for success/error feedback).

### Phase 2: Server Actions & Validation
- [ ] **Schema (`src/lib/schemas/service.ts`)**:
    - Zod Schema: `name` (min 2), `price` (min 0), `duration` (min 15), `image` (url).
- [ ] **Actions (`src/actions/services.ts`)**:
    - `createService`: Revalidate path `/admin/services`.
    - `updateService`: Optimistic updates support ready.
    - `deleteService`: Revalidate path.
    - **Error Handling**: Return `{ error: "Message" }` or `{ success: true }`.

### Phase 3: Premium UI Components
- [ ] **FileUpload Component**:
    - Custom Design (Not default Uploadthing UI).
    - State: Idle (Dashed border), Uploading (Progress bar), Done (Preview + Remove button).
    - UX: Drag & drop zone with `bg-zinc-50 hover:bg-zinc-100 transition-colors`.
- [ ] **ServiceForm**:
    - Layout: 2-column grid on desktop.
    - Section Headers: "Basic Info", "Media", "Pricing".
    - Sticky "Save" bar on mobile? (Maybe standard bottom is fine).
- [ ] **ServiceCard / TableRow**:
    - Show Image Thumbnail (Aspect Square, object-cover, rounded-md).
    - Price formatted as `new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })`.

### Phase 4: Page Assembly
- [ ] **List Page (`/admin/services`)**:
    - Header: "Services" (H1 Serif) + "Create New" (Primary Button).
    - Empty State: "No services found. Add your first service." (with illustration).
    - Table with Skeleton Loader during fetch.
- [ ] **Create/Edit Pages**:
    - Breadcrumbs: `Services > New`.
    - Form constrained max-width (`max-w-2xl`) for readability.

## Verification
- [ ] **Visual**: Hover states on Inputs/Buttons are smooth (`duration-200`).
- [ ] **Functional**: Image upload works and displays preview immediately.
- [ ] **Feedback**: Success toast appears top-right after saving.
- [ ] **Responsive**: Table scrolls horizontally on mobile, but Cards stack? (Use Table for now).

## Agent Assignments
- **unassigned**: All tasks.
