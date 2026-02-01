# Plan: Detailed Service Pages

## Context
Implementing a rich "Service Showcase" ecosystem to drive SEO and user trust. This involves a main gallery page (`/services`) and detailed, distinct pages for each service category (`/services/[slug]`).

## Goals
- **SEO**: Unique URLs and content for each service type (Hair, Skin, Massage).
- **Persuasion**: Answer "What is it?", "How much?", and "Is it safe?" before booking.
- **Visuals**: Extend the "Cinematic/Soft UI" aesthetic to inner pages.

## Content Strategy
- **Service Data**: Expand `FEATURED_SERVICES` or create a new `SERVICES_DATA` structure containing:
    - `slug` (e.g., `goi-dau-duong-sinh`)
    - `richDescription` (Long form text)
    - `steps` (Array of process steps)
    - `benefits` (Bullet points)
    - `faqs` (Array of Q&A)

## Design System (UI/UX Pro Max)
> **Style**: "Exaggerated Minimalism" - Bold typography, negative space, and "editorial" clarity.

### 🎨 Visual Language
- **Listing Page ("The Menu")**:
    - **Pattern**: "Marketplace/Directory" adapted for single-vendor.
    - **Layout**: Masonry Grid with large, immersive cards.
    - **Interactions**: "Quick View" hover state or direct "Book" button on cards.
- **Detail Page ("The Showcase")**:
    - **Typography**: Massive `Playfair Display` headlines (clamp(3rem, 10vw, 8rem)).
    - **Layout**: Split screen or centralized "Article" layout with sticky "Book This" sidebar.
    - **Whitespace**: Generous padding (py-40) to create a luxurious, unhurried reading experience.
- **Colors & Effects**:
    - **Primary**: Brand Pink/Gold touches on a clean `zinc-50` background.
    - **Glassmorphism**: Used strictly for floating elements (Sticky Nav, Booking FAB).

### ♿ UX Standards
- **Navigation**: "Sticky Table of Contents" on detail pages for long content.
- **Readability**: High contrast (Brand Black on White) for all long-form text.
- **Call to Action**: Persistent "Book Now" button visible at all times on mobile.


## Task Breakdown

### Phase 1: Data & Routing
- [ ] **Data Model**: Create `src/lib/data/services.ts` with comprehensive mock content for at least 3 core services.
- [ ] **Routes**: Ensure `src/app/services/page.tsx` and `src/app/services/[slug]/page.tsx` are correctly set up.
- [ ] **Metadata**: Add dynamic `generateMetadata` for SEO.

### Phase 2: UI Components (`src/components/services/`)
- [ ] **`ServiceCard.tsx`**: Enhanced version of the homepage card for the listing page.
- [ ] **`ServiceHero.tsx`**: Full-width visual header for detail pages.
- [ ] **`ProcessTimeline.tsx`**: Vertical step-by-step visualizer.
- [ ] **`PricingTable.tsx`**: Clean, elegant list of price options/add-ons.
- [ ] **`FAQAccordion.tsx`**: Framer Motion collapsible section.

### Phase 3: Page Implementation
- [ ] **Listing Page (`/services`)**: Grid layout + Filter by category (optional).
- [ ] **Detail Page (`/services/[slug]`)**: 
    - Construct the layout with Sticky Nav.
    - Integrate "Book This Service" CTA floating button.

### Phase 4: Verification
- [ ] **SEO Check**: Verify Title/Description tags per page.
- [ ] **Navigation**: Verify linking from Home -> Service -> Booking.
- [ ] **Mobile**: Check timeline and table readability on small screens.

## Agent Assignments
- **unassigned**: All tasks.

## Done When
- [ ] `/services` lists all available treatments.
- [ ] `/services/goi-dau-duong-sinh` (etc) loads with unique content.
- [ ] Users can navigate smoothly from a Detail page to the Booking wizard with the service pre-selected (Bonus).
