# Product Brief - ReviseING Dialogue Social

## Vision
An engaging, free revision app that helps ING4 students ace their Dialogue Social QCM exam through interactive quizzes, flashcards, and a visual timeline.

## Problem Statement
Students need to memorize a dense course covering 200+ years of French social law history, multiple union organizations, legal concepts (hierarchy of norms, principle of favor), and institutional details (CSE, ILO). Traditional PDF re-reading is passive and inefficient for QCM preparation.

## Target Users

| User Type | Description | Key Needs |
|-----------|-------------|-----------|
| ING4 Student | Engineering school student (4th year) | Active recall, self-testing, visual aids for chronology |

## Goals

1. **Complete course coverage** — every key concept, date, and institution from the PDF is represented in at least one question or flashcard
2. **Active recall** — QCM and flashcard formats force retrieval practice, proven more effective than re-reading
3. **Visual chronology** — interactive timeline makes the 1791–2017 history tangible and navigable
4. **Exam simulation** — timed QCM mode replicates real exam conditions
5. **Zero friction** — no signup, no install, just a URL to share on the class group chat

## Non-Goals (Out of Scope)

- User accounts or authentication
- Leaderboards or social features
- AI-generated questions
- Content for other courses
- Backend or database
- Offline PWA mode (nice-to-have for later)

## Success Metrics

| Metric | Target | How Measured |
|--------|--------|-------------|
| Course coverage | 100% of themes covered | Manual review of questions vs PDF sections |
| Question count | 80-100 QCM + 50-60 flashcards | Count in JSON data |
| Load time | < 1s on 4G | Vercel analytics / Lighthouse |
| Mobile usability | Score > 90 Lighthouse | Lighthouse audit |

## Constraints

- Vercel free tier (100GB bandwidth/month — more than enough for a class)
- No runtime costs — everything is static
- Must be deployable in a single session

## Open Questions

- None — all decisions made during brainstorm (see `brainstorms/revision-app.md`)
