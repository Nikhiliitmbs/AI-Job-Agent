import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

type ReplaceDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: (file: File) => void;
};

const MAX_SIZE_BYTES = 10 * 1024 * 1024;

function ReplaceDialog({ open, onClose, onConfirm }: ReplaceDialogProps) {
  const [file, setFile] = useState<File | null>(null);

  return (
    <Modal open={open} onClose={onClose} title="Replace document">
      <div className="space-y-4">
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="w-full rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm"
        />
        <p className="text-xs text-[var(--muted)]">Only PDF or DOCX files up to 10MB are accepted.</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (!file) return;
              const extension = file.name.split('.').pop()?.toLowerCase();
              const validType = extension === 'pdf' || extension === 'docx';
              const validSize = file.size <= MAX_SIZE_BYTES;
              if (!validType || !validSize) return;
              onConfirm(file);
              onClose();
            }}
          >
            Replace
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default ReplaceDialog;
