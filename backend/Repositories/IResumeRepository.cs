using backend.Models;

namespace backend.Repositories;

/// <summary>
/// Repository contract for managing resume persistence.
/// </summary>
public interface IResumeRepository
{
    Task<Resume?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Resume>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Resume> AddAsync(Resume resume, CancellationToken cancellationToken = default);
    Task UpdateAsync(Resume resume, CancellationToken cancellationToken = default);
    Task DeleteAsync(Resume resume, CancellationToken cancellationToken = default);
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
