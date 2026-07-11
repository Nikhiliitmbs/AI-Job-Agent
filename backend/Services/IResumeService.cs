using backend.DTOs;

namespace backend.Services;

/// <summary>
/// Service contract for resume operations.
/// </summary>
public interface IResumeService
{
    Task<ApiResponse<ResumeDto>> UploadResumeAsync(ResumeUploadRequest request, CancellationToken cancellationToken = default);
    Task<ApiResponse<IReadOnlyList<ResumeDto>>> GetResumesAsync(CancellationToken cancellationToken = default);
    Task<ApiResponse<bool>> DeleteResumeAsync(Guid id, CancellationToken cancellationToken = default);
    Task<ApiResponse<ResumeDto>> UpdateResumeAsync(Guid id, UpdateResumeRequest request, CancellationToken cancellationToken = default);
}
