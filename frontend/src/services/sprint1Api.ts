import axios from 'axios';
import { apiClient } from './api';
import type { ApiResponse, CreateUserProfileRequest, ResumeDto, ResumeUploadRequest, UpdateResumeRequest, UpdateUserProfileRequest, UserProfileDto } from '../types/sprint1';

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data as { message?: string } | undefined;
    return detail?.message ?? error.message;
  }

  return 'Something went wrong.';
};

export const sprint1Api = {
  async getProfile() {
    const response = await apiClient.get<ApiResponse<UserProfileDto>>('/api/profile');
    return response.data;
  },

  async createProfile(payload: CreateUserProfileRequest) {
    const response = await apiClient.post<ApiResponse<UserProfileDto>>('/api/profile', payload);
    return response.data;
  },

  async updateProfile(payload: UpdateUserProfileRequest) {
    const response = await apiClient.put<ApiResponse<UserProfileDto>>('/api/profile', payload);
    return response.data;
  },

  async deleteProfile() {
    const response = await apiClient.delete<ApiResponse<boolean>>('/api/profile');
    return response.data;
  },

  async uploadResume(payload: ResumeUploadRequest) {
    const formData = new FormData();
    formData.append('file', payload.file);
    if (payload.title) formData.append('title', payload.title);
    if (payload.description) formData.append('description', payload.description);
    formData.append('isPrimary', String(payload.isPrimary ?? false));

    const response = await apiClient.post<ApiResponse<ResumeDto>>('/api/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  async getResumes() {
    const response = await apiClient.get<ApiResponse<ResumeDto[]>>('/api/resume');
    return response.data;
  },

  async deleteResume(id: string) {
    const response = await apiClient.delete<ApiResponse<boolean>>(`/api/resume/${id}`);
    return response.data;
  },

  async updateResume(id: string, payload: UpdateResumeRequest) {
    const response = await apiClient.put<ApiResponse<ResumeDto>>(`/api/resume/${id}`, payload);
    return response.data;
  },

  getErrorMessage,
};
