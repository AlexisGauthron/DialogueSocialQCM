# Agent Pipeline (Detailed Reference)

> **Note**: This is the full pipeline reference for humans. Agents do NOT read this file — each agent only sees its own instructions and a pointer to the next phase.

## Decision: Full Pipeline vs Quick Flow

```
User request
    │
    ├─ Touches ≤ 3 files AND no architecture change?
    │     YES → QUICK FLOW (quick_dev agent)
    │     NO  → FULL PIPELINE (6 phases below)
    │
    ├─ Bug fix or typo?
    │     YES → QUICK FLOW
    │     NO  → FULL PIPELINE
    │
    └─ New feature or structural change?
          YES → FULL PIPELINE
```

## Full Pipeline (6 Phases)

```
User request
    │
    ▼
┌─ 1. PLANNER ──────────────────────────────┐
│  Clarify the need, update brief/PRD,       │
│  create stories                            │
│  ➜ Validation checklist + user approval    │
└────────────────────────────────────────────┘
    │
    ▼
┌─ 2. ARCHITECT ─────────────────────────────┐
│  Design file structure, API contracts,     │
│  data models, log decisions                │
│  ➜ Readiness check (PASS/CONCERNS/FAIL)   │
│  ➜ User validates architecture             │
└────────────────────────────────────────────┘
    │
    ▼
┌─ 3. DEV ───────────────────────────────────┐
│  Write the code following architecture     │
│  Run linters, fix all errors               │
└────────────────────────────────────────────┘
    │
    ▼
┌─ 4. QA ────────────────────────────────────┐
│  Write tests, run them, check conventions, │
│  verify acceptance criteria                │
│  ➜ Validation checklist (PASS/FAIL)        │
│                                            │
│  If FAIL → loop back to DEV:              │
│    DEV fixes → QA re-validates            │
│    Repeat until PASS                       │
│    Present only passing results to user    │
└────────────────────────────────────────────┘
    │ (only when PASS)
    ▼
┌─ 5. SUMMARIZER ────────────────────────────┐
│  Summarize all changes, decisions, and why │
│  List files to delete (if any)             │
│  ➜ User validates the summary              │
└────────────────────────────────────────────┘
    │
    ▼
┌─ 6. COMMIT ────────────────────────────────┐
│  Conventional commit with auto scope       │
│  ➜ User validates the commit message       │
└────────────────────────────────────────────┘
```

## Quick Flow (Small Changes)

```
User request (small fix/change)
    │
    ▼
┌─ QUICK_DEV ───────────────────────────────┐
│  1. Read relevant CLAUDE.md                │
│  2. Implement the change                   │
│  3. Run linters + existing tests           │
│  4. Quick summary of what changed          │
│  5. Commit                                 │
└────────────────────────────────────────────┘
```

## Critical Rules
- Always follow all phases in the full pipeline, in order
- Always ask user validation between phases (specs, architecture, summary)
- Use each agent's `.claude/agents/<name>.md` for detailed behavior
- Use quick flow only for small, low-risk changes
- If QA fails, loop back to DEV automatically — present only passing results to user

## TODO Tracking

Each agent updates `docs/bmad/todo.md` during its phase. The tracker provides centralized visibility into story progress.

### Status Transitions

```
PLANNED → DESIGNED → IMPLEMENTED → VALIDATED → DONE
(planner)  (architect)  (dev)         (qa pass)    (summarizer)
                          ↑               │
                          └─ IMPLEMENTING ←┘  (qa fail → dev fixes)
```

### Agent Responsibilities

| Phase | Agent | Action |
|-------|-------|--------|
| 1 | Planner | Create rows with status `PLANNED` (create file if absent) |
| 2 | Architect | Update to `DESIGNED` |
| 3 | Dev | Update to `IMPLEMENTED` (or `IMPLEMENTING` on QA loop) |
| 4 | QA | Update to `VALIDATED` (pass) or `IMPLEMENTING` (fail) |
| 5 | Summarizer | Update to `DONE` |

### Tracker Format

File: `docs/bmad/todo.md`

```markdown
| Story | Title | Status | Phase | PRD Refs | Notes |
|-------|-------|--------|-------|----------|-------|
| story_001 | ... | PLANNED | planner | FR-001 | ... |
```
