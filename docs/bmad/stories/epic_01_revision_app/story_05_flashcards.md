# Story 05: Flashcards

## References
- **PRD Requirement:** FR-004
- **Architecture Component:** Frontend

## Description
As a student, I want to flip through flashcards with key concepts and dates so that I can memorize definitions and chronological facts.

## Acceptance Criteria
- [ ] Card displays front (question/term) by default
- [ ] Click/tap flips card with smooth 3D animation to show back (answer)
- [ ] Swipe or button navigation between cards
- [ ] "I know this" and "Review again" buttons after flip
- [ ] Filter by theme or show all cards
- [ ] Shuffle mode toggle
- [ ] Counter showing current card / total and known / to-review stats
- [ ] Status persisted to localStorage

## Technical Notes
- Framer Motion for flip animation (rotateY transform)
- Swipe gestures via framer-motion drag
- Card status stored per card ID in localStorage

## Tasks
- [ ] Create FlashcardPage component
- [ ] Create FlipCard component with animation
- [ ] Create card navigation (prev/next/swipe)
- [ ] Create theme filter and shuffle controls
- [ ] Implement known/to-review tracking
- [ ] Wire localStorage persistence
- [ ] Style for mobile-first experience

## Testing
- Card flip animation smooth on mobile
- Known/to-review status persists after refresh
- Filter correctly reduces card set
- Shuffle produces different order
