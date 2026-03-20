# Documentation - BMAD Workflow

## Documentation Phases (Strict Order)

```
1. bmad/product_brief.md  -->  2. bmad/prd.md  -->  3. bmad/architecture.md  -->  4. bmad/stories/
```

**NEVER skip phases.** Do not jump from brief to stories without completing the architecture.

## Rules for Claude

1. **Start with the brief**: If no `bmad/product_brief.md` exists, create one before anything else.
2. **PRD references the brief**: Every requirement in `bmad/prd.md` must trace back to a goal in the brief.
3. **Architecture references the PRD**: Every component in `bmad/architecture.md` must exist to fulfill a PRD requirement.
4. **Stories reference the architecture**: Each story implements a specific part of the architecture and references the PRD requirement it fulfills.
5. **No orphan stories**: Every story must reference at least one PRD requirement.

## Story Naming Convention

### Flat Stories (< 3 related stories)
```
bmad/stories/story_001_<short_description>.md
bmad/stories/story_002_<short_description>.md
```
- Use zero-padded **3-digit** global numbering
- Description in snake_case
- See `bmad/stories/_example_story.md` for the template

### Epic Stories (3+ related stories)
```
bmad/stories/epic_01_<name>/
  _epic.md                         ← epic metadata, story list, acceptance criteria
  story_01_<description>.md        ← 2-digit local numbering
  story_02_<description>.md
```
- Epic directories use **2-digit** numbering
- Stories within an epic use **2-digit** local numbering
- See `bmad/stories/_example_epic/` for the template (delete it when you create real epics)

## When Updating Docs
- If a requirement changes, update the PRD first, then propagate to architecture and stories
- Mark deprecated stories with `[DEPRECATED]` prefix in the title, don't delete them
- Keep the decision log in `bmad/architecture.md` up to date

## Document Sharding

Large documents (300+ lines or 8+ H2 sections) should be sharded into a directory with an index.

**Detection**: if `bmad/prd` is a directory → read `bmad/prd/index.md`; else → read `bmad/prd.md`

See `guides/sharding.md` for full reference (thresholds, format, procedure).
