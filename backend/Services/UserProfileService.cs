using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services;

/// <summary>
/// Application service responsible for profile use cases.
/// </summary>
public class UserProfileService : IUserProfileService
{
    private readonly IUserProfileRepository _profileRepository;

    public UserProfileService(IUserProfileRepository profileRepository)
    {
        _profileRepository = profileRepository;
    }

    public async Task<ApiResponse<UserProfileDto>> GetProfileAsync(CancellationToken cancellationToken = default)
    {
        var profile = await _profileRepository.GetSingleAsync(cancellationToken);
        if (profile is null)
        {
            return ApiResponse<UserProfileDto>.Create(null, "No profile found.", 404, false);
        }

        return ApiResponse<UserProfileDto>.Create(MapToDto(profile), "Profile retrieved successfully.");
    }

    public async Task<ApiResponse<UserProfileDto>> CreateProfileAsync(CreateUserProfileRequest request, CancellationToken cancellationToken = default)
    {
        var existing = await _profileRepository.GetSingleAsync(cancellationToken);
        if (existing is not null)
        {
            return ApiResponse<UserProfileDto>.Create(null, "A profile already exists.", 409, false);
        }

        var profile = new UserProfile
        {
            FullName = request.FullName,
            ProfessionalTitle = request.ProfessionalTitle,
            Summary = request.Summary,
            Email = request.Email,
            Phone = request.Phone,
            Location = request.Location,
            LinkedInUrl = request.LinkedInUrl,
            GitHubUrl = request.GitHubUrl,
            PortfolioUrl = request.PortfolioUrl
        };

        await _profileRepository.AddAsync(profile, cancellationToken);
        await _profileRepository.SaveChangesAsync(cancellationToken);

        return ApiResponse<UserProfileDto>.Create(MapToDto(profile), "Profile created successfully.", 201);
    }

    public async Task<ApiResponse<UserProfileDto>> UpdateProfileAsync(UpdateUserProfileRequest request, CancellationToken cancellationToken = default)
    {
        var profile = await _profileRepository.GetSingleAsync(cancellationToken);
        if (profile is null)
        {
            return ApiResponse<UserProfileDto>.Create(null, "No profile found to update.", 404, false);
        }

        if (!string.IsNullOrWhiteSpace(request.FullName))
        {
            profile.FullName = request.FullName;
        }

        profile.ProfessionalTitle = request.ProfessionalTitle ?? profile.ProfessionalTitle;
        profile.Summary = request.Summary ?? profile.Summary;
        profile.Email = request.Email ?? profile.Email;
        profile.Phone = request.Phone ?? profile.Phone;
        profile.Location = request.Location ?? profile.Location;
        profile.LinkedInUrl = request.LinkedInUrl ?? profile.LinkedInUrl;
        profile.GitHubUrl = request.GitHubUrl ?? profile.GitHubUrl;
        profile.PortfolioUrl = request.PortfolioUrl ?? profile.PortfolioUrl;
        profile.UpdatedAtUtc = DateTime.UtcNow;

        await _profileRepository.UpdateAsync(profile, cancellationToken);
        await _profileRepository.SaveChangesAsync(cancellationToken);

        return ApiResponse<UserProfileDto>.Create(MapToDto(profile), "Profile updated successfully.");
    }

    public async Task<ApiResponse<bool>> DeleteProfileAsync(CancellationToken cancellationToken = default)
    {
        var profile = await _profileRepository.GetSingleAsync(cancellationToken);
        if (profile is null)
        {
            return ApiResponse<bool>.Create(false, "No profile found to delete.", 404, false);
        }

        await _profileRepository.DeleteAsync(profile, cancellationToken);
        await _profileRepository.SaveChangesAsync(cancellationToken);

        return ApiResponse<bool>.Create(true, "Profile deleted successfully.");
    }

    private static UserProfileDto MapToDto(UserProfile profile)
    {
        return new UserProfileDto
        {
            Id = profile.Id,
            FullName = profile.FullName,
            ProfessionalTitle = profile.ProfessionalTitle,
            Summary = profile.Summary,
            Email = profile.Email,
            Phone = profile.Phone,
            Location = profile.Location,
            LinkedInUrl = profile.LinkedInUrl,
            GitHubUrl = profile.GitHubUrl,
            PortfolioUrl = profile.PortfolioUrl,
            CreatedAtUtc = profile.CreatedAtUtc,
            UpdatedAtUtc = profile.UpdatedAtUtc
        };
    }
}
