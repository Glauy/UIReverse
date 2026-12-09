# 01 — Modes & Output Contracts

## Two modes

| Mode | Use when | Workspace | Output |
|------|----------|-----------|--------|
| **Quick** | One URL, one-off, chat-only, current-directory output, no library needed | None | Report + product + code inline or in current directory |
| **Workspace** | Multiple sites/runs, model comparison, resume, template/inspiration library | `.ui-reverse/` | Site/run tree + report + product + library cards + evidence |

**Default:** for a single URL in chat, use **Quick mode** unless the user asks for workspace behavior or a `.ui-reverse/` workspace already exists and they want to continue it.

---

## Quick mode (single run, no workspace)

- One reference → one **fresh** analysis → one product.
- Read only: `03-dissection.md`, `04-recreation.md`, `05-implementation.md`.
- Do **not** create `.ui-reverse/`, `index.json`, statuses, or library cards.
- Deliver in chat:
  - full Chinese analysis report
  - product definition
  - `index.html`, `styles.css`, `main.js` (and optional `tokens.css`) as separate fenced code blocks with filenames
- If file tools are available and the user wants files:
  - default: write `analysis-report.md`, `index.html`, `styles.css`, `main.js` (optional `tokens.css`) to the current directory
  - if the current directory is not writable or the user asks, use a subfolder
  - never claim a file was written unless it was
- If the user only wants the result, do not ask workspace questions.
- If the user asks to keep the result for later, offer to promote it to Workspace mode.

### Quick mode is still a complete run

Even without persistence, the execution is one full run: product context → 8-dimension dissection → experience inventory → signature moments → product definition → tokens → build → validation. The only difference is where the output lives.

---

## Workspace mode (persistent, multi-run)

- Use `.ui-reverse/`; one site can have many independent runs.
- Read `02-workspace.md`, `03-dissection.md`, `04-recreation.md`, `05-implementation.md`, `06-library.md`.
- Every run **re-analyzes** the site. Do not reuse another run's report, signature moments, product definition, or build.
- Use `scripts/workspace.py` to create/update the site, run, status, library index, and validation.
- Outputs live under `sites/<site>/runs/<run-id>/`.

---

## Mode selection rules

1. Explicit user request wins.
2. If `.ui-reverse/` exists and the user says "continue / resume / next run" → Workspace mode.
3. If the user says "just give me the result / in chat / one-off / current directory" → Quick mode.
4. If the user asks for multiple models, multiple runs, comparison, template library, inspiration library, or saving for later → Workspace mode.
5. If ambiguous, default to Quick mode for a single URL; ask one short question only if the output location matters.

**Never silently switch modes.** If you create a workspace in Quick mode or deliver only inline in Workspace mode, that is a contract violation.

---

## Output checklist by mode

| Item | Quick chat | Quick files | Workspace |
|------|------------|-------------|-----------|
| Chinese analysis report | Inline | `analysis-report.md` | `runs/<run-id>/analysis/report.md` |
| Product definition | Inline | In report | `runs/<run-id>/product/product.md` |
| Tokens | Inline / `tokens.css` | `tokens.css` | `runs/<run-id>/product/design/` |
| HTML / CSS / JS | Code blocks | Current directory | `runs/<run-id>/product/build/` |
| Library card | Only if asked | Only if asked | `library/templates/<run-id>.md` |
| Evidence | Not required | Not required | `runs/<run-id>/product/evidence/` |
| Workspace index/status | None | None | `index.json` + script |

---

## Promoting a Quick run to Workspace

If the user later wants to keep a Quick-mode result:

1. Create the site and run in `.ui-reverse/`.
2. Copy the report, product definition, tokens, build, and evidence into the run.
3. Add a library card only if the user wants it in the library.
4. Do not rewrite history or pretend the run was always in the workspace.
