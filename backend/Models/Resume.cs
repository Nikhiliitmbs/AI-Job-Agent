namespace backend.Models;

/// <summary>
/// Represents an uploaded resume document for a user profile.
/// </summary>
public class Resume : BaseEntity
{
    public Guid UserProfileId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string FileName { get; set; } = string.Empty;
    public string StoredFileName { get; set; } = string.Empty;
    public string FilePath { get; set; } = string.Empty;
    public string ContentType { get; set; } = string.Empty;
    public long FileSizeBytes { get; set; }
    public bool IsPrimary { get; set; }
    public string? Description { get; set; }
    public DateTime UploadedAtUtc { get; set; } = DateTime.UtcNow;

    public UserProfile? UserProfile { get; set; }
}
