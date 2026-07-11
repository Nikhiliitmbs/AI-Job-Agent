import { formatBytes } from '../../utils/formatters';
import Button from '../ui/Button';
import type { ResumeDto } from '../../types/sprint1';

type DocumentCardProps = {
  document: ResumeDto;
  onDelete: (id: string) => void;
  onReplace: (document: ResumeDto) => void;
  onPreview: (document: ResumeDto) => void;
};

function DocumentCard({ document, onDelete, onReplace, onPreview }: DocumentCardProps) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-base font-semibold text-[var(--text)]">{document.title}</h4>
            {document.isPrimary && (
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Primary
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-[var(--muted)]">{document.fileName}</p>
        </div>
        <span className="text-sm text-[var(--muted)]">{formatBytes(document.fileSizeBytes)}</span>
      </div>

      <p className="mt-4 text-sm text-[var(--muted)]">{document.description || 'No description provided.'}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={() => onPreview(document)}>
          Preview
        </Button>
        <Button size="sm" variant="secondary" onClick={() => onReplace(document)}>
          Replace
        </Button>
        <Button size="sm" variant="ghost" onClick={() => onDelete(document.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}

export default DocumentCard;
