import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer';
import { useTheme } from '../hooks/useTheme';

function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleToggleSidebar = () => {
    if (window.innerWidth >= 1280) {
      setCollapsed((current) => !current);
      return;
    }

    setMobileSidebarOpen((current) => !current);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      <div className="flex min-h-screen flex-col">
        <Navbar
          onToggleSidebar={handleToggleSidebar}
          collapsed={collapsed}
          darkMode={theme === 'dark'}
          onToggleTheme={toggleTheme}
        />

        <div className="mx-auto flex w-full max-w-7xl flex-1">
          <div className="hidden xl:flex">
            <Sidebar collapsed={collapsed} />
          </div>

          {mobileSidebarOpen && (
            <button
              type="button"
              aria-label="Close sidebar"
              className="fixed inset-0 z-30 bg-slate-950/70 xl:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
          )}

          <div
            className={`fixed inset-y-0 left-0 z-40 w-72 xl:hidden ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
          >
            <Sidebar collapsed={false} />
          </div>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default AppLayout;
