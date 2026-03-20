# Story 06: Interactive Timeline

## References
- **PRD Requirement:** FR-005
- **Architecture Component:** Frontend

## Description
As a student, I want to explore an interactive visual timeline of French social law history (1791–2017) so that I can understand the chronological progression of events.

## Acceptance Criteria
- [ ] Vertical scrollable timeline with a central line
- [ ] Events displayed as cards alternating left/right of the line
- [ ] Year markers along the timeline
- [ ] Click/tap on event card expands detailed description
- [ ] Color coding by category: laws (blue), unions (red), institutions (green), strikes/events (orange)
- [ ] Era sections with headers (1791-1864, 1864-1936, 1936-1968, 1968-2017)
- [ ] Smooth scroll-to navigation for each era
- [ ] Scroll-triggered entrance animations for event cards
- [ ] Mobile: cards stack vertically (single column)

## Technical Notes
- Framer Motion for scroll-triggered animations (whileInView)
- Intersection Observer or framer-motion useInView for lazy reveal
- Sticky era navigation for quick jumps
- Consider virtualization only if performance issues arise (unlikely with ~50 events)

## Tasks
- [ ] Create TimelinePage component
- [ ] Create TimelineEvent card component
- [ ] Create era navigation sidebar/header
- [ ] Implement scroll-triggered animations
- [ ] Implement expand/collapse for event details
- [ ] Add color coding by category
- [ ] Style responsive layout (2-column desktop, 1-column mobile)
- [ ] Test scroll performance

## Testing
- All events render in chronological order
- Expand/collapse works on all events
- Animations don't cause jank on mobile
- Era navigation scrolls to correct section
