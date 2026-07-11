import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageHeader from '../components/ui/PageHeader';

function HomePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome back"
        description="Organize your job search with a calm, polished workspace designed for momentum."
        badge="AI Job Agent"
        actions={
          <Link to="/dashboard">
            <Button>Open dashboard</Button>
          </Link>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card title="Today’s focus" subtitle="Keep your pipeline moving without the clutter.">
          <div className="rounded-3xl border border-cyan-500/20 bg-[linear-gradient(135deg,rgba(34,211,238,0.14),rgba(15,23,42,0.95))] p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Momentum</p>
            <h3 className="mt-3 text-2xl font-semibold text-[var(--text)]">3 strong roles match your profile.</h3>
            <p className="mt-3 max-w-xl text-sm text-[var(--muted)]">
              Your shortlist is warming up. Review the latest opportunities and keep follow-ups scheduled.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button>Review matches</Button>
              <Button variant="secondary">Save filters</Button>
            </div>
          </div>
        </Card>

        <Card title="Quick overview" subtitle="A simple snapshot of your progress.">
          <div className="space-y-3 text-sm text-[var(--muted)]">
            <div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">
              <span>Applications this week</span>
              <span className="font-semibold text-[var(--text)]">9</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">
              <span>Pending responses</span>
              <span className="font-semibold text-[var(--text)]">4</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">
              <span>Interview readiness</span>
              <span className="font-semibold text-cyan-400">High</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default HomePage;
