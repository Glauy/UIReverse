import React from 'react';

interface MarkdownReaderProps {
  markdown: string;
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Tokenize **bold**, `code`, *italic*, and [label](url) safely without raw HTML injection
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key++} className="font-semibold text-[var(--ds-ink)]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key++}
          className="rounded-[var(--ds-radius-control)] bg-[var(--ds-surface)] px-1.5 py-0.5 font-code text-[0.86em] text-[var(--ds-ink)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key++} className="font-editorial">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const safeHref = /^https?:\/\//i.test(href) ? href : '#';
        nodes.push(
          <a
            key={key++}
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--ds-accent)] underline-offset-4 hover:text-[var(--ds-accent)]"
          >
            {label}
          </a>
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

export const MarkdownReader: React.FC<MarkdownReaderProps> = ({markdown}) => {
  const lines = markdown.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      blocks.push(<hr key={key++} className="my-7 border-[var(--ds-border)]" />);
      i++;
      continue;
    }

    // Fenced code blocks
    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <pre
          key={key++}
          className="my-4 overflow-x-auto rounded-[var(--ds-radius-control)] bg-[var(--ds-code-bg)] p-4 font-code text-xs leading-relaxed text-[var(--ds-code-ink)]"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim())) {
      const headers = splitTableRow(trimmed);
      i += 2; // Skip header and separator row
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push(
        <div key={key++} className="my-5 overflow-x-auto rounded-[var(--ds-radius-control)] border border-[var(--ds-border)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[var(--ds-surface)] text-xs uppercase tracking-wider text-[var(--ds-ink-muted)]">
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} className="border-b border-[var(--ds-border)] px-3.5 py-2.5 font-semibold">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ds-border)] bg-[var(--ds-surface-raised)]">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-top">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 leading-relaxed text-[var(--ds-ink-muted)]">
                      {renderInline(cell.replace(/<br\s*\/?>/gi, ' · '))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInline(headingMatch[2]);
      if (level === 1) {
        blocks.push(
          <h1 key={key++} className="mb-4 text-2xl font-bold tracking-tight text-[var(--ds-ink)] lg:text-3xl">
            {content}
          </h1>
        );
      } else if (level === 2) {
        blocks.push(
          <h2 key={key++} className="mb-3 mt-8 border-b border-[var(--ds-border)] pb-2 text-xl font-bold tracking-tight text-[var(--ds-ink)]">
            {content}
          </h2>
        );
      } else {
        blocks.push(
          <h3 key={key++} className="mb-2 mt-5 text-base font-semibold text-[var(--ds-ink)]">
            {content}
          </h3>
        );
      }
      i++;
      continue;
    }

    // Bullet / checklist / numbered list
    if (/^([-*]|\d+\.)\s+/.test(trimmed)) {
      const items: {ordered: boolean; text: string; checked?: boolean}[] = [];
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      while (i < lines.length && /^([-*]|\d+\.)\s+/.test(lines[i].trim())) {
        const rawItem = lines[i].trim().replace(/^([-*]|\d+\.)\s+/, '');
        if (rawItem.startsWith('[x] ') || rawItem.startsWith('[X] ')) {
          items.push({ordered: isOrdered, text: rawItem.slice(4), checked: true});
        } else if (rawItem.startsWith('[ ] ')) {
          items.push({ordered: isOrdered, text: rawItem.slice(4), checked: false});
        } else {
          items.push({ordered: isOrdered, text: rawItem});
        }
        i++;
      }
      const ListTag = isOrdered ? 'ol' : 'ul';
      blocks.push(
        <ListTag
          key={key++}
          className={`my-3 space-y-1.5 pl-5 text-[15px] leading-relaxed text-[var(--ds-ink-muted)] ${
            isOrdered ? 'list-decimal' : 'list-disc'
          }`}
        >
          {items.map((it, idx) => (
            <li key={idx}>
              {typeof it.checked === 'boolean' && (
                <span className={`mr-2 font-code text-xs ${it.checked ? 'text-[var(--ds-accent)]' : 'opacity-40'}`}>
                  [{it.checked ? '✓' : ' '}]
                </span>
              )}
              {renderInline(it.text)}
            </li>
          ))}
        </ListTag>
      );
      continue;
    }

    // Paragraph
    blocks.push(
      <p key={key++} className="my-2.5 text-[15px] leading-[1.7] text-[var(--ds-ink-muted)]">
        {renderInline(trimmed)}
      </p>
    );
    i++;
  }

  return <div>{blocks}</div>;
};
