# Story 02: Course Content Extraction to JSON

## References
- **PRD Requirement:** FR-007
- **Architecture Component:** Data

## Description
As a developer, I want to extract all course content from the PDF into structured JSON files so that the app has complete, accurate revision material.

## Acceptance Criteria
- [ ] 7 theme JSON files with QCM questions (80-100 total questions)
- [ ] Flashcard JSON file with 50-60 cards covering dates, definitions, actors
- [ ] Timeline JSON file with 40-50 chronological events (1791-2017)
- [ ] All data conforms to TypeScript types from Story 01
- [ ] Content reviewed against original PDF for accuracy

## Technical Notes
- Themes: (1) Intro & RSE, (2) Chronologie 1791-1936, (3) Chronologie 1936-2017, (4) Syndicats & representativite, (5) Acteurs du dialogue social, (6) CSE, (7) Hierarchie des normes & principe de faveur
- Each QCM question: 4 options, 1 correct, explanation text
- Each flashcard: front (question/term), back (answer/definition), theme tag
- Each timeline event: year, title, description, category (law/union/institution/strike)
- Split chronology into 2 themes to keep quiz lengths manageable

## Tasks
- [ ] Create QCM questions for each of the 7 themes
- [ ] Create flashcard data
- [ ] Create timeline events data
- [ ] Cross-reference all content with PDF
- [ ] Validate all JSON files against TypeScript types

## Testing
- All JSON imports without errors
- No duplicate question IDs
- Every theme has at least 10 QCM questions
