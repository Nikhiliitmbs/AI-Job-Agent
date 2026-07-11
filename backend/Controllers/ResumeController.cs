using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

/// <summary>
/// Handles resume management endpoints.
/// </summary>
[ApiController]
[Route("api/resume")]
public class ResumeController : ControllerBase
{
    private readonly IResumeService _resumeService;

    public ResumeController(IResumeService resumeService)
    {
        _resumeService = resumeService;
    }

    /// <summary>
    /// Uploads a new resume document.
    /// </summary>
    [HttpPost("upload")]
    public async Task<ActionResult<ApiResponse<ResumeDto>>> UploadResume([FromForm] ResumeUploadRequest request, CancellationToken cancellationToken)
    {
        var response = await _resumeService.UploadResumeAsync(request, cancellationToken);
        return StatusCode(response.StatusCode, response);
    }

    /// <summary>
    /// Retrieves all resumes for the current user.
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ResumeDto>>>> GetResumes(CancellationToken cancellationToken)
    {
        var response = await _resumeService.GetResumesAsync(cancellationToken);
        return StatusCode(response.StatusCode, response);
    }

    /// <summary>
    /// Deletes a specific resume document.
    /// </summary>
    [HttpDelete("{id:guid}")]
    public async Task<ActionResult<ApiResponse<bool>>> DeleteResume(Guid id, CancellationToken cancellationToken)
    {
        var response = await _resumeService.DeleteResumeAsync(id, cancellationToken);
        return StatusCode(response.StatusCode, response);
    }

    /// <summary>
    /// Updates the metadata for a specific resume document.
    /// </summary>
    [HttpPut("{id:guid}")]
    public async Task<ActionResult<ApiResponse<ResumeDto>>> UpdateResume(Guid id, [FromBody] UpdateResumeRequest request, CancellationToken cancellationToken)
    {
        var response = await _resumeService.UpdateResumeAsync(id, request, cancellationToken);
        return StatusCode(response.StatusCode, response);
    }
}
