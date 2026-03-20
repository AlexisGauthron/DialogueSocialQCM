# Story 04: QCM Quiz by Theme

## References
- **PRD Requirement:** FR-002
- **Architecture Component:** Frontend

## Description
As a student, I want to take QCM quizzes organized by theme with immediate feedback and explanations so that I can actively test my knowledge.

## Acceptance Criteria
- [ ] Quiz page displays one question at a time
- [ ] 4 answer buttons clearly laid out
- [ ] Clicking an answer shows green (correct) or red (wrong) feedback
- [ ] Correct answer highlighted if user chose wrong
- [ ] Explanation text appears after answering
- [ ] "Next" button advances to next question
- [ ] Progress bar shows current question number
- [ ] Score summary at end with option to retry or go back
- [ ] Score saved to localStorage per theme

## Technical Notes
- Quiz state managed with React useState/useReducer
- Questions shuffled on each attempt
- Answer options shuffled per question
- Transition animations between questions

## Tasks
- [ ] Create QuizPage component
- [ ] Create QuestionCard component
- [ ] Create AnswerButton component with feedback states
- [ ] Create ScoreSummary component
- [ ] Implement quiz logic (state machine: question → answered → next)
- [ ] Wire localStorage persistence
- [ ] Add animations for question transitions

## Testing
- Can complete a full quiz for any theme
- Score correctly calculated
- Progress persists after page refresh
- Works on mobile (touch targets large enough)
