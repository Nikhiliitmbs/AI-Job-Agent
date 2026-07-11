function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-16" aria-label="Loading content">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin" />
    </div>
  );
}

export default LoadingSpinner;
