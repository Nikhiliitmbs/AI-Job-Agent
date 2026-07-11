using backend.Models;

namespace backend.Repositories;

public interface IHealthCheckRepository
{
    Task AddAsync(HealthCheckRecord entity, CancellationToken cancellationToken = default);
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
