import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-4 py-10">
      <Card className="max-w-lg text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">404</p>
        <h2 className="mt-3 text-3xl font-semibold text-[var(--text)]">Page not found</h2>
        <p className="mt-3 text-[var(--muted)]">The page you requested is not available yet. Return home and continue exploring your workspace.</p>
        <div className="mt-6 flex justify-center">
          <Link to="/">
            <Button>Return home</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default NotFoundPage;
