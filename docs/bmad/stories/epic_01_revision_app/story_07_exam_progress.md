# Story 07: Exam Mode & Progress Tracking

## References
- **PRD Requirement:** FR-003, FR-006
- **Architecture Component:** Frontend

## Description
As a student, I want a timed exam mode and a progress dashboard so that I can simulate real exam conditions and track my improvement over time.

## Acceptance Criteria

### Exam Mode
- [ ] Configuration screen: choose 20, 30, or 40 questions
- [ ] Questions drawn randomly from all themes
- [ ] Countdown timer visible during exam
- [ ] No explanation shown during exam (only correct/wrong)
- [ ] Final results page with score, time taken, and per-question review
- [ ] Option to retry with new random selection

### Progress Dashboard
- [ ] Accessible from home page
- [ ] Shows per-theme QCM best score and last score
- [ ] Shows flashcard stats (known vs to-review per theme)
- [ ] Shows exam history (date, score, duration) — last 10 attempts
- [ ] Reset all progress button with confirmation dialog

## Technical Notes
- Timer with useEffect interval, pauses if tab hidden (optional)
- Exam history stored as array in localStorage
- Progress dashboard reads from same localStorage keys as other features

## Tasks
- [ ] Create ExamConfigPage component
- [ ] Create ExamPage component (reuse QuestionCard from Story 04)
- [ ] Create Timer component
- [ ] Create ExamResults component with detailed review
- [ ] Create ProgressDashboard page
- [ ] Create ResetProgress component with confirmation
- [ ] Wire all localStorage reads/writes

## Testing
- Timer counts down correctly
- Exam pulls questions from multiple themes
- Results correctly show which answers were wrong
- Progress dashboard reflects actual quiz/flashcard/exam data
- Reset clears all data
