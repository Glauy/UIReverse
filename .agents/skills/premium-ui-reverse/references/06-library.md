# 06 — Template / Inspiration Library

Read this only when the user wants a reusable template/inspiration library, or in Workspace mode after a run is verified. Quick mode can skip it.

## Two library layers

| Layer | Key | What it stores |
|-------|-----|----------------|
| Template library | run ID | One complete product template card per run |
| Pattern library | pattern ID | Cross-run reusable UX/UI patterns with demos |

Each run gets its own template card because different models/runs can produce different analyses and product forms. Patterns are shared because the same interaction can be reused across products.

## Template card

Path: `library/templates/<run-id>.md`

Use `templates/library-card.md`. It must record:

- Library ID (run ID), title
- Source site, source URL
- Model / agent, run ID, variant, prompt version
- Analysis date, design genre, tags
- Run path, product path, status
- Code path, evidence path
- Site type, audience, business goal, core loop
- Visual direction, section skeleton, content roles
- Signature moments with trigger, feedback, timing/easing, fidelity
- Reusable patterns/components
- Token snapshot
- Content model and conversion path
- Preserve / Adapt / Replace decisions
- Use cases, known gaps

## Pattern card

Path: `library/patterns/<pattern-slug>/card.md`

Use `templates/pattern-card.md`. It must record:

- Pattern ID, name
- Source site, source run, source product
- Related signature moment
- Tags, demo path
- Problem/intent, why it works, where to use / not use
- Trigger, feedback, timing/easing, states, constraints, input methods
- HTML/CSS/JS and dependencies
- Mobile/touch, reduced-motion, performance, accessibility
- Suitable verticals, variations, related patterns

Optional demo: `library/patterns/<pattern-slug>/demo/` — strongly preferred. Ship a real `demo/index.html` + local CSS/JS; the workspace dashboard and the card reader embed it in a fixed live stage. Keep long code out of the card; leave short implementation notes and file pointers instead.

## Workspace indexing

After writing cards:

```bash
python <skill-dir>/scripts/workspace.py sync-library --root <project-root>
python <skill-dir>/scripts/workspace.py validate --root <project-root>
```

`sync-library` scans `library/templates/*.md` and `library/patterns/*/card.md`, rebuilds `library/index.json`, and preserves existing tags.

A card that is not indexed is not in the library. If validation warns about an unindexed card, run `sync-library`.

## Comparing runs

The run comparison table lives at `sites/<site-slug>/runs/README.md`:

| Run | Model / Agent | Variant | Prompt | Product | Status | Template |
|-----|---------------|---------|--------|---------|--------|----------|

Use it to compare different models, prompts, and reruns without merging their analyses or products.

## Quick mode

In Quick mode, do not create library files unless the user explicitly asks to save the result. If asked, use the same card schema and place it wherever the user wants.
