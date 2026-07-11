using backend.DTOs;

namespace backend.Services;

/// <summary>
/// Service contract for profile operations.
/// </summary>
public interface IUserProfileService
{
    Task<ApiResponse<UserProfileDto>> GetProfileAsync(CancellationToken cancellationToken = default);
    Task<ApiResponse<UserProfileDto>> CreateProfileAsync(CreateUserProfileRequest request, CancellationToken cancellationToken = default);
    Task<ApiResponse<UserProfileDto>> UpdateProfileAsync(UpdateUserProfileRequest request, CancellationToken cancellationToken = default);
    Task<ApiResponse<bool>> DeleteProfileAsync(CancellationToken cancellationToken = default);
}
