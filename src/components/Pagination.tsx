import React, {useState} from 'react';
import {ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight} from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  pageSizeOptions?: number[];
  isZh: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  className?: string;
}

type PageToken = number | 'ellipsis-left' | 'ellipsis-right';

function buildPageTokens(current: number, total: number): PageToken[] {
  if (total <= 7) {
    return Array.from({length: total}, (_, i) => i + 1);
  }
  const tokens: PageToken[] = [1];
  const windowStart = Math.max(2, current - 1);
  const windowEnd = Math.min(total - 1, current + 1);

  if (windowStart > 2) {
    tokens.push('ellipsis-left');
  }
  for (let p = windowStart; p <= windowEnd; p += 1) {
    tokens.push(p);
  }
  if (windowEnd < total - 1) {
    tokens.push('ellipsis-right');
  }
  tokens.push(total);
  return tokens;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  pageSizeOptions = [12, 24, 48],
  isZh,
  onPageChange,
  onPageSizeChange,
  className = '',
}) => {
  const [jumpInput, setJumpInput] = useState('');
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const rangeStart = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const rangeEnd = Math.min(totalItems, safePage * pageSize);

  const tokens = buildPageTokens(safePage, totalPages);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(jumpInput.trim(), 10);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.min(Math.max(1, parsed), totalPages);
    setJumpInput('');
    if (clamped !== safePage) {
      onPageChange(clamped);
    }
  };

  if (totalItems === 0) return null;

  return (
    <nav
      aria-label={isZh ? '分页导航' : 'Pagination'}
      className={`flex flex-col gap-4 border-t border-[var(--ds-border)] pt-6 lg:flex-row lg:items-center lg:justify-between ${className}`}
    >
      {/* Left: Range summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ds-ink-muted)] tabular-nums lg:justify-start">
        <span>
          {isZh
            ? `第 ${rangeStart}–${rangeEnd} 项，共 ${totalItems} 项`
            : `${rangeStart}–${rangeEnd} of ${totalItems}`}
        </span>

        {/* Mobile/Tablet compact page size selector */}
        <label className="inline-flex items-center gap-1.5 lg:hidden">
          <span className="text-[var(--ds-ink-subtle)]">{isZh ? '每页' : 'Show'}</span>
          <select
            aria-label={isZh ? '每页显示数量' : 'Items per page'}
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-7 cursor-pointer rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2 text-xs text-[var(--ds-ink)] outline-none focus:border-[var(--ds-border-strong)]"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {isZh ? `${opt} 项` : opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Center: Page buttons */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(1)}
            aria-label={isZh ? '第一页' : 'First page'}
            className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-transparent text-[var(--ds-ink-muted)] transition-colors hover:border-[var(--ds-border)] hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-transparent disabled:hover:bg-transparent sm:inline-flex"
          >
            <ChevronsLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            aria-label={isZh ? '上一页' : 'Previous page'}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 px-2.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-border-strong)] hover:bg-[var(--ds-surface)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isZh ? '上一页' : 'Prev'}</span>
          </button>

          {/* Desktop / Tablet numbered page buttons */}
          <div className="hidden items-center gap-1 px-1 sm:flex">
            {tokens.map((token) =>
              typeof token === 'number' ? (
                <button
                  key={token}
                  type="button"
                  aria-current={token === safePage ? 'page' : undefined}
                  aria-label={isZh ? `第 ${token} 页` : `Page ${token}`}
                  onClick={() => {
                    if (token !== safePage) onPageChange(token);
                  }}
                  className={`h-8 min-w-[32px] cursor-pointer rounded-[var(--ds-radius-control)] px-2 font-code text-xs tabular-nums transition-colors ${
                    token === safePage
                      ? 'bg-[var(--ds-ink)] font-semibold text-[var(--ds-canvas)]'
                      : 'border border-transparent text-[var(--ds-ink-muted)] hover:border-[var(--ds-border)] hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  {token}
                </button>
              ) : (
                <span
                  key={token}
                  aria-hidden="true"
                  className="inline-flex h-8 w-7 items-center justify-center font-code text-xs text-[var(--ds-ink-subtle)]"
                >
                  …
                </span>
              )
            )}
          </div>

          {/* Mobile compact indicator */}
          <span className="inline-flex h-8 items-center px-3 font-code text-xs text-[var(--ds-ink)] tabular-nums sm:hidden">
            {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            aria-label={isZh ? '下一页' : 'Next page'}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 px-2.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-border-strong)] hover:bg-[var(--ds-surface)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span className="hidden sm:inline">{isZh ? '下一页' : 'Next'}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(totalPages)}
            aria-label={isZh ? '最后一页' : 'Last page'}
            className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-transparent text-[var(--ds-ink-muted)] transition-colors hover:border-[var(--ds-border)] hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-transparent disabled:hover:bg-transparent sm:inline-flex"
          >
            <ChevronsRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Right: Desktop per-page selector & optional page jump */}
      <div className="hidden items-center gap-3 text-xs text-[var(--ds-ink-muted)] lg:flex">
        <label className="inline-flex items-center gap-1.5">
          <span className="text-[var(--ds-ink-subtle)]">{isZh ? '每页' : 'Show'}</span>
          <select
            aria-label={isZh ? '每页显示数量' : 'Items per page'}
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-8 cursor-pointer rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2 text-xs text-[var(--ds-ink)] outline-none transition-colors hover:border-[var(--ds-border-strong)] focus:border-[var(--ds-border-strong)]"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {isZh ? `${opt} 项` : opt}
              </option>
            ))}
          </select>
        </label>

        {totalPages > 5 && (
          <form onSubmit={handleJumpSubmit} className="inline-flex items-center gap-1.5">
            <span className="text-[var(--ds-ink-subtle)]">{isZh ? '跳至' : 'Go'}</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              inputMode="numeric"
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              placeholder={String(safePage)}
              aria-label={isZh ? '跳转页码' : 'Jump to page'}
              className="h-8 w-12 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2 text-center font-code text-xs text-[var(--ds-ink)] tabular-nums outline-none transition-colors focus:border-[var(--ds-border-strong)] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <button
              type="submit"
              className="h-8 cursor-pointer rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 px-2.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-border-strong)] hover:bg-[var(--ds-surface)]"
            >
              {isZh ? '页' : 'Go'}
            </button>
          </form>
        )}
      </div>
    </nav>
  );
};
