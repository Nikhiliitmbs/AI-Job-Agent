namespace backend.Models;

public class HealthCheckRecord : BaseEntity
{
    public string Status { get; set; } = "Healthy";
    public DateTime CheckedAtUtc { get; set; } = DateTime.UtcNow;
}
