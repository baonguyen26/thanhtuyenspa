# Plan: Replace 3D Visuals with Parallax Motion

## Context
Refactoring the "Coming Soon" page (`src/app/page.tsx`) to remove `Three.js` dependencies and implement a high-performance "Parallax Floating Cards" effect using `framer-motion`. This aligns with the "Option A" decision and the "UI/UX Pro Max" recommendations for a luxury spa experience.

## Design System (Pro Max Standards)

> **Style Override**: Adapted "Soft UI Evolution" principles to existing **Brand Gold/Black** identity.

### 🎨 Visual & Layout
- **Pattern**: **Horizontal Scroll Journey** (implied) or **Immersive Floating Grid**.
- **Typography**:
    - Headings: **Playfair Display** (Elegant, Editorial)
    - Body: **Inter** (Clean, Legible)
- **Effects**:
    - **Glassmorphism**: `backdrop-filter: blur(12px)` with subtle gold borders (`border-brand-gold/20`).
    - **Shadows**: Soft, multi-layered shadows for depth (`shadow-2xl` + custom colored glow).
    - **Motion**: "Silky" transitions (duration: 700ms, ease: [0.16, 1, 0.3, 1]).

### ♿ UX & Accessibility
- **Interactivity**: All cards must have `cursor-pointer` and `hover:scale-105` feedback.
- **Contrast**: Ensure Gold text on Black background meets WCAG AA (4.5:1).
- **Reduced Motion**: Respect `prefers-reduced-motion` media query.

## Task Breakdown

### Phase 1: Cleanup & Setup
- [ ] Uninstall `three`, `@react-three/fiber`, `@react-three/drei`
    - `npm uninstall three @react-three/fiber @react-three/drei @types/three`
- [ ] Delete `src/components/three/HeroScene.tsx`
- [ ] Remove `src/components/three` directory if empty

### Phase 2: Implementation (Framer Motion)
- [ ] **Create `src/components/ui/ParallaxFloatingCards.tsx`**
    - [ ] Implement "Immersive Grid" layout.
    - [ ] Apply **Playfair Display** for card titles.
    - [ ] Add `framer-motion` useTransform for mouse-based parallax (sway effect).
    - [ ] **Mobile**: Fallback to gentle auto-float animation (no mouse events).
- [ ] **Refactor `src/app/page.tsx`**
    - [ ] Replace `HeroScene` with `ParallaxFloatingCards`.
    - [ ] Implement **Glassmorphism** overlays for text readability.
    - [ ] Ensure "Call to Action" buttons have `cursor-pointer` and distinct hover states.
- [ ] **Optimize Assets**
    - [ ] Verify `SPA_GALLERY` images use `next/image` with `placeholder="blur"`.
    - [ ] Add explicit `alt` text to all imagery.

### Phase 3: Verification & UX Audit
- [ ] **Visual Quality Check**
    - [ ] No emojis used as icons (use Lucide/Heroicons).
    - [ ] Hover states smooth (no layout shifts).
    - [ ] Text contrast verification (Gold/Black).
- [ ] **Performance Audit**
    - [ ] Run `lighthouse_audit.py` (Target: LCP < 2.5s).
    - [ ] Verify 60fps scrolling on mobile simulation.
- [ ] **Browser Testing**
    - [ ] Test on Safari (check for glassmorphism glitches).
    - [ ] Test on Firefox.

## Agent Assignments
- **unassigned**: All tasks (Antigravity handles execution).

## Done When
- [ ] Three.js libraries are removed.
- [ ] UI reflects "Luxury/Editorial" vibe (Playfair font, Glass, Gold).
- [ ] Mouse interactive parallax creates depth without WebGL.
- [ ] All checklist items in Phase 3 pass.
