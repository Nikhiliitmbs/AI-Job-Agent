using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services;

public class HealthService : IHealthService
{
    private readonly IHealthCheckRepository _healthCheckRepository;
    private readonly IConfiguration _configuration;

    public HealthService(IHealthCheckRepository healthCheckRepository, IConfiguration configuration)
    {
        _healthCheckRepository = healthCheckRepository;
        _configuration = configuration;
    }

    public async Task<HealthResponse> GetHealthAsync(CancellationToken cancellationToken = default)
    {
        var record = new HealthCheckRecord
        {
            Status = "Healthy",
            CheckedAtUtc = DateTime.UtcNow
        };

        await _healthCheckRepository.AddAsync(record, cancellationToken);
        await _healthCheckRepository.SaveChangesAsync(cancellationToken);

        return new HealthResponse
        {
            Status = record.Status,
            Version = _configuration["AppSettings:Version"] ?? "1.0.0",
            Timestamp = DateTimeOffset.UtcNow
        };
    }
}
