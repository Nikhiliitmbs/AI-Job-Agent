using Microsoft.AspNetCore.Http;

namespace backend.DTOs;

/// <summary>
/// Represents a resume DTO used in API responses.
/// </summary>
public class ResumeDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string FileName { get; set; } = string.Empty;
    public string StoredFileName { get; set; } = string.Empty;
    public string FilePath { get; set; } = string.Empty;
    public string ContentType { get; set; } = string.Empty;
    public long FileSizeBytes { get; set; }
    public bool IsPrimary { get; set; }
    public string? Description { get; set; }
    public DateTime UploadedAtUtc { get; set; }
    public DateTime CreatedAtUtc { get; set; }
    public DateTime? UpdatedAtUtc { get; set; }
}

/// <summary>
/// Request model used to upload a resume file.
/// </summary>
public class ResumeUploadRequest
{
    public IFormFile? File { get; set; }
    public string? Title { get; set; }
    public string? Description { get; set; }
    public bool IsPrimary { get; set; }
}

/// <summary>
/// Request model used to update resume metadata.
/// </summary>
public class UpdateResumeRequest
{
    public string? Title { get; set; }
    public string? Description { get; set; }
    public bool? IsPrimary { get; set; }
}
