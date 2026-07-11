using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

/// <summary>
/// Handles profile management endpoints.
/// </summary>
[ApiController]
[Route("api/profile")]
public class ProfileController : ControllerBase
{
    private readonly IUserProfileService _profileService;

    public ProfileController(IUserProfileService profileService)
    {
        _profileService = profileService;
    }

    /// <summary>
    /// Retrieves the current user's profile.
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<ApiResponse<UserProfileDto>>> GetProfile(CancellationToken cancellationToken)
    {
        var response = await _profileService.GetProfileAsync(cancellationToken);
        return StatusCode(response.StatusCode, response);
    }

    /// <summary>
    /// Creates a new user profile.
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<ApiResponse<UserProfileDto>>> CreateProfile([FromBody] CreateUserProfileRequest request, CancellationToken cancellationToken)
    {
        var response = await _profileService.CreateProfileAsync(request, cancellationToken);
        return StatusCode(response.StatusCode, response);
    }

    /// <summary>
    /// Updates the current user's profile.
    /// </summary>
    [HttpPut]
    public async Task<ActionResult<ApiResponse<UserProfileDto>>> UpdateProfile([FromBody] UpdateUserProfileRequest request, CancellationToken cancellationToken)
    {
        var response = await _profileService.UpdateProfileAsync(request, cancellationToken);
        return StatusCode(response.StatusCode, response);
    }

    /// <summary>
    /// Deletes the current user's profile.
    /// </summary>
    [HttpDelete]
    public async Task<ActionResult<ApiResponse<bool>>> DeleteProfile(CancellationToken cancellationToken)
    {
        var response = await _profileService.DeleteProfileAsync(cancellationToken);
        return StatusCode(response.StatusCode, response);
    }
}
