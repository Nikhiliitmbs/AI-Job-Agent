using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

/// <summary>
/// Entity Framework implementation of the user profile repository.
/// </summary>
public class UserProfileRepository : IUserProfileRepository
{
    private readonly AppDbContext _dbContext;

    public UserProfileRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<UserProfile?> GetSingleAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.UserProfiles
            .Include(x => x.Resumes)
            .Include(x => x.CoverLetters)
            .Include(x => x.Certifications)
            .AsNoTracking()
            .OrderBy(x => x.CreatedAtUtc)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<UserProfile> AddAsync(UserProfile profile, CancellationToken cancellationToken = default)
    {
        var entry = await _dbContext.UserProfiles.AddAsync(profile, cancellationToken);
        return entry.Entity;
    }

    public Task UpdateAsync(UserProfile profile, CancellationToken cancellationToken = default)
    {
        _dbContext.UserProfiles.Update(profile);
        return Task.CompletedTask;
    }

    public Task DeleteAsync(UserProfile profile, CancellationToken cancellationToken = default)
    {
        _dbContext.UserProfiles.Remove(profile);
        return Task.CompletedTask;
    }

    public async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.SaveChangesAsync(cancellationToken);
    }
}
