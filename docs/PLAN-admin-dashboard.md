# Plan: Admin Dashboard (Mission Control)

## Context
Implementing the **Admin Dashboard** (`/admin`), a "Command Center" for the spa owner to manage bookings, view performance metrics, and handle operations. This interface will be hidden from public view (conceptually) and focused on productivity.

## Goals
- **Management**: View and update status of appointments (Pending, Confirmed, Completed).
- **Overview**: Quick glance at daily schedule and revenue.
- **Usability**: Clean, "Soft UI" aesthetics adapted for data density.

## Data & State
- **Mock Auth**: Simple pin code or local storage check to "protect" the route.
- **Data Persistence**: Since we don't have a real backend, we will use `localStorage` to persist "Bookings" between the public site and admin panel (simulating a database).
    - Update `useBookingStore` to sync with `localStorage`.
    - Create `useAdminStore` to read this data.

## Design System (UI/UX Pro Max)
> **Style**: "Data-Dense Soft UI" - High information density with approachable aesthetics.

### 🎨 Visual Language
- **Layout**: **Sidebar Shell**. Fixed left navigation (dark brandy color) with scrollable main area (`bg-zinc-50`).
- **Typography**: 
    - **Headings**: `Playfair Display` (Brand identity).
    - **Data/Numbers**: `Fira Sans` or `Inter` (Tabular nums) for precise readability.
- **Colors**:
    - **Status Indicators**: Soft Pills (`bg-yellow-100 text-yellow-800` for Pending, `bg-green-100 text-green-800` for Confirmed).
    - **Active Elements**: Brand Gold borders/shadows.
- **Components**:
    - **Stats Cards**: Minimal white cards with "Sparkline" charts (simplified).
    - **Kanban Board**: Drag-and-drop style columns for Appointment status management.
    - **Filter Bar**: Glassmorphism sticky animation for filtering bookings by date/service.

### ♿ UX Standards
- **Data Density**: Compact rows (40px height) to show more data without scrolling.
- **Hover Actions**: "Quick Actions" (Edit/Cancel) only appear on row hover to reduce visual clutter.
- **Feedback**: Toast notifications for all state changes (e.g., "Booking Confirmed").


## Task Breakdown

### Phase 1: Foundation & Auth
- [ ] **Auth Layer**: Create a simple `AdminGuard` component.
- [ ] **Admin Layout**: Refactor `src/app/admin/layout.tsx` with a proper Sidebar and Shell.
- [ ] **Store Upgrade**: Enhance `booking-store.ts` to persist submissions to `localStorage` (so Admin can read them).

### Phase 2: Dashboard Overview (`/admin`)
- [ ] **Stats Widgets**: "Today's Appts", "Total Revenue" (Mock), "New Customers".
- [ ] **Quick Actions**: "Add Booking", "Blackout Time".

### Phase 3: Appointment Manager (`/admin/appointments`)
- [ ] **List View**: Table showing Time, Customer, Service, Status.
- [ ] **Kanban View**: Columns for statuses (Pending -> Confirmed -> Done).
- [ ] **Actions**: Buttons to "Confirm" or "Cancel" an appointment (updates store).

### Phase 4: Verification
- [ ] **Data Sync**: Book on public site -> Appears in Admin immediately.
- [ ] **Responsiveness**: Admin panel should work on iPad/Tablet.

## Agent Assignments
- **unassigned**: All tasks.

## Done When
- [ ] `/admin` is accessible.
- [ ] A new booking made on the homepage appears in the Admin list.
- [ ] Owner can change a booking status.
