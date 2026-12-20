# 01 — Modes & Output Contracts

## Two modes

| Mode | Use when | Workspace | Output |
|------|----------|-----------|--------|
| **Quick** | One URL, one-off, chat-only, current-directory or standalone site folder output | None | Report + product + code inline or in target directory |
| **Workspace** | Multiple sites/runs, model comparison, resume, reusable template & Design Point (`设计点`) library | `.ui-reverse/` | Site/run tree + report + product + template cards + Design Point cards (`demo/index.html`) + evidence |

**Default:** for a single URL in chat, use **Quick mode** unless the user asks for workspace behavior, asks to extract reusable Design Point demos into the library, or a `.ui-reverse/` workspace already exists and they want to continue it.

---

## Quick mode (single run, no workspace)

- One reference → one **fresh** analysis → one product carrier.
- Read: `03-dissection.md`, `03a-design-point-audit-lens.md`, `04-recreation.md`, `05-implementation.md`.
- Do **not** create `.ui-reverse/`, `index.json`, statuses, or workspace library cards unless asked.
- Deliver in chat:
  - full Chinese analysis report (including IA/Layout rationale, `Adopt/Adapt/Reject` matrix, and 10-Dim review)
  - product definition
  - `index.html`, `styles.css`, `main.js` (and optional `tokens.css`) as separate fenced code blocks with filenames
- If file tools are available and the user wants files:
  - default: write `analysis-report.md`, `index.html`, `styles.css`, `main.js` (optional `tokens.css`) to the current directory or specified subfolder (`sites/<slug>/`)
  - if the host repository maintains a standalone Design Point catalog outside `.ui-reverse/` (e.g., `design-points/<point-slug>/index.html` + `src/data/design-points.json`), emit **3–6+ high-reuse regional Design Point demos** (spanning top, mid, and lower sections) and catalog metadata per the project schema (`06-library.md` Live Region Demo rules apply) without creating `.ui-reverse/`
  - never claim a file was written unless it was
- If the user only wants the result, do not ask workspace questions.
- If the user asks to keep the result and its Design Points for future reuse, offer to promote it to Workspace mode.

### Quick mode is still a complete run

Even without `.ui-reverse/` persistence, execution chains all composable stages cleanly: **Stage 0** zero-nudge intake → **Stage 1** full-scroll desktop + mobile reverse engineering & flaw filter → **Stage 2** product-first & Chinese-native IA → **Stage 3** selective `Adopt / Adapt / Reject` translation → **Stage 4** relational tokens & split build → **Stage 5** live browser inspection & 10-dimension design review.

---

## Workspace mode (persistent, multi-run)

- Use `.ui-reverse/`; one site can have many independent runs.
- Read `02-workspace.md`, `03-dissection.md`, `03a-design-point-audit-lens.md`, `04-recreation.md`, `05-implementation.md`, `06-library.md`.
- Every run **re-analyzes** the site. Do not reuse another run's report, signature design points, product definition, or build.
- Use `scripts/workspace.py` to create/update the site, run, status, library index, and validation.
- Outputs live under `sites/<site>/runs/<run-id>/`, and reusable regions go to `library/design-points/<point-slug>/` with live `demo/index.html`.

---

## Mode selection rules

1. Explicit user request wins.
2. If `.ui-reverse/` exists and the user says "continue / resume / next run" → Workspace mode.
3. If the user says "just give me the result / in chat / one-off / current directory / standalone mode" → Quick mode.
4. If the user asks for multiple models, multiple runs, comparison, template library, reusable Design Point library (`设计点库`), or saving for later → Workspace mode.
5. If ambiguous, default to Quick mode for a single URL; ask one short question only if the output location matters.

**Never silently switch modes.** If you create a workspace in Quick mode or deliver only inline in Workspace mode, that is a contract violation.

---

## Output checklist by mode

| Item | Quick chat | Quick files | Workspace |
|------|------------|-------------|-----------|
| Chinese analysis report | Inline | `analysis-report.md` | `runs/<run-id>/analysis/report.md` |
| Product definition | Inline | In report | `runs/<run-id>/product/product.md` |
| Tokens | Inline / `tokens.css` | `tokens.css` | `runs/<run-id>/product/design/` |
| HTML / CSS / JS | Code blocks | Current/target directory | `runs/<run-id>/product/build/` |
| Template card | Only if asked | Only if asked | `library/templates/<run-id>.md` |
| **Design Point cards (`设计点`) + Live Demo** | Only if asked | Optional / per project spec | `library/design-points/<slug>/card.md` + `demo/index.html` |
| Evidence | Not required | Not required | `runs/<run-id>/product/evidence/` |
| Workspace index/status | None | None | `index.json` + script |

---

## Promoting a Quick run to Workspace

If the user later wants to keep a Quick-mode result:

1. Create the site and run in `.ui-reverse/`.
2. Copy the report, product definition, tokens, build, and evidence into the run.
3. Extract the verified regional Design Points into `library/design-points/<point-slug>/` (`card.md` + `demo/index.html`) and add the template card if desired.
4. Do not rewrite history or pretend the run was always in the workspace.
