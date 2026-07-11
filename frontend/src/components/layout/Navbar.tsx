import { Link, NavLink } from 'react-router-dom';
import Button from '../ui/Button';

type NavbarProps = {
  onToggleSidebar: () => void;
  collapsed: boolean;
  darkMode: boolean;
  onToggleTheme: () => void;
};

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile', label: 'Profile' },
  { to: '/resume-library', label: 'Resume Library' },
  { to: '/settings', label: 'Settings' },
];

function Navbar({ onToggleSidebar, collapsed, darkMode, onToggleTheme }: NavbarProps) {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]/80 px-4 py-3 backdrop-blur xl:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
            aria-label="Toggle sidebar"
          >
            {collapsed ? '☰' : '✕'}
          </button>
          <Link to="/" className="text-lg font-semibold text-[var(--text)]">
            JobPilot
          </Link>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-cyan-500/15 text-cyan-400' : 'text-[var(--muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onToggleTheme}>
            {darkMode ? '☀️' : '🌙'}
          </Button>
          <Button size="sm">New Search</Button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
