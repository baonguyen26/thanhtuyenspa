# Plan: Booking Engine Implementation

## Context
Implementing a fully functional **Appointment Booking Engine** at `/booking`. This feature will allow users to select services, choose a date/time, and confirm their appointment. It will replace the current placeholder page.

## Data Structure & State
- **State Management**: Use `zustand` for a simple client-side store (`useBookingStore`).
    - Store: `selectedService`, `selectedDate`, `selectedTime`, `customerInfo`.
- **Mock Data**: Use `FEATURED_SERVICES` but expanded with duration and price details.

## Design System (UI/UX Pro Max)
> **Pattern**: "Funnel (3-Step Conversion)" - Progressive disclosure with smooth transitions.

### 🎨 Visual Language
- **Flow**: Funnel Pattern (Services -> Date/Time -> Customer Info).
- **Typography**: `Playfair Display` for step headings, `Inter` for functional timeslots.
- **Colors**:
    - **Active Step**: Brand Gold (`#C5A059`).
    - **Inactive Step**: Muted Grey (`#A1A1AA`).
    - **Selection**: High-contrast, accessibility compliant (7:1).
- **Soft UI Effects**:
    - **Service Cards**: `glassmorphism` (`backdrop-blur-md`) + `border-brand-gold/20`.
    - **Hover**: Subtle scale (1.02) + soft gold glow (`shadow-[0_4px_12px_rgba(197,160,89,0.15)]`).
    - **Transitions**: Animated step sliding (`x` axis slide) using `framer-motion` (`easeOut`, 0.3s).

### ♿ UX Standards
- **Progress Indicators**: Clear visual stepper at the top.
- **Micro-Interactions**: Instant feedback on selection (border highlight, tick icon appear).
- **Form Validation**: Inline validation (red border + message) *before* step transition.
- **Mobile First**: Minimum touch target size (44px) for time slots.


## Task Breakdown

### Phase 1: Architecture & Setup
- [ ] **Move Route**: Move `src/app/(site)/booking` to `src/app/booking` (flatten structure).
- [ ] **Cleanup**: Remove empty `src/app/(site)` directory.
- [ ] **Install Deps**: `npm install zustand date-fns clsx tailwind-merge` (if missing).
- [ ] **Create Store**: `src/lib/store/booking-store.ts` to manage wizard state.

### Phase 2: UI Components (`src/components/booking/`)
- [ ] **`ServiceSelection.tsx`**: Grid of selectable service cards.
- [ ] **`DateTimeSelection.tsx`**:
    - Interactive Calendar (Month view).
    - Time slot grid (Morning/Afternoon/Evening).
- [ ] **`CustomerForm.tsx`**: Simple form for Name/Phone/Notes.
- [ ] **`BookingSummary.tsx`**: Sidebar or Bottom sheet showing current selection.

### Phase 3: Page Implementation
- [ ] **`src/app/booking/page.tsx`**:
    - Implement the "Wizard Container" (Step Progress Bar).
    - Render components based on `currentStep`.
    - "Cinematic" transitions between steps using `framer-motion`.

### Phase 4: Verification
- [ ] **Flow Test**: Complete a full booking from start to finish.
- [ ] **Mobile Check**: Ensure calendar and time slots are tappable on small screens.
- [ ] **State Check**: Verify selections persist when going Back/Next.

## Agent Assignments
- **unassigned**: All tasks.

## Done When
- [ ] `/booking` contains a working multi-step form.
- [ ] User can select a service and see it in the summary.
- [ ] User can pick a date and time.
- [ ] "Confirm" button helps simulate a submission (console log or toast).
