import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  description?: string;
  badge?: string;
  actions?: ReactNode;
};

function PageHeader({ title, description, badge, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/80 p-6 shadow-sm sm:flex-row sm:items-end sm:justify-between">
      <div>
        {badge && (
          <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            {badge}
          </span>
        )}
        <h2 className="mt-3 text-2xl font-semibold text-[var(--text)]">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">{description}</p>}
      </div>
      {actions}
    </div>
  );
}

export default PageHeader;
