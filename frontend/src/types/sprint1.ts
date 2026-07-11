export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  statusCode: number;
  timestampUtc: string;
}

export interface UserProfileDto {
  id: string;
  fullName: string;
  professionalTitle?: string | null;
  summary?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  linkedInUrl?: string | null;
  githubUrl?: string | null;
  portfolioUrl?: string | null;
  createdAtUtc: string;
  updatedAtUtc?: string | null;
}

export interface CreateUserProfileRequest {
  fullName: string;
  professionalTitle?: string | null;
  summary?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  linkedInUrl?: string | null;
  githubUrl?: string | null;
  portfolioUrl?: string | null;
}

export interface UpdateUserProfileRequest {
  fullName?: string | null;
  professionalTitle?: string | null;
  summary?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  linkedInUrl?: string | null;
  githubUrl?: string | null;
  portfolioUrl?: string | null;
}

export interface ResumeDto {
  id: string;
  title: string;
  fileName: string;
  storedFileName: string;
  filePath: string;
  contentType: string;
  fileSizeBytes: number;
  isPrimary: boolean;
  description?: string | null;
  uploadedAtUtc: string;
  createdAtUtc: string;
  updatedAtUtc?: string | null;
}

export interface ResumeUploadRequest {
  file: File;
  title?: string;
  description?: string;
  isPrimary?: boolean;
}

export interface UpdateResumeRequest {
  title?: string | null;
  description?: string | null;
  isPrimary?: boolean | null;
}
