# Plan: Route Groups Refactor

## Context
Currently, `src/app/layout.tsx` wraps the entire application with the Public Navbar and Footer. This causes the Admin Panel (`/admin`) to show the user navigation on top of its own sidebar, creating a "Double Header" issue.

## Goal
Decouple the layouts using Next.js **Route Groups**.
- **Public Site**: `(site)` group -> Standard Layout (Navbar + Footer).
- **Admin Panel**: `(admin)` group -> Admin Layout (Sidebar + Shell).
- **Root**: `app/layout.tsx` -> Global styles & Fonts only.

## Task Breakdown

### Phase 1: Directory Structure Change
- [ ] **Create Groups**:
    - `mkdir -p src/app/\(site\)`
    - `mkdir -p src/app/\(admin\)`
- [ ] **Move Public Routes**: Move `page.tsx`, `booking/`, `services/`, `about/` (if exists) into `(site)`.
- [ ] **Move Admin Routes**: Move `admin/` contents into `(admin)`. (Note: `admin` folder itself might become redundancy if we map `(admin)/dashboard` to `/admin`, or we just put `admin` folder inside `(admin)` group to keep the URL `/admin`). 
    - *Decision*: We want the URL to be `/admin`. easier to just put the existing `admin` folder inside the `app` root? No, Route groups don't affect URL.
    - If we move `src/app/admin` to `src/app/(admin)/admin`, the URL is still `/admin`.
    - Wait, if `admin` has its own layout, we can just leave `admin` folder as is? 
    - **Correction**: Accessing `src/app/layout.tsx` affects `src/app/admin/layout.tsx`. To stop inheritance, we MUST put public pages in a group.
    - **Plan**: Move `page.tsx` (Home) and others to `(site)`. Leave `admin` folder at root? No, `admin` also inherits Root Layout. 
    - **Better Plan**:
        - `src/app/(site)/...` (Home, Booking, Services)
        - `src/app/(admin)/admin/...` 
        - Root `layout.tsx` only has `<html><body>`.

### Phase 2: Layout Refactoring
- [ ] **Root Layout (`src/app/layout.tsx`)**:
    - Remove `Navbar` and `Footer`.
    - Keep `Fonts` and `Globals`.
- [ ] **Site Layout (`src/app/(site)/layout.tsx`)**:
    - Create new layout.
    - Import `Navbar` and `Footer`.
    - Wrap children.
- [ ] **Admin Layout**:
    - Move `src/app/admin/layout.tsx` to `src/app/(admin)/admin/layout.tsx`.
    -Ensure `AdminSidebar` has `z-index: 50` to prevent content overlap (UX check).

### Phase 3: UX & Transition (UI/UX Pro Max)
- [ ] **Loading States**: Add `src/app/(admin)/loading.tsx` (Skeleton Dashboard) and `src/app/(site)/loading.tsx` (Brand Spinner) to prevent "Content Jumping" during layout switches.
- [ ] **Error Handling**: Add distinct `error.tsx` for Admin vs Site.

### Phase 4: Route Testing
- [ ] **Home**: Check `/` works and has Navbar.
- [ ] **Admin**: Check `/admin` works and has NO Navbar (only Sidebar).

## Agent Assignments
- **unassigned**: All tasks.

## Verification
- [ ] Build passes (`npm run build`).
- [ ] Visual check of Admin Panel.
