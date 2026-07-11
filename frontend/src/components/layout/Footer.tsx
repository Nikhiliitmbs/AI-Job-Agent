function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/80 px-4 py-6 text-sm text-[var(--muted)] xl:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 JobPilot. Designed for focused job search management.</p>
        <p>Built with React Router and Tailwind CSS.</p>
      </div>
    </footer>
  );
}

export default Footer;
