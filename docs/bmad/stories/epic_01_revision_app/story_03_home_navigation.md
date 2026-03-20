# Story 03: Home Page & Navigation

## References
- **PRD Requirement:** FR-001
- **Architecture Component:** Frontend

## Description
As a student, I want a clean home page with clear navigation to QCM, Flashcards, and Timeline modes so that I can quickly start revising.

## Acceptance Criteria
- [ ] Home page with app title, description, and 3 mode cards
- [ ] Each mode card shows icon, title, brief description
- [ ] Progress summary on home page (completion % per theme)
- [ ] Responsive navigation bar on all pages
- [ ] Theme selector page for QCM mode (list of 7 themes with progress)
- [ ] Mobile hamburger menu or bottom nav

## Technical Notes
- Use Next.js App Router for page routing
- Routes: `/`, `/qcm`, `/qcm/[theme]`, `/flashcards`, `/timeline`, `/exam`
- Progress data read from localStorage via custom hook

## Tasks
- [ ] Create home page with mode cards
- [ ] Create navigation bar component
- [ ] Create theme selector page for QCM
- [ ] Create useProgress custom hook for localStorage
- [ ] Style everything with Tailwind
- [ ] Test responsive layout on mobile viewport

## Testing
- All routes accessible
- Navigation works on mobile and desktop
- Progress displays correctly (default 0% for new user)
