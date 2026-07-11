using backend.Data;
using backend.Models;

namespace backend.Repositories;

public class HealthCheckRepository : IHealthCheckRepository
{
    private readonly AppDbContext _dbContext;

    public HealthCheckRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task AddAsync(HealthCheckRecord entity, CancellationToken cancellationToken = default)
    {
        await _dbContext.HealthChecks.AddAsync(entity, cancellationToken);
    }

    public async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.SaveChangesAsync(cancellationToken);
    }
}
