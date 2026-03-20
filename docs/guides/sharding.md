# Document Sharding Guide

## When to Shard

A document should be sharded when it exceeds **either** threshold:
- **300 lines**
- **8 major sections** (H2 headings)

## Shardable Documents

Only these BMAD documents support sharding:
- `prd.md`
- `architecture.md`
- `product_brief.md`

All other documents (stories, todo, project_context) remain as single files.

## Shard Format

When a document is sharded, it becomes a **directory** with an index file and section files.

### Before (single file)
```
docs/bmad/prd.md
```

### After (sharded)
```
docs/bmad/prd/
  index.md          ← overview + table of contents with links to sections
  section_01_name.md
  section_02_name.md
  ...
```

### Index File Structure

```markdown
# Document Title

## Overview
Brief summary of the document scope.

## Sections
- [Section 1: Name](section_01_name.md)
- [Section 2: Name](section_02_name.md)
- ...
```

### Section File Structure

Each section file is a standalone document containing one major section (H2) from the original document.

## Detection Logic (for Agents)

When an agent needs to read a shardable document (e.g., `prd`):

```
if docs/bmad/prd is a directory → read docs/bmad/prd/index.md
else → read docs/bmad/prd.md
```

When an agent needs a specific section, read only the relevant section file instead of the entire document.

## How to Shard

1. Count lines and H2 sections in the document
2. If either threshold is exceeded:
   a. Create the directory (e.g., `docs/bmad/prd/`)
   b. Create `index.md` with overview and table of contents
   c. Split each H2 section into its own file: `section_NN_name.md`
   d. Delete the original flat file
3. Update any references in other documents if needed

## Backward Compatibility

- Templates remain as single files — sharding only happens when content grows
- A flat `prd.md` works exactly as before — sharding is opt-in when thresholds are crossed
- Agents must always check for both formats (file vs directory)
