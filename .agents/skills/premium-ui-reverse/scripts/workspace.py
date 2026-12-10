#!/usr/bin/env python3
"""Workspace helper for the premium-ui-reverse skill.

Default workspace: <project-root>/.ui-reverse/

Model:
  site = one reference website (stable grouping)
  run  = one complete execution: fresh analysis + one diverged product
  library = cross-run reusable templates and Design Points (设计点)

Every run re-analyzes the reference. Different models, agents, prompts, or
reruns are separate runs and do not share analysis reports or product builds.

Commands:
  init             Create the workspace skeleton.
  new-site         Create a reference site grouping (alias: new-case).
  new-run          Create one complete execution under a site.
  status           List sites and runs.
  set-run-status   Update a run status.
  sync-library     Rebuild library/index.json from template and Design Point cards.
  dashboard        Rebuild the workspace index.html overview from index data.
  validate         Check workspace structure and required artifacts.
  archive          Move a run into archive/ and mark it archived.
"""

from __future__ import annotations

import argparse
import html
import json
import os
import re
import shutil
import sys
from datetime import datetime
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
TEMPLATE_DIR = SKILL_DIR / "templates"
WORKSPACE = ".ui-reverse"
RUN_STATUSES = [
    "initialized",
    "captured",
    "analyzed",
    "designed",
    "built",
    "verified",
    "archived",
]
RUN_RANK = {status: index for index, status in enumerate(RUN_STATUSES)}
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")

README = """# premium-ui-reverse workspace

This directory is the only persistent write area for website analysis.
Keep the skill directory itself read-only during a run.

## Model

- A **site** is one reference website. It is only a stable grouping.
- A **run** is one complete execution: fresh analysis + one diverged product.
- Every run re-analyzes the site. Different models, agents, prompts, or reruns
  are separate runs; do not reuse another run's report or signature moments.
- The **library** holds one template card per run and cross-run Design Point cards (`设计点`).

## Structure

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
│   └── <site-slug>/
│       ├── site.md
│       └── runs/
│           ├── README.md              # run comparison table
│           └── <product-slug>/        # one complete execution (product name first)
│               ├── run.md             # product name/model/agent/prompt/created/status
│               ├── source/            # immutable input evidence for this run
│               │   ├── original/
│               │   ├── derived/
│               │   └── manifest.json
│               ├── captures/          # this run's browser evidence
│               │   └── <YYYYMMDD-HHMMSS>/
│               ├── work/              # this run's analysis notes: 00-07
│               ├── analysis/          # this run's Chinese report + checklist
│               └── product/           # this run's diverged product
│                   ├── product.md
│                   ├── design/        # tokens + translation map
│                   ├── build/         # standalone HTML/CSS/JS
│                   └── evidence/      # screenshots + verification
├── library/
│   ├── index.json
│   ├── templates/                     # one card per run
│   └── design-points/                 # cross-run UX/UI Design Points (设计点) + live demos
└── archive/                           # old runs, never silent deletes
```

## Rules

- Each run is self-contained: source, captures, work, analysis, product, and
  evidence all live under `sites/<site>/runs/<run-id>/`.
- Raw source files in `source/original/` are immutable. Put transformations in
  `source/derived/` and record them in `source/manifest.json`.
- Every browser capture gets a new `captures/<YYYYMMDD-HHMMSS>/` directory.
  Never overwrite an earlier capture.
- `index.json` is the single source of truth for site/run status;
  `library/index.json` is the single source of truth for the library catalog.
- Run status: initialized → captured → analyzed → designed → built → verified
  → archived.
- Use kebab-case IDs. Site IDs: `<domain>-<page-or-scope>` (e.g.
  `victorialavine-home`). Run IDs/directories: product name first, e.g.
  `fieldnote-coffee`; append `-2`, a date, or a variant only when needed.
  Timestamp, model, agent, variant, prompt, and original ID live in `run.md`
  and `index.json`.
- If a decision only exists in chat, write it to the run's `work/decisions.md`
  or `run.md`; otherwise it did not happen.

## Dashboard

Open `index.html` for a workspace overview: every site, run, product, report,
preview, evidence link, template card, and Design Point card (`设计点`). Markdown artifacts get
generated `.html` reader pages; Design Point demos (`demo/index.html`) are embedded
in fixed live stages. The dashboard links readers and real demos; `.md` remains
the source of truth. Rebuild it with:

```bash
python scripts/workspace.py dashboard --root .
```

It is generated from `index.json` + `library/index.json`; do not edit it by hand.
"""


def now_iso() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def root_path(value: str) -> Path:
    return Path(value).expanduser().resolve()


def workspace(root: Path) -> Path:
    return root / WORKSPACE


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def require_workspace(root: Path) -> Path:
    ws = workspace(root)
    if not ws.is_dir():
        fail(
            f"Workspace not found: {ws}\n"
            f'Run: python scripts/workspace.py init --root "{root}"'
        )
    return ws


def read_json(path: Path, default=None):
    if not path.exists():
        return default
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        fail(f"Invalid JSON: {path}: {exc}")


def write_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def load_index(ws: Path) -> dict:
    path = ws / "index.json"
    data = read_json(path)
    if not isinstance(data, dict):
        fail(f"Missing or invalid index: {path}")
    data.setdefault("version", 3)
    data.setdefault("workspace", WORKSPACE)
    data.setdefault("sites", [])
    data.setdefault("runs", [])
    return data


def save_index(ws: Path, index: dict) -> None:
    index["updated_at"] = now_iso()
    write_json(ws / "index.json", index)


def slug_from_title(title: str) -> str:
    value = title.strip().lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-") or "item"


def validate_slug(value: str, label: str) -> None:
    if not SLUG_RE.match(value):
        fail(
            f"{label} must be kebab-case: lowercase letters, digits, and single "
            f"hyphens (e.g. victorialavine-home)."
        )


def _dash_escape(value) -> str:
    return html.escape("" if value is None else str(value), quote=True)


def _dash_first_existing(paths: list[Path]) -> Path | None:
    for path in paths:
        if path is not None and path.exists():
            return path
    return None


def _dash_artifact(
    ws: Path,
    label: str,
    preferred: Path | None = None,
    fallback: Path | None = None,
) -> str:
    if preferred is not None and preferred.exists():
        rel = preferred.relative_to(ws).as_posix()
        return (
            f'<a class="link-pill" href="{_dash_escape(rel)}" '
            f'target="_blank" rel="noreferrer noopener">{_dash_escape(label)}</a>'
        )
    if fallback is not None and fallback.exists():
        rel = fallback.relative_to(ws).as_posix()
        return (
            f'<a class="link-pill is-raw" href="{_dash_escape(rel)}" '
            f'target="_blank" rel="noreferrer noopener" title="raw Markdown">{_dash_escape(label)}</a>'
        )
    return f'<span class="link-pill is-missing" title="missing">{_dash_escape(label)}</span>'


def _dash_meta(label: str, value) -> str:
    return f"<div><dt>{_dash_escape(label)}</dt><dd>{_dash_escape(value)}</dd></div>"


def _demo_path_for_pattern(ws: Path, item: dict) -> Path | None:
    rel = item.get("path") if isinstance(item, dict) else None
    if not rel or not rel.endswith(".md"):
        return None
    demo = (ws / rel).parent / "demo" / "index.html"
    return demo if demo.exists() else None


def _library_display_title(item: dict) -> str:
    label = item.get("title") or item.get("id") or item.get("path") or "Untitled"
    for prefix in (
        "Template / Inspiration Library Card — ",
        "Template / Inspiration Library Card - ",
        "Template Card — ",
        "Template Card - ",
        "Design Point Card — ",
        "Design Point Card - ",
        "Pattern Card — ",
        "Pattern Card - ",
    ):
        if label.startswith(prefix):
            return label[len(prefix) :]
    return label


def _dash_library_card(ws: Path, kind: str, item: dict) -> str:
    rel = item.get("path") or ""
    label = _library_display_title(item)
    html_rel = rel[:-3] + ".html" if rel.endswith(".md") else rel
    raw_path = ws / rel if rel else None
    html_path = ws / html_rel if html_rel else None
    is_template = "TEMPLATE" in kind
    desc = (
        "一次 run 的完整复盘：参考站、产品、IA构图、设计点、token、代码与证据路径。"
        if is_template
        else "可跨项目复用的区域级设计点：空间构图、容器规则、触发反馈与真实区域 Demo。"
    )

    if html_path is not None and html_path.exists():
        html_rel_url = html_path.relative_to(ws).as_posix()
        demo = _demo_path_for_pattern(ws, item) if not is_template else None
        demo_link = ""
        if demo is not None:
            demo_url = demo.relative_to(ws).as_posix()
            demo_link = (
                f' · <a href="{_dash_escape(demo_url)}" target="_blank" '
                f'rel="noreferrer noopener">区域效果 Demo</a>'
            )
        return (
            f'<article class="library-card">'
            f'<p class="eyebrow">{_dash_escape(kind)}</p>'
            f'<a class="library-title" href="{_dash_escape(html_rel_url)}">{_dash_escape(label)}</a>'
            f'<p class="library-desc">{_dash_escape(desc)}</p>'
            f'<p class="library-path"><a href="{_dash_escape(html_rel_url)}">HTML 阅读版</a>'
            f'{demo_link} · <code>{_dash_escape(rel)}</code></p></article>'
        )
    if raw_path is not None and raw_path.exists():
        return (
            f'<article class="library-card">'
            f'<p class="eyebrow">{_dash_escape(kind)}</p>'
            f'<span class="library-title">{_dash_escape(label)}</span>'
            f'<p class="library-desc">{_dash_escape(desc)}</p>'
            f'<p class="library-path"><span class="is-raw">HTML 尚未生成，运行 workspace.py dashboard 重试</span> · '
            f'<code>{_dash_escape(rel)}</code></p></article>'
        )
    return (
        f'<article class="library-card is-missing">'
        f'<p class="eyebrow">{_dash_escape(kind)}</p>'
        f'<span class="library-title">{_dash_escape(label)}</span>'
        f'<p class="library-desc">{_dash_escape(desc)}</p>'
        f'<p class="library-path">missing</p></article>'
    )


# ---------------------------------------------------------------------------
# Markdown reader
# ---------------------------------------------------------------------------


def _parse_table_row(row: str) -> list[str]:
    row = row.strip()
    if row.startswith("|"):
        row = row[1:]
    if row.endswith("|"):
        row = row[:-1]
    return [cell.strip() for cell in row.split("|")]


def _inline_md(text: str) -> str:
    code_tokens: list[str] = []

    def stash_code(match: re.Match) -> str:
        code_tokens.append(match.group(1))
        return f"\x00C{len(code_tokens) - 1}\x00"

    text = re.sub(r"`([^`]+)`", stash_code, text)
    text = html.escape(text)

    def link(match: re.Match) -> str:
        label = match.group(1)
        url = match.group(2)
        target = ' target="_blank" rel="noreferrer noopener"' if re.match(r"^https?://", url) else ""
        return f'<a href="{url}"{target}>{label}</a>'

    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"<em>\1</em>", text)
    text = re.sub(r"^\[x\]\s*", '<span class="md-check">☑</span> ', text, flags=re.IGNORECASE)
    text = re.sub(r"^\[ \]\s*", '<span class="md-check">☐</span> ', text)

    def restore_code(match: re.Match) -> str:
        value = code_tokens[int(match.group(1))]
        return "<code>" + html.escape(value, quote=False) + "</code>"

    return re.sub("\x00C(\\d+)\x00", restore_code, text)


def _render_list(items: list[tuple[int, bool, str]]) -> str:
    def render_block(start: int, indent: int) -> tuple[str, int]:
        tag = "ol" if items[start][1] else "ul"
        parts = [f"<{tag}>"]
        i = start
        while i < len(items):
            current_indent, _ordered, text = items[i]
            if current_indent < indent or current_indent > indent:
                break
            parts.append(f"<li>{_inline_md(text)}")
            if i + 1 < len(items) and items[i + 1][0] > indent:
                nested, i = render_block(i + 1, items[i + 1][0])
                parts.append(nested)
                parts.append("</li>")
                continue
            parts.append("</li>")
            i += 1
        parts.append(f"</{tag}>")
        return "".join(parts), i

    if not items:
        return ""
    html_out, _ = render_block(0, items[0][0])
    return html_out


def render_markdown(text: str) -> str:
    lines = text.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    out: list[str] = []
    i = 0

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        if not stripped:
            i += 1
            continue

        if stripped.startswith("```"):
            lang = stripped[3:].strip()
            i += 1
            code_lines: list[str] = []
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            i += 1
            cls = f' class="language-{html.escape(lang)}"' if lang else ""
            out.append(
                f"<pre><code{cls}>"
                + html.escape("\n".join(code_lines), quote=False)
                + "</code></pre>"
            )
            continue

        heading = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if heading:
            level = len(heading.group(1))
            out.append(f"<h{level}>{_inline_md(heading.group(2).strip())}</h{level}>")
            i += 1
            continue

        if re.match(r"^(-{3,}|\*{3,}|_{3,})$", stripped):
            out.append("<hr>")
            i += 1
            continue

        if (
            stripped.startswith("|")
            and i + 1 < len(lines)
            and "|" in lines[i + 1]
            and "-" in lines[i + 1]
            and re.match(r"^\s*\|?[\s:|-]+\|[\s:|-]*$", lines[i + 1].strip())
        ):
            header = _parse_table_row(stripped)
            i += 2
            rows: list[list[str]] = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(_parse_table_row(lines[i].strip()))
                i += 1
            out.append('<div class="md-table-wrap"><table><thead><tr>')
            out.append("".join(f"<th>{_inline_md(cell)}</th>" for cell in header))
            out.append("</tr></thead><tbody>")
            for row in rows:
                out.append("<tr>" + "".join(f"<td>{_inline_md(cell)}</td>" for cell in row) + "</tr>")
            out.append("</tbody></table></div>")
            continue

        if stripped.startswith(">"):
            quote_lines: list[str] = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                quote_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            quote_html = "<br>".join(
                _inline_md(item) for item in quote_lines if item.strip()
            )
            out.append(f"<blockquote><p>{quote_html}</p></blockquote>")
            continue

        if re.match(r"^\s*([-*]|\d+\.)\s+", line):
            raw_items: list[str] = []
            while i < len(lines) and re.match(r"^\s*([-*]|\d+\.)\s+", lines[i]):
                raw_items.append(lines[i])
                i += 1
            if raw_items:
                base_indent = len(raw_items[0]) - len(raw_items[0].lstrip())
                items: list[tuple[int, bool, str]] = []
                for raw in raw_items:
                    match = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)$", raw)
                    if not match:
                        continue
                    indent = len(match.group(1)) - base_indent
                    ordered = match.group(2).endswith(".")
                    items.append((indent, ordered, match.group(3).strip()))
                out.append(_render_list(items))
            continue

        paragraph = [stripped]
        i += 1
        while i < len(lines):
            nxt = lines[i]
            if not nxt.strip():
                break
            ns = nxt.strip()
            if (
                ns.startswith("```")
                or re.match(r"^#{1,6}\s", ns)
                or ns.startswith(">")
                or ns.startswith("|")
                or re.match(r"^(-{3,}|\*{3,}|_{3,})$", ns)
                or re.match(r"^\s*([-*]|\d+\.)\s+", nxt)
            ):
                break
            paragraph.append(ns)
            i += 1
        out.append("<p>" + " ".join(_inline_md(item) for item in paragraph) + "</p>")

    return "\n".join(out)


def _first_heading(text: str) -> str:
    for line in text.splitlines():
        match = re.match(r"^#\s+(.*)$", line.strip())
        if match:
            return match.group(1).strip()
    return ""


def _run_dir_for(ws: Path, run: dict) -> Path | None:
    status = run.get("status")
    rel = (
        run.get("archived_path")
        if status == "archived" and run.get("archived_path")
        else run.get("path")
    )
    return (ws / rel) if rel else None


def _render_doc(ws: Path, md_path: Path, kind: str) -> Path | None:
    if not md_path.exists() or not md_path.is_file():
        return None
    source = md_path.read_text(encoding="utf-8")
    if not source.strip():
        return None

    html_path = md_path.with_suffix(".html")
    heading = _first_heading(source) or md_path.stem
    body = render_markdown(source)
    rel_css = Path(os.path.relpath(ws / "dashboard" / "dashboard.css", html_path.parent)).as_posix()
    rel_back = Path(os.path.relpath(ws / "index.html", html_path.parent)).as_posix()
    rel_raw = Path(os.path.relpath(md_path, html_path.parent)).as_posix()

    if "DESIGN POINT" in kind or kind.startswith("PATTERN"):
        demo_path = md_path.parent / "demo" / "index.html"
        if demo_path.exists():
            demo_rel = Path(os.path.relpath(demo_path, html_path.parent)).as_posix()
            stage = f"""<section class="pattern-stage" aria-label="设计点区域效果预览">
  <div class="pattern-stage__bar">
    <p class="dash-kicker">LIVE DESIGN POINT / 真实区域效果</p>
    <a href="{_dash_escape(demo_rel)}" target="_blank" rel="noreferrer noopener">独立窗口打开 ↗</a>
  </div>
  <div class="pattern-stage__viewport">
    <iframe src="{_dash_escape(demo_rel)}" title="{_dash_escape(heading)} live demo" loading="lazy"></iframe>
  </div>
  <p class="pattern-stage__note">固定舞台中的真实区域效果；下方是设计点拆解与复用要点，完整代码在 <code>demo/</code> 里。</p>
</section>"""
            if "</h1>" in body:
                body = body.replace("</h1>", "</h1>\n" + stage, 1)
            else:
                body = stage + body

    html_path.parent.mkdir(parents=True, exist_ok=True)
    html_path.write_text(
        f"""<!doctype html>
<html lang="zh-Hans">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{_dash_escape(heading)} — {_dash_escape(kind)}</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="{_dash_escape(rel_css)}">
</head>
<body>
<div class="reader-shell">
<header class="reader-header">
  <p class="dash-kicker">PREMIUM UI REVERSE / {_dash_escape(kind)}</p>
  <nav class="reader-nav" aria-label="阅读导航">
    <a href="{_dash_escape(rel_back)}">← 返回工作区首页</a>
  </nav>
  <p class="reader-source">源文件：<code>{_dash_escape(rel_raw)}</code></p>
</header>
<main class="reader-content">
{body}
</main>
</div>
</body>
</html>
""",
        encoding="utf-8",
    )
    return html_path


def _render_linked_docs(ws: Path, index: dict, library: dict) -> None:
    _render_doc(ws, ws / "README.md", "WORKSPACE README")

    for run in index.get("runs", []):
        run_dir = _run_dir_for(ws, run)
        if run_dir is None:
            continue
        for rel, kind in (
            ("analysis/report.md", "RUN REPORT / 分析报告"),
            ("analysis/checklist.md", "CHECKLIST / 验证清单"),
            ("product/product.md", "PRODUCT / 产品定义"),
            ("product/evidence/verification.md", "EVIDENCE / 验证证据"),
            ("run.md", "RUN META / 运行记录"),
        ):
            _render_doc(ws, run_dir / rel, kind)

    for item in library.get("templates", []):
        rel = item.get("path") if isinstance(item, dict) else None
        if rel and rel.endswith(".md"):
            _render_doc(ws, ws / rel, "TEMPLATE / 模板卡")
    design_points_items = _merged_design_points(library)
    for item in design_points_items:
        rel = item.get("path") if isinstance(item, dict) else None
        if rel and rel.endswith(".md"):
            _render_doc(ws, ws / rel, "DESIGN POINT / 设计点")


def _merged_design_points(library: dict) -> list[dict]:
    items = []
    seen = set()
    for key in ("design_points", "patterns"):
        raw = library.get(key, [])
        if not isinstance(raw, list):
            continue
        for item in raw:
            if not isinstance(item, dict):
                continue
            key_id = item.get("path") or item.get("id")
            if key_id and key_id in seen:
                continue
            if key_id:
                seen.add(key_id)
            items.append(item)
    return items


def write_dashboard(ws: Path) -> Path:
    """Regenerate <workspace>/index.html from index.json + library/index.json."""
    index = load_index(ws)
    library = read_json(ws / "library" / "index.json", default={})
    if not isinstance(library, dict):
        library = {}

    sites = index.get("sites", [])
    runs = index.get("runs", [])
    templates = library.get("templates", []) if isinstance(library.get("templates"), list) else []
    patterns = _merged_design_points(library)
    site_by_id = {str(site.get("id")): site for site in sites if site.get("id")}

    # Generate HTML readers next to every linked Markdown source.
    _render_linked_docs(ws, index, library)

    # Library cards
    template_cards = "".join(
        _dash_library_card(ws, "TEMPLATE / 模板卡", item) for item in templates
    ) or '<p class="dash-empty">No template cards yet / 暂无模板卡。</p>'
    pattern_cards = "".join(
        _dash_library_card(ws, "DESIGN POINT / 设计点", item) for item in patterns
    ) or '<p class="dash-empty">No design points yet / 暂无设计点。</p>'

    # Site cards
    site_cards = []
    for site in sites:
        site_id = str(site.get("id") or "")
        site_title = site.get("title") or site_id or "Untitled site"
        site_runs = [run for run in runs if run.get("site") == site_id]
        verified_count = sum(1 for run in site_runs if run.get("status") == "verified")
        latest_status = str(site_runs[-1].get("status")) if site_runs else "initialized"
        chips = "".join(
            f'<a class="chip" href="#run-{_dash_escape(run.get("id"))}">'
            f'{_dash_escape(run.get("product_name") or run.get("id"))}</a>'
            for run in site_runs
        )
        if not chips:
            chips = '<span class="site-meta">No runs yet / 暂无执行。</span>'
        site_url = site.get("url") or ""
        if site_url:
            url_html = (
                f'<a href="{_dash_escape(site_url)}" target="_blank" '
                f'rel="noreferrer noopener">{_dash_escape(site_url)}</a>'
            )
        else:
            url_html = "—"
        site_cards.append(
            f"""<article class="site-card">
  <div class="site-card__head">
    <div>
      <p class="eyebrow">SITE / 参考站点</p>
      <h3><a href="#runs">{_dash_escape(site_title)}</a></h3>
    </div>
    <span class="status-badge status-{_dash_escape(latest_status)}">{_dash_escape(latest_status)}</span>
  </div>
  <p class="site-url">{url_html}</p>
  <p class="site-meta">{len(site_runs)} run(s) · {verified_count} verified</p>
  <div class="chips">{chips}</div>
  <a class="site-link" href="#runs">View runs / 查看执行 →</a>
</article>"""
        )
    if not site_cards:
        site_cards_html = (
            '<p class="dash-empty">No sites yet. Create one with '
            "<code>workspace.py new-site</code>.</p>"
        )
    else:
        site_cards_html = "".join(site_cards)

    # Run cards + filters
    run_cards = []
    present_statuses = []
    for run in runs:
        status = str(run.get("status") or "unknown")
        if status not in present_statuses:
            present_statuses.append(status)

        run_id = str(run.get("id") or "run")
        site_id = str(run.get("site") or "")
        site = site_by_id.get(site_id, {})
        site_title = site.get("title") or site_id or "—"
        product_name = run.get("product_name") or "Untitled product"
        model = run.get("model") or "—"
        agent = run.get("agent") or "—"
        variant = run.get("variant") or "—"
        prompt = run.get("prompt_version") or "—"
        created = run.get("created_at") or "—"
        original_id = run.get("original_run_id") or "—"

        run_dir = _run_dir_for(ws, run)

        evidence_dir = run_dir / "product" / "evidence" / "screenshots" if run_dir else None
        thumb_candidates: list[Path] = []
        if evidence_dir is not None and evidence_dir.is_dir():
            thumb_candidates.extend(
                [
                    evidence_dir / "desktop-hero-zh.png",
                    evidence_dir / "desktop-hero-en.png",
                    evidence_dir / "mobile-hero-zh.png",
                ]
            )
            thumb_candidates.extend(sorted(evidence_dir.glob("*.png")))
        if run_dir is not None:
            captures_dir = run_dir / "captures"
            if captures_dir.is_dir():
                for capture in sorted(captures_dir.iterdir(), reverse=True):
                    if capture.is_dir():
                        thumb_candidates.append(capture / "screenshots" / "hero-desktop.png")
                        thumb_candidates.append(capture / "screenshots" / "full-page-desktop.png")
        thumb = _dash_first_existing(thumb_candidates)

        build_path = run_dir / "product" / "build" / "index.html" if run_dir else None
        report_md = run_dir / "analysis" / "report.md" if run_dir else None
        checklist_md = run_dir / "analysis" / "checklist.md" if run_dir else None
        product_md = run_dir / "product" / "product.md" if run_dir else None
        evidence_md = run_dir / "product" / "evidence" / "verification.md" if run_dir else None
        template_rel = run.get("template") or f"library/templates/{run_id}.md"
        template_md = ws / template_rel
        template_html = template_md.with_suffix(".html") if template_md.suffix == ".md" else template_md

        links = "".join(
            [
                _dash_artifact(ws, "Preview / 预览", build_path),
                _dash_artifact(
                    ws,
                    "Report / 报告",
                    report_md.with_suffix(".html") if report_md else None,
                    report_md,
                ),
                _dash_artifact(
                    ws,
                    "Checklist / 清单",
                    checklist_md.with_suffix(".html") if checklist_md else None,
                    checklist_md,
                ),
                _dash_artifact(
                    ws,
                    "Product / 产品",
                    product_md.with_suffix(".html") if product_md else None,
                    product_md,
                ),
                _dash_artifact(
                    ws,
                    "Evidence / 证据",
                    evidence_md.with_suffix(".html") if evidence_md else None,
                    evidence_md,
                ),
                _dash_artifact(ws, "Template / 模板卡", template_html, template_md),
            ]
        )

        if thumb is not None:
            thumb_rel = thumb.relative_to(ws).as_posix()
            thumb_href = (
                build_path.relative_to(ws).as_posix()
                if build_path is not None and build_path.exists()
                else thumb_rel
            )
            thumb_html = (
                f'<a class="run-thumb" href="{_dash_escape(thumb_href)}" '
                f'target="_blank" rel="noreferrer noopener" '
                f'aria-label="Open build preview for {_dash_escape(product_name)}">'
                f'<img src="{_dash_escape(thumb_rel)}" alt="" loading="lazy"></a>'
            )
        else:
            thumb_html = '<div class="run-thumb run-thumb--empty">No preview yet / 暂无预览</div>'

        search_text = " ".join(
            [
                str(product_name),
                run_id,
                site_id,
                site_title,
                str(model),
                str(agent),
                str(variant),
                str(prompt),
                status,
                str(original_id),
            ]
        ).lower()

        meta = "".join(
            [
                _dash_meta("Site / 站点", site_title),
                _dash_meta("Run ID", run_id),
                _dash_meta("Original Run ID", original_id),
                _dash_meta("Model / 模型", f"{model} / {agent}"),
                _dash_meta("Variant / Prompt", f"{variant} / {prompt}"),
                _dash_meta("Created / 创建", created),
            ]
        )

        run_cards.append(
            f"""<article class="run-card" id="run-{_dash_escape(run_id)}"
  data-site="{_dash_escape(site_id)}"
  data-status="{_dash_escape(status)}"
  data-search="{_dash_escape(search_text)}">
  {thumb_html}
  <div class="run-body">
    <div class="run-head">
      <div>
        <p class="eyebrow">{_dash_escape(site_id)} / {_dash_escape(run_id)}</p>
        <h3>{_dash_escape(product_name)}</h3>
      </div>
      <span class="status-badge status-{_dash_escape(status)}">{_dash_escape(status)}</span>
    </div>
    <dl class="run-meta">{meta}</dl>
    <div class="run-links">{links}</div>
  </div>
</article>"""
        )

    if not run_cards:
        run_cards_html = (
            '<p class="dash-empty">No runs yet. Create one with '
            "<code>workspace.py new-run</code>.</p>"
        )
    else:
        run_cards_html = "".join(run_cards)

    live_cards = []
    for item in patterns:
        demo = _demo_path_for_pattern(ws, item)
        if demo is None:
            continue
        title = _library_display_title(item)
        demo_rel = demo.relative_to(ws).as_posix()
        live_cards.append(
            f"""<article class="live-card">
  <div class="live-card__head">
    <div>
      <p class="eyebrow">DESIGN POINT / 可复用设计点</p>
      <h3>{_dash_escape(title)}</h3>
    </div>
    <a href="{_dash_escape(demo_rel)}" target="_blank" rel="noreferrer noopener">独立窗口打开 ↗</a>
  </div>
  <div class="pattern-stage__viewport">
    <iframe src="{_dash_escape(demo_rel)}" title="{_dash_escape(title)} live demo" loading="lazy"></iframe>
  </div>
</article>"""
        )
    live_cards_html = "".join(live_cards)
    live_section_html = ""
    if live_cards_html:
        live_section_html = f"""<section class="dash-section" id="live" aria-labelledby="live-title">
    <div class="section-head">
      <h2 id="live-title">设计点区域效果 / Live Design Points</h2>
      <p>固定舞台 · 先体验区域再复用</p>
    </div>
    <p class="section-note">这些不是截图，是从参考站拆出的可交互区域 Demo。每个舞台展示一处完整的好设计点，点击可独立预览并在新项目中直接复用。</p>
    <div class="live-grid">{live_cards_html}</div>
  </section>

"""

    ordered_statuses = [status for status in RUN_STATUSES if status in present_statuses]
    ordered_statuses.extend(
        status for status in sorted(present_statuses) if status not in RUN_STATUSES
    )
    status_options = "".join(
        f'<option value="{_dash_escape(status)}">{_dash_escape(status)}</option>'
        for status in ordered_statuses
    )
    site_options = "".join(
        f'<option value="{_dash_escape(site.get("id"))}">{_dash_escape(site.get("title") or site.get("id"))}</option>'
        for site in sites
    )

    products = {
        str(run.get("product_name"))
        for run in runs
        if run.get("product_name") and run.get("product_name") != "TBD"
    }
    verified_count = sum(1 for run in runs if run.get("status") == "verified")
    updated = index.get("updated_at") or "—"
    generated = now_iso()
    readme_href = "README.html" if (ws / "README.html").exists() else "README.md"

    page = f"""<!doctype html>
<html lang="zh-Hans">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="premium-ui-reverse workspace overview: sites, runs, products, reports, previews, evidence, and library cards.">
<title>premium-ui-reverse — 工作区首页</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="dashboard/dashboard.css">
<script src="dashboard/dashboard.js" defer></script>
</head>
<body>
<div class="dash-shell">
<header class="dash-header">
  <div class="dash-header__top">
    <p class="dash-kicker">PREMIUM UI REVERSE / WORKSPACE</p>
    <p class="dash-updated">Updated {_dash_escape(updated)} · Generated {_dash_escape(generated)}</p>
  </div>
  <h1>工作区首页</h1>
  <p class="dash-lede">每个参考站点、每个发散产品、每张可复用卡片，都在这里。报告和卡片默认打开 HTML 阅读版，不用再记时间戳路径，也不会点进 Markdown 乱码。</p>
  <nav class="dash-quick" aria-label="工作区快速链接">
    <a href="{_dash_escape(readme_href)}">Workspace README</a>
    <a href="index.json">index.json</a>
    <a href="library/index.json">Library index</a>
  </nav>
</header>
<main>
  <section class="dash-stats" aria-label="工作区统计">
    <article><span class="stat-value">{len(sites)}</span><span class="stat-label">Sites / 站点</span></article>
    <article><span class="stat-value">{len(runs)}</span><span class="stat-label">Runs / 执行</span></article>
    <article><span class="stat-value">{verified_count}</span><span class="stat-label">Verified / 已验证</span></article>
    <article><span class="stat-value">{len(products)}</span><span class="stat-label">Products / 产品</span></article>
    <article><span class="stat-value">{len(templates)}</span><span class="stat-label">Templates / 模板卡</span></article>
    <article><span class="stat-value">{len(patterns)}</span><span class="stat-label">Design Points / 设计点</span></article>
  </section>

  <section class="dash-controls" aria-label="筛选执行">
    <label class="field"><span>Search / 搜索</span><input id="dash-search" type="search" placeholder="产品、站点、模型、Run ID…"></label>
    <label class="field"><span>Site / 站点</span><select id="dash-site"><option value="">All sites / 全部站点</option>{site_options}</select></label>
    <label class="field"><span>Status / 状态</span><select id="dash-status"><option value="">All statuses / 全部状态</option>{status_options}</select></label>
    <button id="dash-clear" type="button">Clear / 清除</button>
    <p class="dash-count" id="dash-count">Showing {len(runs)} / {len(runs)} runs</p>
  </section>

  <section class="dash-section" id="sites" aria-labelledby="sites-title">
    <div class="section-head">
      <h2 id="sites-title">参考站点</h2>
      <p>每个站点是一个分组；真正交付的是下面的 run / 产品。</p>
    </div>
    <div class="site-grid">{site_cards_html}</div>
  </section>

  <section class="dash-section" id="runs" aria-labelledby="runs-title">
    <div class="section-head">
      <h2 id="runs-title">执行与产品</h2>
      <p>产品名优先；模型、时间、原始 Run ID 在卡片内。</p>
    </div>
    <div class="run-grid">{run_cards_html}</div>
    <p class="dash-empty" id="dash-empty" hidden>No runs match these filters. / 没有匹配的执行。</p>
  </section>

  {live_section_html}<section class="dash-section" id="library" aria-labelledby="library-title">
    <div class="section-head">
      <h2 id="library-title">库（下一次项目复用）</h2>
      <p>模板卡 = 一次 run 的整站复盘；设计点 = 从参考站提炼、点开可见区域效果的可复用资产。</p>
    </div>
    <p class="section-note">库不是本次产品的附庸，而是反逼新产品向高 Craft 靠拢并持续沉淀的资产库。模板卡 = 整站 IA、构图规则、Token 与证据复盘；设计点 = 拆解出的区域级 UX/UI 设计点与真实可交互区域 Demo。点标题阅读 HTML 版；原始 Markdown 保留给 agent。</p>
    <div class="library-grid">
      <div><h3>Templates / 模板卡</h3>{template_cards}</div>
      <div><h3>Design Points / 可复用设计点</h3>{pattern_cards}</div>
    </div>
  </section>
</main>
<footer class="dash-footer">
  <p>由 <code>index.json</code> + <code>library/index.json</code> 生成。重建：<code>python scripts/workspace.py dashboard --root .</code></p>
  <p>报告、清单、产品、证据和库卡片都有 HTML 阅读版；原始 Markdown 保留为源文件。建议用本地静态服务器打开整个工作区。</p>
</footer>
</div>
</body>
</html>
"""
    assets_dir = ws / "dashboard"
    assets_dir.mkdir(parents=True, exist_ok=True)
    for asset in ("dashboard.css", "dashboard.js"):
        source = TEMPLATE_DIR / asset
        target = assets_dir / asset
        if source.exists():
            shutil.copyfile(source, target)
        else:
            target.write_text("", encoding="utf-8")

    dashboard_path = ws / "index.html"
    dashboard_path.write_text(page, encoding="utf-8")
    return dashboard_path


def find_site(index: dict, site_id: str) -> dict:
    for site in index["sites"]:
        if site.get("id") == site_id:
            return site
    fail(f"Site not found in index: {site_id}")


def find_run(index: dict, run_id: str) -> dict:
    for run in index["runs"]:
        if run.get("id") == run_id:
            return run
    fail(f"Run not found in index: {run_id}")


def run_ids_for_site(index: dict, site_id: str) -> list[str]:
    return [run.get("id") for run in index["runs"] if run.get("site") == site_id]


def cmd_init(args: argparse.Namespace) -> None:
    root = root_path(args.root)
    ws = workspace(root)
    if ws.exists():
        print(f"Workspace already exists: {ws}")
        return

    for rel in ["sites", "library/templates", "library/design-points", "archive"]:
        (ws / rel).mkdir(parents=True, exist_ok=True)

    config = {
        "version": 3,
        "workspace": WORKSPACE,
        "language": "zh",
        "default_viewport": {"width": 1440, "height": 900},
        "created_at": now_iso(),
    }
    index = {
        "version": 3,
        "workspace": WORKSPACE,
        "updated_at": now_iso(),
        "sites": [],
        "runs": [],
    }
    library_index = {
        "version": 3,
        "updated_at": now_iso(),
        "templates": [],
        "design_points": [],
    }
    write_json(ws / "config.json", config)
    write_json(ws / "index.json", index)
    write_json(ws / "library" / "index.json", library_index)
    (ws / "README.md").write_text(README, encoding="utf-8")
    write_dashboard(ws)
    print(f"Initialized workspace: {ws}")


def cmd_new_case(args: argparse.Namespace) -> None:
    root = root_path(args.root)
    ws = require_workspace(root)
    site_id = args.slug or slug_from_title(args.title)
    validate_slug(site_id, "Site ID")

    index = load_index(ws)
    if any(site.get("id") == site_id for site in index["sites"]):
        fail(f"Site already exists in index: {site_id}")

    site_dir = ws / "sites" / site_id
    if site_dir.exists():
        fail(f"Site directory already exists: {site_dir}")

    (site_dir / "runs").mkdir(parents=True, exist_ok=True)

    timestamp = now_iso()
    site_md = f"""# 参考网站：{args.title}

- 网站 ID：{site_id}
- URL：{args.url}
- 创建时间：{timestamp}
- 工作区：{WORKSPACE}/sites/{site_id}

## 范围

- 页面 / 区域：
- 包含：
- 不包含：

## 备注

-
"""
    (site_dir / "site.md").write_text(site_md, encoding="utf-8")

    runs_readme = """# Runs

Each run is one complete execution: fresh analysis + one diverged product.
Different models, agents, prompts, or reruns are separate runs.

| Run | Product | Model / Agent | Variant | Prompt | Created | Status | Template |
|-----|---------|---------------|---------|--------|---------|--------|----------|
|     |         |               |         |        |         |        |          |
"""
    (site_dir / "runs" / "README.md").write_text(runs_readme, encoding="utf-8")

    index["sites"].append(
        {
            "id": site_id,
            "title": args.title,
            "url": args.url,
            "created_at": timestamp,
            "updated_at": timestamp,
            "path": f"sites/{site_id}",
            "runs": [],
            "tags": [],
        }
    )
    save_index(ws, index)
    write_dashboard(ws)
    print(f"Created site: {site_dir}")


def cmd_new_run(args: argparse.Namespace) -> None:
    root = root_path(args.root)
    ws = require_workspace(root)
    index = load_index(ws)
    site = find_site(index, args.case)

    model = args.model or "unknown"
    agent = args.agent or "unknown"
    variant = args.variant or ""
    prompt_version = args.prompt_version or ""
    product_name = args.product_name or "TBD"

    timestamp = now_iso()
    model_slug = slug_from_title(model)
    product_slug = slug_from_title(product_name) if product_name and product_name != "TBD" else ""
    if product_slug == "item":
        product_slug = ""
    base_run_id = args.run_id or product_slug or f"{datetime.now().strftime('%Y%m%d-%H%M%S')}-{model_slug}"
    if variant and not args.run_id and not product_slug:
        base_run_id += f"-{slug_from_title(variant)}"
    run_id = base_run_id
    counter = 2
    while (ws / "sites" / args.case / "runs" / run_id).exists() or any(
        run.get("id") == run_id for run in index["runs"]
    ):
        run_id = f"{base_run_id}-{counter}"
        counter += 1
    validate_slug(run_id, "Run ID")

    run_dir = ws / "sites" / args.case / "runs" / run_id
    for rel in [
        "source/original",
        "source/derived",
        "captures",
        "work",
        "analysis",
        "product/design",
        "product/build",
        "product/evidence",
    ]:
        (run_dir / rel).mkdir(parents=True, exist_ok=True)

    manifest = {
        "site": args.case,
        "run": run_id,
        "url": site.get("url", ""),
        "model": model,
        "agent": agent,
        "created_at": timestamp,
        "files": [],
        "notes": "Source files are immutable. Record hashes and transformations when available.",
    }
    write_json(run_dir / "source" / "manifest.json", manifest)

    run_md = f"""# Run：{run_id}

- Run ID：{run_id}
- 参考网站：{args.case}
- 模型：{model}
- Agent：{agent}
- 变体标签：{variant}
- Prompt 版本：{prompt_version}
- 产品名：{product_name}
- 状态：initialized
- 创建时间：{timestamp}
- 工作区：{WORKSPACE}/sites/{args.case}/runs/{run_id}

## 本次执行的差异假设

- 与同站其他 run 可能不同的地方：

## 决策记录

-
"""
    (run_dir / "run.md").write_text(run_md, encoding="utf-8")

    intake = f"""# 00 Intake

- Run：{run_id}
- 参考网站：{args.case}
- 模型：{model}
- Agent：{agent}
- 变体：{variant}
- Prompt 版本：{prompt_version}
- 产品名：{product_name}
- 创建时间：{timestamp}

## 本次执行目标

## 首次观察

## 待确认问题

## 下一步
"""
    (run_dir / "work" / "00-intake.md").write_text(intake, encoding="utf-8")

    (run_dir / "product" / "README.md").write_text(
        """# Product

This run's diverged product.

- `product.md` is written during Phase 3.
- `design/` holds tokens and the mechanism translation map.
- `build/` holds the standalone HTML/CSS/JS deliverable.
- `evidence/` holds screenshots and verification notes.
""",
        encoding="utf-8",
    )

    run = {
        "id": run_id,
        "site": args.case,
        "model": model,
        "agent": agent,
        "variant": variant,
        "prompt_version": prompt_version,
        "product_name": product_name,
        "status": "initialized",
        "created_at": timestamp,
        "updated_at": timestamp,
        "path": f"sites/{args.case}/runs/{run_id}",
        "template": f"library/templates/{run_id}.md",
    }
    index["runs"].append(run)
    site.setdefault("runs", []).append(run_id)
    site["updated_at"] = timestamp
    save_index(ws, index)
    write_dashboard(ws)
    print(f"Created run: {run_dir}")


def cmd_status(args: argparse.Namespace) -> None:
    ws = require_workspace(root_path(args.root))
    index = load_index(ws)
    sites = index["sites"]
    if not sites:
        print("No sites yet.")
        return

    for site in sorted(sites, key=lambda item: item.get("updated_at", ""), reverse=True):
        print(f"SITE  {site.get('id')}  {site.get('url', '')}")
        runs = [run for run in index["runs"] if run.get("site") == site.get("id")]
        if not runs:
            print("  (no runs yet)")
            continue
        print(
            f"  {'RUN':46} {'STATUS':12} {'MODEL':24} {'VARIANT':8} "
            f"{'UPDATED':26} PRODUCT"
        )
        for run in sorted(runs, key=lambda item: item.get("updated_at", ""), reverse=True):
            print(
                f"  {run.get('id', '?'):46} "
                f"{run.get('status', '?'):12} "
                f"{run.get('model', '?'):24} "
                f"{run.get('variant', ''):8} "
                f"{run.get('updated_at', ''):26} "
                f"{run.get('product_name', '')}"
            )
        print()

    library_index = read_json(ws / "library" / "index.json", default={}) or {}
    templates = len(library_index.get("templates", []))
    design_points = len(_merged_design_points(library_index))
    print(f"Library: {templates} template(s), {design_points} design point(s)")
    if (ws / "index.html").exists():
        print(f"Dashboard: {ws / 'index.html'}")


def _update_markdown_status(path: Path, status: str) -> None:
    if not path.exists():
        return
    text = path.read_text(encoding="utf-8")
    text = re.sub(r"(?m)^- 状态：.*$", f"- 状态：{status}", text)
    text = re.sub(r"(?m)^- Status:.*$", f"- Status: {status}", text)
    path.write_text(text, encoding="utf-8")


def cmd_set_run_status(args: argparse.Namespace) -> None:
    ws = require_workspace(root_path(args.root))
    index = load_index(ws)
    run = find_run(index, args.run_id)
    new_status = args.status
    old_status = run.get("status", "initialized")
    if new_status not in RUN_RANK:
        fail(f"Unknown run status: {new_status}. Use: {', '.join(RUN_STATUSES)}")
    if old_status not in RUN_RANK:
        fail(f"Unknown current run status: {old_status}")
    if RUN_RANK[new_status] < RUN_RANK[old_status] and not args.force:
        fail(
            f"Backward transition {old_status} -> {new_status} is blocked. "
            "Use --force only after recording the reason in work/decisions.md."
        )

    run["status"] = new_status
    run["updated_at"] = now_iso()
    save_index(ws, index)
    _update_markdown_status(ws / run["path"] / "run.md", new_status)
    write_dashboard(ws)
    print(f"{args.run_id}: {old_status} -> {new_status}")


def first_heading(path: Path) -> str:
    try:
        for line in path.read_text(encoding="utf-8").splitlines():
            if line.startswith("# "):
                return line[2:].strip()
    except OSError:
        pass
    return ""


def cmd_sync_library(args: argparse.Namespace) -> None:
    ws = require_workspace(root_path(args.root))
    library_index_path = ws / "library" / "index.json"
    existing = read_json(library_index_path, default={}) or {}
    existing_templates = {
        item.get("id"): item
        for item in existing.get("templates", [])
        if isinstance(item, dict) and item.get("id")
    }
    existing_design_points = {
        item.get("id"): item
        for item in _merged_design_points(existing)
        if isinstance(item, dict) and item.get("id")
    }

    templates = []
    templates_dir = ws / "library" / "templates"
    if templates_dir.is_dir():
        for path in sorted(templates_dir.glob("*.md")):
            if path.name.startswith("_"):
                continue
            old = existing_templates.get(path.stem, {})
            templates.append(
                {
                    **old,
                    "id": path.stem,
                    "title": old.get("title") or first_heading(path) or path.stem,
                    "path": f"library/templates/{path.name}",
                }
            )

    design_points = []
    seen_ids = set()
    for folder_name in ("design-points", "patterns"):
        folder = ws / "library" / folder_name
        if not folder.is_dir():
            continue
        for card in sorted(folder.glob("*/card.md")):
            point_id = card.parent.name
            if point_id in seen_ids:
                continue
            seen_ids.add(point_id)
            old = existing_design_points.get(point_id, {})
            design_points.append(
                {
                    **old,
                    "id": point_id,
                    "title": old.get("title") or first_heading(card) or point_id,
                    "path": f"library/{folder_name}/{point_id}/card.md",
                }
            )

    library_index = {
        "version": 3,
        "updated_at": now_iso(),
        "templates": templates,
        "design_points": design_points,
    }
    write_json(library_index_path, library_index)
    write_dashboard(ws)
    print(f"Synced library: {len(templates)} template(s), {len(design_points)} design point(s)")


def cmd_validate(args: argparse.Namespace) -> None:
    root = root_path(args.root)
    ws = require_workspace(root)
    errors: list[str] = []
    warnings: list[str] = []

    for required in ["README.md", "config.json", "index.json", "library/index.json"]:
        if not (ws / required).exists():
            errors.append(f"Missing workspace file: {required}")
    for optional in ["index.html", "dashboard/dashboard.css", "dashboard/dashboard.js"]:
        if not (ws / optional).exists():
            warnings.append(
                f"Workspace dashboard asset missing: {optional} "
                "(run: python scripts/workspace.py dashboard --root .)"
            )

    index = load_index(ws)
    site_ids = {site.get("id") for site in index["sites"]}
    run_ids = {run.get("id") for run in index["runs"]}

    for site in index["sites"]:
        site_id = site.get("id", "")
        if not site_id:
            errors.append("Site entry without id")
            continue
        site_dir = ws / "sites" / site_id
        if not site_dir.is_dir():
            errors.append(f"{site_id}: missing site directory")
            continue
        if not (site_dir / "site.md").exists():
            errors.append(f"{site_id}: missing site.md")
        for run_id in site.get("runs", []):
            if run_id not in run_ids:
                errors.append(f"{site_id}: run {run_id!r} is not in index.runs")

    for run in index["runs"]:
        run_id = run.get("id", "")
        site_id = run.get("site", "")
        if not run_id:
            errors.append("Run entry without id")
            continue
        if site_id not in site_ids:
            errors.append(f"{run_id}: unknown site {site_id!r}")
            continue
        status = run.get("status", "initialized")
        rank = RUN_RANK.get(status, -1)
        if rank < 0:
            errors.append(f"{run_id}: unknown run status {status!r}")

        if status == "archived":
            archived_path = run.get("archived_path")
            if not archived_path or not (ws / archived_path).is_dir():
                errors.append(f"{run_id}: archived run is missing archived_path")
            continue

        run_dir = ws / "sites" / site_id / "runs" / run_id
        if not run_dir.is_dir():
            errors.append(f"{run_id}: missing run directory")
            continue
        if not (run_dir / "run.md").exists():
            errors.append(f"{run_id}: missing run.md")
        if not (run_dir / "source" / "manifest.json").exists():
            errors.append(f"{run_id}: missing source/manifest.json")
        if not any((run_dir / "work").glob("*.md")):
            warnings.append(f"{run_id}: work/ has no notes")

        if rank >= RUN_RANK["captured"]:
            captures_dir = run_dir / "captures"
            capture_dirs = (
                [path for path in captures_dir.iterdir() if path.is_dir()]
                if captures_dir.is_dir()
                else []
            )
            if not capture_dirs:
                errors.append(
                    f"{run_id}: captured requires at least one captures/<timestamp>/ directory"
                )

        if rank >= RUN_RANK["analyzed"]:
            report = run_dir / "analysis" / "report.md"
            if not report.exists() or report.stat().st_size < 50:
                errors.append(f"{run_id}: analyzed requires analysis/report.md")

        product_dir = run_dir / "product"
        if rank >= RUN_RANK["designed"]:
            for rel in ["product.md", "design/tokens.json", "design/translation-map.md"]:
                if not (product_dir / rel).exists():
                    errors.append(f"{run_id}: designed requires product/{rel}")

        if rank >= RUN_RANK["built"]:
            if not (product_dir / "build" / "index.html").exists():
                errors.append(f"{run_id}: built requires product/build/index.html")

        if rank >= RUN_RANK["verified"]:
            for rel in ["analysis/checklist.md", "product/evidence/verification.md"]:
                if not (run_dir / rel).exists():
                    errors.append(f"{run_id}: verified requires {rel}")
            if not (ws / "library" / "templates" / f"{run_id}.md").exists():
                errors.append(
                    f"{run_id}: verified requires library/templates/{run_id}.md"
                )

        run_md = run_dir / "run.md"
        if run_md.exists():
            text = run_md.read_text(encoding="utf-8")
            match = re.search(r"(?m)^- (?:状态|Status)[：:]\s*(.+)$", text)
            if match and match.group(1).strip() != status:
                errors.append(
                    f"{run_id}: run.md status {match.group(1).strip()!r} "
                    f"does not match index status {status!r}"
                )

    library_index = read_json(ws / "library" / "index.json", default=None)
    if isinstance(library_index, dict):
        indexed_paths = set()
        for kind in ("templates", "design_points", "patterns"):
            for item in library_index.get(kind, []):
                if not isinstance(item, dict):
                    continue
                rel = item.get("path")
                if not rel:
                    errors.append(f"library/index.json: {kind} entry without path")
                    continue
                indexed_paths.add(rel)
                if not (ws / rel).exists():
                    errors.append(f"library/index.json: missing {rel}")
        templates_dir = ws / "library" / "templates"
        if templates_dir.is_dir():
            for path in sorted(templates_dir.glob("*.md")):
                if path.name.startswith("_"):
                    continue
                rel = f"library/templates/{path.name}"
                if rel not in indexed_paths:
                    warnings.append(f"library index missing template: {rel}")
        for folder_name in ("design-points", "patterns"):
            folder = ws / "library" / folder_name
            if not folder.is_dir():
                continue
            for card in sorted(folder.glob("*/card.md")):
                rel = f"library/{folder_name}/{card.parent.name}/card.md"
                if rel not in indexed_paths:
                    warnings.append(f"library index missing design point: {rel}")
                if not (card.parent / "demo" / "index.html").exists():
                    warnings.append(
                        f"design point missing live demo: library/{folder_name}/{card.parent.name}/demo/index.html"
                    )
    else:
        errors.append("Missing or invalid library/index.json")

    for warning in warnings:
        print(f"WARN: {warning}")
    for error in errors:
        print(f"ERROR: {error}", file=sys.stderr)

    if errors:
        print(f"\nValidation failed: {len(errors)} error(s), {len(warnings)} warning(s)")
        raise SystemExit(1)
    print(
        f"Validation passed: {len(index['sites'])} site(s), "
        f"{len(index['runs'])} run(s), {len(warnings)} warning(s)"
    )


def cmd_archive(args: argparse.Namespace) -> None:
    ws = require_workspace(root_path(args.root))
    index = load_index(ws)
    run = find_run(index, args.run_id)
    if run.get("status") == "archived":
        print(f"Run already archived: {args.run_id}")
        return

    run_dir = ws / run["path"]
    if not run_dir.is_dir():
        fail(f"Run directory not found: {run_dir}")

    timestamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    destination = ws / "archive" / f"{run.get('site')}-{args.run_id}-{timestamp}"
    shutil.move(str(run_dir), str(destination))

    run["status"] = "archived"
    run["updated_at"] = now_iso()
    run["archived_at"] = now_iso()
    run["archived_path"] = f"archive/{destination.name}"
    save_index(ws, index)
    write_dashboard(ws)
    print(f"Archived: {run_dir} -> {destination}")


def cmd_dashboard(args: argparse.Namespace) -> None:
    ws = require_workspace(root_path(args.root))
    path = write_dashboard(ws)
    print(f"Dashboard: {path}")


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="premium-ui-reverse workspace helper")
    subparsers = parser.add_subparsers(dest="command", required=True)

    init_parser = subparsers.add_parser("init", help="Create the workspace skeleton")
    init_parser.add_argument("--root", default=".", help="Project root (default: current directory)")
    init_parser.set_defaults(func=cmd_init)

    new_case_parser = subparsers.add_parser(
        "new-site", aliases=["new-case"], help="Create a reference site grouping"
    )
    new_case_parser.add_argument("--root", default=".", help="Project root")
    new_case_parser.add_argument("--slug", help="Kebab-case site ID; defaults to a slug of the title")
    new_case_parser.add_argument("--url", required=True, help="Reference website URL")
    new_case_parser.add_argument("--title", required=True, help="Human-readable site title")
    new_case_parser.set_defaults(func=cmd_new_case)

    new_run_parser = subparsers.add_parser("new-run", help="Create one complete execution under a site")
    new_run_parser.add_argument("--root", default=".", help="Project root")
    new_run_parser.add_argument("--site", "--case", dest="case", required=True, help="Site ID")
    new_run_parser.add_argument("--model", required=True, help="Model that produced this run")
    new_run_parser.add_argument("--agent", help="Agent/runtime that produced this run")
    new_run_parser.add_argument("--variant", help="Optional variant label, e.g. A/B")
    new_run_parser.add_argument("--prompt-version", help="Optional prompt/input version")
    new_run_parser.add_argument("--product-name", help="Product name for this run (can be TBD)")
    new_run_parser.add_argument("--run-id", help="Explicit run ID/directory; defaults to product slug, then timestamp + model")
    new_run_parser.set_defaults(func=cmd_new_run)

    status_parser = subparsers.add_parser("status", help="List sites and runs")
    status_parser.add_argument("--root", default=".", help="Project root")
    status_parser.set_defaults(func=cmd_status)

    dashboard_parser = subparsers.add_parser(
        "dashboard", help="Rebuild the workspace index.html overview"
    )
    dashboard_parser.add_argument("--root", default=".", help="Project root")
    dashboard_parser.set_defaults(func=cmd_dashboard)

    set_status_parser = subparsers.add_parser("set-run-status", help="Update a run status")
    set_status_parser.add_argument("--root", default=".", help="Project root")
    set_status_parser.add_argument("--run", dest="run_id", required=True, help="Run ID")
    set_status_parser.add_argument("--status", required=True, choices=RUN_STATUSES, help="New status")
    set_status_parser.add_argument("--force", action="store_true", help="Allow backward transitions")
    set_status_parser.set_defaults(func=cmd_set_run_status)

    sync_parser = subparsers.add_parser("sync-library", help="Rebuild library/index.json from cards")
    sync_parser.add_argument("--root", default=".", help="Project root")
    sync_parser.set_defaults(func=cmd_sync_library)

    validate_parser = subparsers.add_parser("validate", help="Check workspace structure")
    validate_parser.add_argument("--root", default=".", help="Project root")
    validate_parser.set_defaults(func=cmd_validate)

    archive_parser = subparsers.add_parser("archive", help="Archive a run")
    archive_parser.add_argument("--root", default=".", help="Project root")
    archive_parser.add_argument("--run", dest="run_id", required=True, help="Run ID")
    archive_parser.set_defaults(func=cmd_archive)

    return parser


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
