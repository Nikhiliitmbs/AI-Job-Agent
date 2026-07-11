using backend.DTOs;
using backend.Models;
using backend.Repositories;
using Microsoft.AspNetCore.Hosting;

namespace backend.Services;

/// <summary>
/// Application service responsible for resume document use cases.
/// </summary>
public class ResumeService : IResumeService
{
    private const long MaxFileSizeBytes = 10 * 1024 * 1024;
    private static readonly string[] AllowedContentTypes = { "application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
    private static readonly string[] AllowedExtensions = { ".pdf", ".docx" };

    private readonly IResumeRepository _resumeRepository;
    private readonly IUserProfileRepository _profileRepository;
    private readonly IWebHostEnvironment _environment;

    public ResumeService(IResumeRepository resumeRepository, IUserProfileRepository profileRepository, IWebHostEnvironment environment)
    {
        _resumeRepository = resumeRepository;
        _profileRepository = profileRepository;
        _environment = environment;
    }

    public async Task<ApiResponse<ResumeDto>> UploadResumeAsync(ResumeUploadRequest request, CancellationToken cancellationToken = default)
    {
        if (request.File is null || request.File.Length == 0)
        {
            return ApiResponse<ResumeDto>.Create(null, "A resume file is required.", 400, false);
        }

        if (request.File.Length > MaxFileSizeBytes)
        {
            return ApiResponse<ResumeDto>.Create(null, "File size must be 10MB or less.", 400, false);
        }

        var extension = Path.GetExtension(request.File.FileName).ToLowerInvariant();
        if (!AllowedExtensions.Contains(extension))
        {
            return ApiResponse<ResumeDto>.Create(null, "Only PDF and DOCX files are supported.", 400, false);
        }

        if (!AllowedContentTypes.Contains(request.File.ContentType.ToLowerInvariant()))
        {
            return ApiResponse<ResumeDto>.Create(null, "Only PDF and DOCX files are supported.", 400, false);
        }

        var profile = await _profileRepository.GetSingleAsync(cancellationToken);
        if (profile is null)
        {
            return ApiResponse<ResumeDto>.Create(null, "A profile must exist before uploading a resume.", 404, false);
        }

        var uploadsRoot = Path.Combine(_environment.ContentRootPath, "Uploads", "Resume");
        Directory.CreateDirectory(uploadsRoot);

        var storedFileName = $"{Guid.NewGuid():N}{extension}";
        var filePath = Path.Combine(uploadsRoot, storedFileName);

        await using (var stream = new FileStream(filePath, FileMode.Create, FileAccess.Write))
        {
            await request.File.CopyToAsync(stream, cancellationToken);
        }

        var resume = new Resume
        {
            UserProfileId = profile.Id,
            Title = string.IsNullOrWhiteSpace(request.Title) ? Path.GetFileNameWithoutExtension(request.File.FileName) : request.Title,
            FileName = request.File.FileName,
            StoredFileName = storedFileName,
            FilePath = filePath,
            ContentType = request.File.ContentType,
            FileSizeBytes = request.File.Length,
            IsPrimary = request.IsPrimary,
            Description = request.Description,
            UploadedAtUtc = DateTime.UtcNow
        };

        await _resumeRepository.AddAsync(resume, cancellationToken);
        await _resumeRepository.SaveChangesAsync(cancellationToken);

        return ApiResponse<ResumeDto>.Create(MapToDto(resume), "Resume uploaded successfully.", 201);
    }

    public async Task<ApiResponse<IReadOnlyList<ResumeDto>>> GetResumesAsync(CancellationToken cancellationToken = default)
    {
        var resumes = await _resumeRepository.GetAllAsync(cancellationToken);
        return ApiResponse<IReadOnlyList<ResumeDto>>.Create(resumes.Select(MapToDto).ToList(), "Resumes retrieved successfully.");
    }

    public async Task<ApiResponse<bool>> DeleteResumeAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var resume = await _resumeRepository.GetByIdAsync(id, cancellationToken);
        if (resume is null)
        {
            return ApiResponse<bool>.Create(false, "Resume not found.", 404, false);
        }

        if (File.Exists(resume.FilePath))
        {
            File.Delete(resume.FilePath);
        }

        await _resumeRepository.DeleteAsync(resume, cancellationToken);
        await _resumeRepository.SaveChangesAsync(cancellationToken);

        return ApiResponse<bool>.Create(true, "Resume deleted successfully.");
    }

    public async Task<ApiResponse<ResumeDto>> UpdateResumeAsync(Guid id, UpdateResumeRequest request, CancellationToken cancellationToken = default)
    {
        var resume = await _resumeRepository.GetByIdAsync(id, cancellationToken);
        if (resume is null)
        {
            return ApiResponse<ResumeDto>.Create(null, "Resume not found.", 404, false);
        }

        if (request.Title is not null)
        {
            resume.Title = request.Title;
        }

        if (request.Description is not null)
        {
            resume.Description = request.Description;
        }

        if (request.IsPrimary.HasValue)
        {
            resume.IsPrimary = request.IsPrimary.Value;
        }

        resume.UpdatedAtUtc = DateTime.UtcNow;

        await _resumeRepository.UpdateAsync(resume, cancellationToken);
        await _resumeRepository.SaveChangesAsync(cancellationToken);

        return ApiResponse<ResumeDto>.Create(MapToDto(resume), "Resume updated successfully.");
    }

    private static ResumeDto MapToDto(Resume resume)
    {
        return new ResumeDto
        {
            Id = resume.Id,
            Title = resume.Title,
            FileName = resume.FileName,
            StoredFileName = resume.StoredFileName,
            FilePath = resume.FilePath,
            ContentType = resume.ContentType,
            FileSizeBytes = resume.FileSizeBytes,
            IsPrimary = resume.IsPrimary,
            Description = resume.Description,
            UploadedAtUtc = resume.UploadedAtUtc,
            CreatedAtUtc = resume.CreatedAtUtc,
            UpdatedAtUtc = resume.UpdatedAtUtc
        };
    }
}
