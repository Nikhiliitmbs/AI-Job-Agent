import { useEffect, useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import PageHeader from '../components/ui/PageHeader';

const stats = [
  { label: 'Jobs Found', value: '128', accent: 'text-cyan-400' },
  { label: 'Applications', value: '41', accent: 'text-emerald-400' },
  { label: 'Interviews', value: '8', accent: 'text-amber-400' },
  { label: 'Offers', value: '3', accent: 'text-violet-400' },
  { label: 'Rejected', value: '12', accent: 'text-rose-400' },
];

function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="A polished snapshot of your search activity, milestones, and opportunities."
        badge="Pipeline"
        actions={<Button>Review leads</Button>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <p className="text-sm text-[var(--muted)]">{stat.label}</p>
            <p className={`mt-3 text-3xl font-semibold ${stat.accent}`}>{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card title="Weekly momentum" subtitle="Your search activity remains healthy and focused.">
          <div className="space-y-4">
            <div className="h-36 rounded-2xl bg-[linear-gradient(135deg,rgba(34,211,238,0.16),rgba(59,130,246,0.12))] p-6">
              <p className="text-sm text-[var(--muted)]">Open rate</p>
              <p className="mt-2 text-4xl font-semibold text-[var(--text)]">74%</p>
              <p className="mt-2 text-sm text-[var(--muted)]">3 new recruiter conversations this week.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4">
                <p className="text-sm text-[var(--muted)]">Follow-ups</p>
                <p className="mt-2 text-xl font-semibold text-[var(--text)]">9</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4">
                <p className="text-sm text-[var(--muted)]">Saved roles</p>
                <p className="mt-2 text-xl font-semibold text-[var(--text)]">18</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4">
                <p className="text-sm text-[var(--muted)]">Priority matches</p>
                <p className="mt-2 text-xl font-semibold text-[var(--text)]">5</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Upcoming actions" subtitle="Keep your search moving with a calm plan.">
          <ul className="space-y-3 text-sm text-[var(--muted)]">
            <li className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">Send thank-you note to the product design team.</li>
            <li className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">Prepare portfolio links for tomorrow’s call.</li>
            <li className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">Review 2 new opportunities with strong salary fit.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

export default DashboardPage;
