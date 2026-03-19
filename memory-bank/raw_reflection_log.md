---
Date: 2026-03-19
TaskRef: 'Implement Figma todo app user story 1 UI shell'

Learnings:
  - Translating Figma-generated utility-class snippets into project-native CSS is faster when first mapping core tokens (surface color, placeholder opacity, border opacity) and then implementing responsive layout semantics.
  - A stable 25%/75% viewport split can be achieved with `25svh` hero + `75svh` main area while preserving responsiveness through min-heights.
  - Embedding an SVG empty-state graphic as a data URI is a practical fallback when no dedicated asset file is available yet.

Difficulties:
  - The starter Vite template contained many unrelated sections/styles, so replacing rather than incrementally editing reduced risk of leaving orphaned selectors and conflicting layout behavior.

Successes:
  - Implemented all requested story elements (hero/background split, TODO header with sun icon, input with placeholder, and empty-state image/text) and verified production build success.

Improvements_Identified_For_Consolidation:
  - For future Figma-first stories, follow a repeatable sequence: strip starter layout -> implement structural regions -> apply token-aligned typography/colors -> add placeholder/empty states -> run build validation.
---

Date: 2026-03-19
TaskRef: 'Initialize memory bank'

Learnings:

- The repository already contained a `projectbrief.md`; preserving that filename maintained compatibility with current workspace references.
- Initial product direction can be reliably inferred from existing files (`README.md`, `package.json`, `src/App.jsx`) to seed memory-bank baseline docs.

Difficulties:

- There was a naming convention mismatch risk between `projectBrief.md` (rule convention) and existing `projectbrief.md` (actual file). Resolved by standardizing on the existing filename.

Successes:

- Core memory bank set up completely with all required baseline files and actionable next milestones for implementation.

Improvements_Identified_For_Consolidation:

- When initializing memory-bank in existing repos, first align to existing file casing/naming before creating new files to avoid duplicate canonical docs.

---

Date: 2026-03-19
TaskRef: 'Create Git workflow clinerule for branching + commit/push discipline'

Learnings:

- A standalone workflow-focused rule is clearer and more reusable than embedding Git constraints inside unrelated rules.
- Including both required checklist criteria and command templates improves practical compliance for branch/commit/push discipline.

Difficulties:

- Needed to confirm active rules directory structure before adding the new file to avoid placing it in the project repo instead of the global rules path.

Successes:

- Added a complete `git-workflow-discipline.md` rule with frontmatter, mandatory steps, verification checklist, non-compliance conditions, and exception handling.

Improvements_Identified_For_Consolidation:

- For future workflow rules, always include: objective, explicit MUST/NEVER guidance, verification checklist, and copy-ready command references.

---
