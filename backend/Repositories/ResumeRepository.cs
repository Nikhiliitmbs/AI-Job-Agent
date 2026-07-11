using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

/// <summary>
/// Entity Framework implementation of the resume repository.
/// </summary>
public class ResumeRepository : IResumeRepository
{
    private readonly AppDbContext _dbContext;

    public ResumeRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<Resume?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _dbContext.Resumes.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<IReadOnlyList<Resume>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.Resumes.AsNoTracking().OrderByDescending(x => x.UploadedAtUtc).ToListAsync(cancellationToken);
    }

    public async Task<Resume> AddAsync(Resume resume, CancellationToken cancellationToken = default)
    {
        var entry = await _dbContext.Resumes.AddAsync(resume, cancellationToken);
        return entry.Entity;
    }

    public Task UpdateAsync(Resume resume, CancellationToken cancellationToken = default)
    {
        _dbContext.Resumes.Update(resume);
        return Task.CompletedTask;
    }

    public Task DeleteAsync(Resume resume, CancellationToken cancellationToken = default)
    {
        _dbContext.Resumes.Remove(resume);
        return Task.CompletedTask;
    }

    public async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.SaveChangesAsync(cancellationToken);
    }
}
