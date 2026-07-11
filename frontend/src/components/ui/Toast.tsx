import { useEffect } from 'react';

type ToastProps = {
  message: string;
  visible: boolean;
  onClose: () => void;
};

function Toast({ message, visible, onClose }: ToastProps) {
  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(onClose, 2200);
    return () => window.clearTimeout(timer);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-2xl border border-cyan-500/30 bg-slate-900/95 px-4 py-3 text-sm text-slate-100 shadow-xl">
      {message}
    </div>
  );
}

export default Toast;
