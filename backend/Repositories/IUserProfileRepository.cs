using backend.Models;

namespace backend.Repositories;

/// <summary>
/// Repository contract for managing user profile persistence.
/// </summary>
public interface IUserProfileRepository
{
    /// <summary>
    /// Gets the single user profile record for the application context.
    /// </summary>
    Task<UserProfile?> GetSingleAsync(CancellationToken cancellationToken = default);

    /// <summary>
    /// Adds a new user profile record.
    /// </summary>
    Task<UserProfile> AddAsync(UserProfile profile, CancellationToken cancellationToken = default);

    /// <summary>
    /// Marks a user profile for update.
    /// </summary>
    Task UpdateAsync(UserProfile profile, CancellationToken cancellationToken = default);

    /// <summary>
    /// Marks a user profile for deletion.
    /// </summary>
    Task DeleteAsync(UserProfile profile, CancellationToken cancellationToken = default);

    /// <summary>
    /// Persists pending changes to the data store.
    /// </summary>
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
