# Product Requirements Document (PRD)

## References
- Product Brief: `product_brief.md`

## Functional Requirements

### FR-001: Home Page & Navigation
Landing page with clear navigation to the 3 main modes (QCM, Flashcards, Timeline) and a theme selector. Shows overall progress summary.

**Acceptance Criteria:**
- [ ] Home page displays 3 mode cards (QCM, Flashcards, Timeline)
- [ ] Progress summary shows completion % per theme
- [ ] Responsive layout works on mobile and desktop
- [ ] Navigation bar present on all pages

**Priority:** HIGH
**Brief Reference:** Goal #5

---

### FR-002: QCM Quiz by Theme
Users can select a theme and answer multiple-choice questions with immediate feedback. Each question has 4 options, one correct answer, and an explanation.

**Acceptance Criteria:**
- [ ] 7 themes available matching course sections
- [ ] Each theme has 10-15 questions
- [ ] Questions display one at a time with 4 answer options
- [ ] Immediate visual feedback (green/red) on answer selection
- [ ] Explanation shown after answering
- [ ] Score displayed at end of quiz
- [ ] Progress saved to localStorage

**Priority:** HIGH
**Brief Reference:** Goal #1, #2

---

### FR-003: Exam Mode
Timed QCM pulling random questions from all themes, simulating real exam conditions.

**Acceptance Criteria:**
- [ ] Configurable number of questions (20, 30, or 40)
- [ ] Timer displayed during exam
- [ ] No explanation shown until end
- [ ] Final score with detailed review of all answers
- [ ] Score history saved to localStorage

**Priority:** MEDIUM
**Brief Reference:** Goal #4

---

### FR-004: Flashcards
Flip cards with a question/concept on front and answer/definition on back. Organized by theme with shuffle option.

**Acceptance Criteria:**
- [ ] Cards flip with smooth animation on click/tap
- [ ] User can mark card as "known" or "to review"
- [ ] Filter by theme or show all
- [ ] Shuffle mode available
- [ ] Progress (known vs to-review) saved to localStorage

**Priority:** HIGH
**Brief Reference:** Goal #2

---

### FR-005: Interactive Timeline
Visual chronological timeline from 1791 to 2017 showing key events in French social law history. Scrollable, zoomable, with event details on click.

**Acceptance Criteria:**
- [ ] Vertical scrollable timeline with year markers
- [ ] Events displayed as cards along the timeline
- [ ] Click/tap on event expands detailed description
- [ ] Color coding by category (laws, unions, institutions, strikes)
- [ ] Smooth scroll navigation between eras
- [ ] Mobile-friendly touch interactions

**Priority:** HIGH
**Brief Reference:** Goal #3

---

### FR-006: Progress Tracking
Persistent tracking of user progress across all modes using localStorage.

**Acceptance Criteria:**
- [ ] Track QCM score per theme (best score, last score)
- [ ] Track flashcard status (known/to-review per card)
- [ ] Track exam mode history (date, score, duration)
- [ ] Reset progress button with confirmation
- [ ] Progress survives page refresh

**Priority:** MEDIUM
**Brief Reference:** Goal #2

---

### FR-007: Course Content Data
All course content structured as typed JSON data files, organized by theme.

**Acceptance Criteria:**
- [ ] 7 theme files with QCM questions (80-100 total)
- [ ] Flashcard data file (50-60 cards)
- [ ] Timeline events data file (40-50 events)
- [ ] All content reviewed against original PDF for accuracy
- [ ] TypeScript types for all data structures

**Priority:** HIGH
**Brief Reference:** Goal #1

---

## Non-Functional Requirements

### NFR-001: Performance
- Static site generation — all pages pre-rendered at build time
- Lighthouse performance score > 90
- First Contentful Paint < 1s on 4G

### NFR-002: Security
- No user data collected server-side
- No API keys or secrets
- All data client-side in localStorage only

### NFR-003: Accessibility
- Semantic HTML
- Keyboard navigable
- Sufficient color contrast
- Screen reader compatible quiz flow

### NFR-004: SEO & Sharing
- Open Graph meta tags for link sharing
- Descriptive page titles per section

## Dependencies

| Dependency | Purpose | Risk |
|-----------|---------|------|
| Next.js 15 | Framework | None — stable |
| Tailwind CSS 4 | Styling | None — stable |
| Framer Motion | Animations (timeline, flashcards) | Low — well maintained |
| Vercel | Hosting | None — free tier sufficient |

## Timeline

| Phase | Scope | Target |
|-------|-------|--------|
| MVP | Project setup + JSON data + QCM + basic navigation | Story 1-3 |
| V1.0 | Flashcards + Timeline + Exam mode + Progress tracking | Story 4-6 |
