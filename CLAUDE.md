# Project Instructions for Claude

## Communication
**Always respond in French.** Write all code, commits, comments, and docs in English.

## Architecture Rules (Most Critical)
- Modules are **isolated**: each module has clear boundaries and a single responsibility
- Modules communicate **via API calls or shared contracts**, never by direct import of internal code
- Shared types, constants, and utilities live in a **common/shared module** accessible to all
- Module layering (e.g., API → services → repositories) is defined in `docs/bmad/architecture.md`
- Respect all boundaries defined in `docs/bmad/project_context.md` and `docs/bmad/architecture.md`

## Agent Pipeline (Complex → Read First)
When asked to implement something, decide: **full pipeline or quick flow**.

- **Quick flow** (bug fix, < 3 files, no architecture change) → use `quick_dev` agent
- **Full pipeline** (new feature, structural change) → start with **planner agent** (Phase 1/6). The planner will guide through remaining phases step by step.

**Agent instructions**: Each agent has detailed rules in `.claude/agents/<name>.md`.
**Full reference (for humans only)**: `@docs/guides/pipeline.md`

## Thinking Directives
- Architecture decisions and complex design: **think harder**
- Bug investigation and debugging: **think hard**
- Routine code implementation: **think**

## First Run — Project Setup
On first interaction, read `docs/bmad/project_context.md`. If it still contains `<!-- REPLACE` placeholders, start onboarding:

1. **Detect if this is an existing project** — check for `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `Gemfile`, `composer.json`, `pom.xml`, `src/`, `app/`, `lib/`, or a non-template `README.md`
2. **If existing project detected** → propose `/bootstrap` first. It will auto-detect the tech stack, conventions, and test commands from the codebase. After bootstrap, resume onboarding for any sections still containing `<!-- REPLACE` or `<!-- TODO` placeholders.
3. **If fresh/empty project** → conversational onboarding:
   1. Ask the user to describe the project (what it does, who it's for)
   2. Ask for the tech stack (languages, frameworks, databases, hosting)
   3. Ask for core constraints (performance, offline, budget, etc.)
   4. Fill `docs/bmad/project_context.md` with the answers
   5. Ask for naming conventions → fill `docs/guides/conventions.md`
   6. Ask for test/lint commands → fill `docs/testing_guide.md`
   7. Summarize what was configured, suggest next step: `/brainstorm` or `/plan-feature`

Skip any step the user has already filled. Be conversational, not a questionnaire.

## Project Structure
Defined in `docs/bmad/project_context.md`. Read the `CLAUDE.md` in each directory before working in it.

## Naming Conventions
Defined in `docs/guides/conventions.md`. To be filled during project setup.

## Git
- **Commits**: Conventional Commits in English — `feat(scope): description`
- **Branches**: `feat/`, `fix/`, `refactor/`, `docs/`
- **Scopes**: adapt to your project modules (e.g., `api`, `web`, `core`, `docs`, `tests`, `deps`, `ci`)

Example: `feat(api): add user authentication endpoint`
**Full reference**: `@docs/guides/git.md`

## Permissions
Work autonomously. Read, write, edit, search the web, use git freely.
**File deletion**: collect deletions in a list, continue working, present the list at the END for user approval.
**Web research**: after every web search, append all consulted sources to `docs/bmad/sources.md` (title, link, date). Create the file if it doesn't exist.
**Feedback**: when the user says "retiens ça" or reports an issue with the kit, append to `docs/bmad/feedback.md`

## Context Management
- When context gets large, use `/compact` with: "Preserve: modified file list, current pipeline phase, pending decisions"
- Delegate deep research to subagents to keep main context clean

## GitNexus (Optional)
If the project has been indexed with GitNexus (`/setup-gitnexus`), agents automatically use MCP tools for deeper codebase analysis: dependency graphs, impact analysis, and systematic pattern detection. The kit works identically without GitNexus — it's a performance boost, not a requirement.

## Key Docs
- `docs/bmad/project_context.md` — Project identity, stack, constraints (read first on any new project)
- `docs/bmad/market_research.md` → `docs/bmad/product_brief.md` → `docs/bmad/prd.md` → `docs/bmad/architecture.md` → `docs/bmad/stories/`
- `docs/bmad/todo.md` — TODO tracker: story progress across pipeline phases (auto-updated by agents)
- `docs/testing_guide.md` — Testing guide template (fill with project-specific commands)
- `docs/bmad/sources.md` — All web research sources (auto-populated, starts empty)
- `CLAUDE.local.md` — Personal preferences and overrides (gitignored)
- `TEMPLATE_RESEARCH.md` — Research papers used to design this template (root)
- `docs/guides/` — Detailed reference guides (conventions, pipeline, git)

## Reminder: Top 3 Rules
1. **Always respond in French** — code in English, conversation in French
2. **Architecture rules are sacred** — respect boundaries defined in project context
3. **Follow the pipeline** — plan before coding, test before committing, summarize before finishing
