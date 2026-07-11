import { NavLink } from 'react-router-dom';

type SidebarProps = {
  collapsed: boolean;
};

const links = [
  { to: '/', label: 'Overview', icon: '◉' },
  { to: '/dashboard', label: 'Dashboard', icon: '◌' },
  { to: '/profile', label: 'Profile', icon: '◍' },
  { to: '/resume-library', label: 'Resume Library', icon: '◐' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
];

function Sidebar({ collapsed }: SidebarProps) {
  return (
    <aside className={`flex h-full flex-col border-r border-[var(--border)] bg-[var(--surface)]/95 px-4 py-6 transition-all duration-300 ${collapsed ? 'w-24' : 'w-72'}`}>
      <div className="mb-8 px-2">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">Workspace</p>
        <p className="mt-2 text-sm text-[var(--text)]">Track opportunities and next steps.</p>
      </div>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-cyan-500/15 text-cyan-400'
                  : 'text-[var(--muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)]'
              }`
            }
          >
            <span className="text-lg">{link.icon}</span>
            {!collapsed && <span>{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4 text-sm text-[var(--muted)]">
        <p className="font-semibold text-[var(--text)]">Next milestone</p>
        <p className="mt-2">Schedule your next recruiter follow-up.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
