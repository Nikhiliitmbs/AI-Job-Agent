import type { ReactNode } from 'react';

type CardProps = {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

function Card({ title, subtitle, action, children, className = '' }: CardProps) {
  return (
    <section className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-[0_20px_45px_rgba(2,6,23,0.18)] ${className}`.trim()}>
      {(title || subtitle || action) && (
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-lg font-semibold text-[var(--text)]">{title}</h3>}
            {subtitle && <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export default Card;
