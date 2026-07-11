namespace backend.Models;

/// <summary>
/// Represents a professional certification associated with a user profile.
/// </summary>
public class Certification : BaseEntity
{
    public Guid UserProfileId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Issuer { get; set; }
    public string? CredentialId { get; set; }
    public DateTime? IssueDate { get; set; }
    public DateTime? ExpirationDate { get; set; }
    public string? Url { get; set; }
    public string? FileName { get; set; }
    public string? StoredFileName { get; set; }
    public string? FilePath { get; set; }
    public string? ContentType { get; set; }
    public long? FileSizeBytes { get; set; }
    public string? Description { get; set; }

    public UserProfile? UserProfile { get; set; }
}
