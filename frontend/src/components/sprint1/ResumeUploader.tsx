import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../ui/Button';
import Card from '../ui/Card';

type ResumeUploaderProps = {
  isUploading?: boolean;
  onUpload: (payload: { file: File; title?: string; description?: string; isPrimary?: boolean }) => void;
};

type FormValues = {
  title: string;
  description: string;
  isPrimary: boolean;
};

const MAX_SIZE_BYTES = 10 * 1024 * 1024;

function ResumeUploader({ isUploading, onUpload }: ResumeUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { register, handleSubmit, reset, setValue } = useForm<FormValues>({
    defaultValues: { title: '', description: '', isPrimary: false },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
  };

  const submit = (values: FormValues) => {
    if (!selectedFile) {
      return;
    }

    const extension = selectedFile.name.split('.').pop()?.toLowerCase();
    const isValidType = extension === 'pdf' || extension === 'docx';
    const isValidSize = selectedFile.size <= MAX_SIZE_BYTES;

    if (!isValidType || !isValidSize) {
      return;
    }

    onUpload({
      file: selectedFile,
      title: values.title || selectedFile.name,
      description: values.description,
      isPrimary: values.isPrimary,
    });

    setSelectedFile(null);
    reset();
    setValue('isPrimary', false);
  };

  return (
    <Card title="Upload resume" subtitle="Store PDF or DOCX files with your profile details." className="h-full">
      <form className="space-y-5" onSubmit={handleSubmit(submit)}>
        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">Resume file</label>
          <input
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileChange}
            className="w-full rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)]"
          />
          <p className="mt-2 text-xs text-[var(--muted)]">PDF or DOCX · Maximum 10MB</p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">Title</label>
          <input
            {...register('title')}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
            placeholder="Product Designer Resume"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">Description</label>
          <textarea
            {...register('description')}
            rows={3}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
            placeholder="Short note about this version"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <input type="checkbox" {...register('isPrimary')} className="h-4 w-4 rounded border-[var(--border)]" />
          Mark as primary resume
        </label>

        <Button type="submit" disabled={isUploading || !selectedFile} className="w-full">
          {isUploading ? 'Uploading...' : 'Upload resume'}
        </Button>
      </form>
    </Card>
  );
}

export default ResumeUploader;
