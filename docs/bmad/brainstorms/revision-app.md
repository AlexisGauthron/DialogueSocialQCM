## Brainstorm : App de revision — Dialogue Social
**Date** : 2026-03-20
**Status** : validated

### Context
ING4 course on social dialogue in France (N. Dacher). Evaluation by QCM. Content covers: social law chronology (1791-2017), unions, representativeness, CSE, hierarchy of norms, principle of favor, CSR, ILO. ~970 lines of dense content.

### Chosen Approach: Static hybrid — QCM + Flashcards + Interactive Timeline

**Stack**: Next.js + Tailwind CSS + Vercel (free tier)
**Cost**: 0 EUR
**Auth**: None — public app, shareable with class

### Features
1. **QCM by theme** — pre-written questions covering the entire course
2. **Flashcards** — dates, definitions, key concepts
3. **Interactive timeline** — visual chronology 1791-2017
4. **Score tracking** — localStorage, no backend needed
5. **Responsive** — mobile-friendly for studying on the go

### Decisions
- No AI API — all questions pre-defined in JSON
- No database — localStorage for progress
- No auth — public access for the whole class
- Content structured by theme: chronology, unions, CSE, hierarchy of norms, principle of favor, CSR/stakeholders, ILO

### Next Steps
- [ ] Run /plan-feature to design implementation
- [ ] Structure PDF content into JSON data
- [ ] Build and deploy on Vercel
