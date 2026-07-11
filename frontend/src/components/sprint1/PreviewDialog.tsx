import Modal from '../ui/Modal';
import Button from '../ui/Button';
import type { ResumeDto } from '../../types/sprint1';

type PreviewDialogProps = {
  open: boolean;
  onClose: () => void;
  document: ResumeDto | null;
};

function PreviewDialog({ open, onClose, document }: PreviewDialogProps) {
  if (!document) return null;

  return (
    <Modal open={open} onClose={onClose} title="Preview document">
      <div className="space-y-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4">
          <p className="text-sm font-semibold text-[var(--text)]">{document.title}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{document.fileName}</p>
          <p className="mt-3 text-sm text-[var(--muted)]">{document.description || 'No description available.'}</p>
        </div>
        <div className="flex justify-end">
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </Modal>
  );
}

export default PreviewDialog;
