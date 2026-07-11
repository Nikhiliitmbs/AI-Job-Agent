import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { CreateUserProfileRequest, UpdateUserProfileRequest, UserProfileDto } from '../../types/sprint1';
import Button from '../ui/Button';
import Card from '../ui/Card';

type ProfileFormProps = {
  profile?: UserProfileDto | null;
  isSubmitting?: boolean;
  onSubmit: (payload: CreateUserProfileRequest | UpdateUserProfileRequest) => void;
  onDelete?: () => void;
};

function ProfileForm({ profile, isSubmitting, onSubmit, onDelete }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUserProfileRequest | UpdateUserProfileRequest>({
    defaultValues: {
      fullName: profile?.fullName ?? '',
      professionalTitle: profile?.professionalTitle ?? '',
      summary: profile?.summary ?? '',
      email: profile?.email ?? '',
      phone: profile?.phone ?? '',
      location: profile?.location ?? '',
      linkedInUrl: profile?.linkedInUrl ?? '',
      githubUrl: profile?.githubUrl ?? '',
      portfolioUrl: profile?.portfolioUrl ?? '',
    },
  });

  useEffect(() => {
    reset({
      fullName: profile?.fullName ?? '',
      professionalTitle: profile?.professionalTitle ?? '',
      summary: profile?.summary ?? '',
      email: profile?.email ?? '',
      phone: profile?.phone ?? '',
      location: profile?.location ?? '',
      linkedInUrl: profile?.linkedInUrl ?? '',
      githubUrl: profile?.githubUrl ?? '',
      portfolioUrl: profile?.portfolioUrl ?? '',
    });
  }, [profile, reset]);

  return (
    <Card title="Profile details" subtitle="Keep your profile up to date for applications and documents." action={<span className="text-xs uppercase tracking-[0.3em] text-cyan-400">Sprint 1</span>}>
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">Full name</label>
            <input
              {...register('fullName', { required: 'Full name is required' })}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="Alex Morgan"
            />
            {errors.fullName && <p className="mt-1 text-sm text-rose-400">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">Professional title</label>
            <input
              {...register('professionalTitle')}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="Senior Frontend Engineer"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">Email</label>
            <input
              {...register('email', {
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
              })}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="alex@example.com"
            />
            {errors.email && <p className="mt-1 text-sm text-rose-400">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">Phone</label>
            <input
              {...register('phone', {
                pattern: { value: /^\+?[0-9\s()-]{7,20}$/, message: 'Enter a valid phone number' },
              })}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="+1 555 123 4567"
            />
            {errors.phone && <p className="mt-1 text-sm text-rose-400">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">Location</label>
            <input
              {...register('location')}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="Remote · Seattle, WA"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">Portfolio URL</label>
            <input
              {...register('portfolioUrl')}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="https://alex.dev"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">LinkedIn</label>
            <input
              {...register('linkedInUrl')}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="https://linkedin.com/in/alex"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">GitHub</label>
            <input
              {...register('githubUrl')}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
              placeholder="https://github.com/alex"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">Summary</label>
          <textarea
            {...register('summary')}
            rows={4}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-cyan-500"
            placeholder="Describe your experience and goals."
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : profile ? 'Update profile' : 'Create profile'}
          </Button>
          {onDelete && (
            <Button type="button" variant="secondary" onClick={onDelete}>
              Delete profile
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}

export default ProfileForm;
