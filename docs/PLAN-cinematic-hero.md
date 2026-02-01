# Plan: Cinematic Split Hero & App Launch

## Context
User has requested to **remove the "Coming Soon" page** and launch the main application at the root URL. The new Hero section will follow the **"Cinematic Split"** design pattern (Option A), featuring a split-screen layout with sticky typography and a scrollable visual feed.

## Design System (UI/UX Pro Max)
> **Adaptation**: Applying "Soft UI Evolution" principles to the existing **Gold & Black** luxury palette.

### 🎨 Visual Language
- **Layout**: **Cinematic Split** (Asymmetrical Grid).
    - **Desktop**: Sticky Left (40% Text/CTA) + Scrollable Right (60% Visuals).
    - **Mobile**: Stacked (Visual Hero Top + Scrollable Content Below).
- **Typography**:
    - **Headings**: `Playfair Display` (Serif, Editorial, Luxurious).
    - **Body**: `Inter` / `Be Vietnam Pro` (Sans, Clean, Modern).
- **Colors & Effects**:
    - **Primary**: Brand Black (`#1C1C1C`), Brand Gold (`#C5A059`).
    - **Soft UI**: Use `glassmorphism` (`backdrop-blur-md`) with subtle gold borders (`border-brand-gold/10`) instead of flat solid cards.
    - **Shadows**: Multi-layered soft shadows (`shadow-2xl`) for depth, avoiding harsh black outlines.

### ♿ UX Standards
- **Interactivity**:
    - `cursor-pointer` on all interactive elements.
    - Hover states must have visual feedback (scale 1.02 or color shift) with `duration-300`.
- **Accessibility**:
    - Ensure Gold text on Black background meets **4.5:1 contrast** (WCAG AA).
    - Respect `prefers-reduced-motion`.


## Task Breakdown

### Phase 1: Structural Refactor (Launch App)
- [ ] **Update Root Layout**:
    - Manage `src/app/layout.tsx` to include `Navbar` and `Footer` globally (migrate from `(site)/layout.tsx`).
    - Remove `(site)` route group if no longer needed, or keep for organizational purposes.
- [ ] **Replace Root Page**:
    - Overwrite `src/app/page.tsx` with the logic from `src/app/(site)/home/page.tsx`, but with the *New Hero*.
    - Clean up `ParallaxFloatingCards` usage if it serves no purpose in the new design (or repurpose it).

### Phase 2: Cinematic Hero Implementation
- [ ] **Create `src/components/hero/CinematicHero.tsx`**:
    - **Left Column** (Sticky):
        - Brand Tagline ("Nghệ Thuật Thư Giãn").
        - Main Headline (Large Playfair Display).
        - "Book Now" CTA Button.
    - **Right Column** (Scrollable):
        - Vertical carousel of high-res images (`SPA_GALLERY`).
        - Smooth scroll animations using `framer-motion`.
- [ ] **Integrate Hero**:
    - Add `CinematicHero` to the top of `src/app/page.tsx`.
    - Ensure it pushes the content below (Services, About) organically.

### Phase 3: Cleanup
- [ ] Delete `src/app/(site)/home` (since it's moved to root).
- [ ] Delete `src/app/page.tsx` (old Coming Soon code).

### Phase 4: Verification
- [ ] **Visual Check**:
    - Verify Sticky behavior on the left column.
    - Verify Mobile stacking order.
- [ ] **Navigation Check**:
    - Ensure Navbar/Footer appear correctly on all pages.

## Agent Assignments
- **unassigned**: All tasks.

## Done When
- [ ] "Coming Soon" page is gone. Root URL shows the full site.
- [ ] Hero section features a specialized Split Layout.
- [ ] Navbar/Footer are present.
