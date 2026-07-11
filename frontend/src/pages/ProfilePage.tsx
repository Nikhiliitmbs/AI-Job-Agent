import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileForm from '../components/sprint1/ProfileForm';
import ResumeUploader from '../components/sprint1/ResumeUploader';
import DocumentCard from '../components/sprint1/DocumentCard';
import DeleteDialog from '../components/sprint1/DeleteDialog';
import ReplaceDialog from '../components/sprint1/ReplaceDialog';
import PreviewDialog from '../components/sprint1/PreviewDialog';
import PageHeader from '../components/ui/PageHeader';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Toast from '../components/ui/Toast';
import { sprint1Api } from '../services/sprint1Api';
import { useSprint1Store } from '../store/useSprint1Store';
import type { CreateUserProfileRequest, ResumeDto, UpdateUserProfileRequest } from '../types/sprint1';

function ProfilePage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { message, visible, hideToast, showToast } = useSprint1Store();
  const [deleteTarget, setDeleteTarget] = useState<ResumeDto | null>(null);
  const [replaceTarget, setReplaceTarget] = useState<ResumeDto | null>(null);
  const [previewTarget, setPreviewTarget] = useState<ResumeDto | null>(null);

  const { data: profileResponse, isLoading: isProfileLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: sprint1Api.getProfile,
  });

  const { data: resumesResponse, isLoading: isResumesLoading } = useQuery({
    queryKey: ['resumes'],
    queryFn: sprint1Api.getResumes,
  });

  const profile = profileResponse?.data ?? null;
  const resumes = resumesResponse?.data ?? [];

  const createProfileMutation = useMutation({
    mutationFn: sprint1Api.createProfile,
    onSuccess: (response) => {
      queryClient.setQueryData(['profile'], response);
      showToast(response.message || 'Profile created');
    },
    onError: (error) => {
      showToast(sprint1Api.getErrorMessage(error));
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: sprint1Api.updateProfile,
    onSuccess: (response) => {
      queryClient.setQueryData(['profile'], response);
      showToast(response.message || 'Profile updated');
    },
    onError: (error) => {
      showToast(sprint1Api.getErrorMessage(error));
    },
  });

  const deleteProfileMutation = useMutation({
    mutationFn: sprint1Api.deleteProfile,
    onSuccess: (response) => {
      queryClient.setQueryData(['profile'], response);
      showToast(response.message || 'Profile deleted');
      navigate('/resume-library');
    },
    onError: (error) => {
      showToast(sprint1Api.getErrorMessage(error));
    },
  });

  const uploadMutation = useMutation({
    mutationFn: sprint1Api.uploadResume,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      showToast(response.message || 'Resume uploaded');
    },
    onError: (error) => {
      showToast(sprint1Api.getErrorMessage(error));
    },
  });

  const deleteResumeMutation = useMutation({
    mutationFn: sprint1Api.deleteResume,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      showToast(response.message || 'Resume deleted');
      setDeleteTarget(null);
    },
    onError: (error) => {
      showToast(sprint1Api.getErrorMessage(error));
    },
  });

  const handleProfileSubmit = (payload: CreateUserProfileRequest | UpdateUserProfileRequest) => {
    if (profile) {
      updateProfileMutation.mutate(payload as UpdateUserProfileRequest);
      return;
    }
    createProfileMutation.mutate(payload as CreateUserProfileRequest);
  };

  const handleUpload = (payload: { file: File; title?: string; description?: string; isPrimary?: boolean }) => {
    uploadMutation.mutate(payload);
  };

  const handleDeleteResume = (id: string) => {
    const doc = resumes.find((item) => item.id === id) ?? null;
    setDeleteTarget(doc);
  };

  const handleConfirmDeleteResume = () => {
    if (!deleteTarget) return;
    deleteResumeMutation.mutate(deleteTarget.id);
  };

  const handleReplaceResume = (document: ResumeDto) => {
    setReplaceTarget(document);
  };

  const handlePreview = (document: ResumeDto) => {
    setPreviewTarget(document);
  };

  const emptyState = useMemo(() => !profile && !isProfileLoading, [profile, isProfileLoading]);

  if (isProfileLoading || isResumesLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Resume Library"
        description="Manage your professional profile and upload resume versions for future applications."
        badge="Sprint 1"
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <ProfileForm
          profile={profile}
          isSubmitting={createProfileMutation.isPending || updateProfileMutation.isPending}
          onSubmit={handleProfileSubmit}
          onDelete={profile ? () => deleteProfileMutation.mutate() : undefined}
        />

        <ResumeUploader isUploading={uploadMutation.isPending} onUpload={handleUpload} />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-[var(--text)]">Resume library</h3>
          <span className="text-sm text-[var(--muted)]">{resumes.length} document(s)</span>
        </div>

        {emptyState ? (
          <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)]/70 p-10 text-center text-[var(--muted)]">
            Create a profile first to upload and manage documents.
          </div>
        ) : resumes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)]/70 p-10 text-center text-[var(--muted)]">
            No resumes uploaded yet.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {resumes.map((document) => (
              <DocumentCard key={document.id} document={document} onDelete={handleDeleteResume} onReplace={handleReplaceResume} onPreview={handlePreview} />
            ))}
          </div>
        )}
      </div>

      <DeleteDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDeleteResume}
        title="Delete resume"
        description="This will remove the selected resume from your library and delete the uploaded file."
      />

      <ReplaceDialog open={Boolean(replaceTarget)} onClose={() => setReplaceTarget(null)} onConfirm={(file) => { if (!replaceTarget) return; void file; }} />
      <PreviewDialog open={Boolean(previewTarget)} onClose={() => setPreviewTarget(null)} document={previewTarget} />
      <Toast message={message ?? ''} visible={visible} onClose={hideToast} />
    </div>
  );
}

export default ProfilePage;
