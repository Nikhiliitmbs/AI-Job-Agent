namespace backend.DTOs;

/// <summary>
/// Represents a user profile DTO used in API responses.
/// </summary>
public class UserProfileDto
{
    public Guid Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string? ProfessionalTitle { get; set; }
    public string? Summary { get; set; }
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? Location { get; set; }
    public string? LinkedInUrl { get; set; }
    public string? GitHubUrl { get; set; }
    public string? PortfolioUrl { get; set; }
    public DateTime CreatedAtUtc { get; set; }
    public DateTime? UpdatedAtUtc { get; set; }
}

/// <summary>
/// Request model used to create a user profile.
/// </summary>
public class CreateUserProfileRequest
{
    public string FullName { get; set; } = string.Empty;
    public string? ProfessionalTitle { get; set; }
    public string? Summary { get; set; }
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? Location { get; set; }
    public string? LinkedInUrl { get; set; }
    public string? GitHubUrl { get; set; }
    public string? PortfolioUrl { get; set; }
}

/// <summary>
/// Request model used to update a user profile.
/// </summary>
public class UpdateUserProfileRequest
{
    public string? FullName { get; set; }
    public string? ProfessionalTitle { get; set; }
    public string? Summary { get; set; }
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? Location { get; set; }
    public string? LinkedInUrl { get; set; }
    public string? GitHubUrl { get; set; }
    public string? PortfolioUrl { get; set; }
}
