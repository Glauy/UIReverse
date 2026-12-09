# 02 — Workspace Contract

Read this only in **Workspace mode**. Quick mode does not create or require a workspace.

## The atomic unit: one run = one complete execution

- A **site** is a reference website/scope. It is only a stable grouping key.
- A **run** is one complete execution: fresh capture, fresh analysis, fresh report, and one diverged product.
- Different models, agents, prompts, or reruns are **separate runs**. Do not reuse another run's report, signature moments, product definition, or build.
- One site can have many runs. Runs are compared, not merged.
- The template library is keyed by run; the pattern library is cross-run.

## Location and initialization

`<skill-dir>` is the directory containing `SKILL.md`.

- Default workspace: `.ui-reverse/` at the project root.
- Resolution order:
  1. A path explicitly provided by the user.
  2. The nearest existing `.ui-reverse/` found while walking up from the current directory.
  3. If none exists, initialize `.ui-reverse/` at the project root (or ask when the root is ambiguous).
- Initialize: `python <skill-dir>/scripts/workspace.py init --root <project-root>`.
- The skill directory is read-only during a run. All persistent writes go to the workspace.
- If the user later wants the page landed into a real project, create a `handoff.md` in the run and stop; do not modify project source by default.

## Create a site and a run

```bash
# One reference site (grouping only)
python <skill-dir>/scripts/workspace.py new-site --root <project-root> --slug <site-slug> --url <url> --title "<site title>"

# One complete execution under that site
python <skill-dir>/scripts/workspace.py new-run --root <project-root> --site <site-slug> --model "<model>" --agent "<agent>" --variant "A" --prompt-version "v1" --product-name "<name or TBD>" --run-id "<product-slug>"
```

A run ID / directory should be a human-findable kebab-case product slug, e.g. `fieldnote-coffee`. Prefer the product name; append `-2`, a date, or a variant only when needed to disambiguate. The timestamp, model, agent, variant, prompt version, and original timestamp-model ID are recorded in `run.md`, `index.json`, and `runs/README.md`, not used as the default directory name. IDs are stable kebab-case; never use `test1`, `new`, or `final-final`.

## Directory contract

> `<run-id>` below is the product slug by default (e.g. `fieldnote-coffee`). Timestamp, model, agent, variant, prompt version, and original ID live in `run.md` and `index.json`.

```text
.ui-reverse/
├── README.md
├── config.json
├── index.json
├── index.html                         # workspace dashboard (open this first)
├── dashboard/
│   ├── dashboard.css
│   └── dashboard.js
├── sites/
│   └── <site-slug>/                  # reference website (grouping only)
│       ├── site.md                   # URL, title, scope
│       └── runs/
│           ├── README.md             # run comparison table
│           └── <product-slug>/      # one complete execution (product name first)
│               ├── run.md            # product name, model, agent, variant, prompt, created_at, status
│               ├── source/
│               │   ├── original/
│               │   ├── derived/
│               │   └── manifest.json
│               ├── captures/
│               │   └── <YYYYMMDD-HHMMSS>/
│               │       ├── capture.json
│               │       ├── dom.md
│               │       ├── styles.json
│               │       ├── screenshots/
│               │       └── notes.md
│               ├── work/             # this run's analysis notes: 00-07
│               ├── analysis/
│               │   ├── report.md     # this run's Chinese report
│               │   └── checklist.md
│               └── product/          # this run's diverged product
│                   ├── product.md
│                   ├── design/
│                   │   ├── tokens.json
│                   │   ├── tokens.css
│                   │   └── translation-map.md
│                   ├── build/
│                   │   ├── index.html
│                   │   ├── styles/
│                   │   ├── main.js
│                   │   └── assets/
│                   └── evidence/
│                       ├── screenshots/
│                       ├── console.txt
│                       ├── network.txt
│                       └── verification.md
├── library/
│   ├── index.json
│   ├── templates/
│   │   └── <product-slug>.md         # one template card per run
│   └── patterns/
│       └── <pattern-slug>/
│           ├── card.md
│           └── demo/
└── archive/
    └── <site-slug>-<run-id>-<YYYYMMDD-HHMMSS>/
```

## What lives where

- `index.html` + `dashboard/`: generated workspace overview. It lists sites, runs/products, statuses, report/build/evidence/template links, and the library. Rebuild with `workspace.py dashboard`; do not edit by hand.
- Markdown readers: the dashboard generator writes `.html` next to linked `.md` files (report, checklist, product, evidence, template card, pattern card, README). The dashboard links the HTML readers; `.md` remains the source of truth for agents and raw links.
- Pattern demos: a pattern card may ship `demo/index.html` + `demo.css` / `demo.js`. The dashboard's **Live components** section embeds each demo in a fixed stage, and the pattern reader embeds the same stage after the title. Prefer real interactive components over long code snippets; keep code in `demo/` and the card to short implementation notes + file pointers.
- `sites/<site-slug>/site.md`: stable reference-site metadata. It does not hold an analysis.
- `sites/<site-slug>/runs/<product-slug>/`: one complete execution. Everything for that execution lives here.
- `run.md`: model, agent, variant, prompt version, product name, capture ID, status, run-level decisions.
- `source/original/`: raw screenshots, HTML, CSS, videos, uploads. **Immutable.**
- `source/derived/`: normalized, cropped, resized, or annotated derivatives. Record transformations in `manifest.json`.
- `captures/<timestamp>/`: one browser capture session. Never overwrite; re-capture into a new timestamp.
- `work/`: this run's analysis and product intermediates. If it is not here (or in the report/product), it did not happen.
- `analysis/report.md`: this run's Chinese report, the single source of truth for this execution.
- `product/product.md`: this run's diverged product definition.
- `product/design/`: this run's tokens and mechanism translation map.
- `product/build/`: this run's standalone deliverable.
- `product/evidence/`: this run's screenshots, console/network logs, and verification notes.
- `library/templates/<product-slug>.md`: one reusable template card per run.
- `library/patterns/<pattern-slug>/`: cross-run reusable UX/UI pattern cards and demos.
- `archive/`: old runs. Never silently delete or overwrite a run.

## Status and index

`index.json` is the single source of truth for site/run status. `library/index.json` is the single source of truth for the library catalog.

```text
initialized → captured → analyzed → designed → built → verified → archived
```

- Update a run with `python <skill-dir>/scripts/workspace.py set-run-status`.
- Rebuild the library catalog with `python <skill-dir>/scripts/workspace.py sync-library` after adding template or pattern cards.
- `captured` requires at least one `captures/<timestamp>/`.
- `analyzed` requires `analysis/report.md`.
- `designed` requires `product/product.md`, `product/design/tokens.json`, and `product/design/translation-map.md`.
- `built` requires `product/build/index.html`.
- `verified` requires `analysis/checklist.md`, `product/evidence/verification.md`, and `library/templates/<product-slug>.md`.
- Backward transitions require `--force` and a recorded reason in the run's `work/decisions.md`.

## Session protocol

At the start of every workspace execution:

1. Resolve the workspace.
2. Run `python <skill-dir>/scripts/workspace.py status`; if multiple sites or runs exist, ask which one to continue.
3. Read `site.md`, the chosen run's `run.md`, its `work/` notes, `analysis/report.md`, and `product/product.md` (if they exist).
4. Summarize in 3–5 lines: which site/run, where it is, what is stale, what is next.
5. Continue from disk, not from memory. Never reuse another run's analysis or product.

## Re-analysis and versions

- Every new execution creates a new run. Never overwrite or edit a completed run's report/product to represent a different model or attempt.
- A new capture inside a run gets a new `captures/<timestamp>/`; never overwrite old evidence.
- If the reference changes, create a new run; do not mutate an old run's evidence.
- Before a major rebuild, copy the run directory (or at least `product/build/`) to `archive/<site-slug>-<run-id>-<timestamp>/`; do not silently replace the only version.
- If a run is closed, archive it with `python <skill-dir>/scripts/workspace.py archive --run <run-id>`.

## Commands

```bash
python <skill-dir>/scripts/workspace.py init --root <project-root>
python <skill-dir>/scripts/workspace.py new-site --root <project-root> --slug <site-slug> --url <url> --title "<site title>"
python <skill-dir>/scripts/workspace.py new-run --root <project-root> --site <site-slug> --model "<model>" --agent "<agent>" --variant "A" --prompt-version "v1" --product-name "<name or TBD>" --run-id "<product-slug>"
python <skill-dir>/scripts/workspace.py status --root <project-root>
python <skill-dir>/scripts/workspace.py set-run-status --root <project-root> --run <run-id> --status analyzed
python <skill-dir>/scripts/workspace.py sync-library --root <project-root>
python <skill-dir>/scripts/workspace.py dashboard --root <project-root>
python <skill-dir>/scripts/workspace.py validate --root <project-root>
python <skill-dir>/scripts/workspace.py archive --root <project-root> --run <run-id>
```
