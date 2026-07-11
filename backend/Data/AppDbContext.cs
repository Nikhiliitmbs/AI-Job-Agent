using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<HealthCheckRecord> HealthChecks => Set<HealthCheckRecord>();
    public DbSet<UserProfile> UserProfiles => Set<UserProfile>();
    public DbSet<Resume> Resumes => Set<Resume>();
    public DbSet<CoverLetter> CoverLetters => Set<CoverLetter>();
    public DbSet<Certification> Certifications => Set<Certification>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<HealthCheckRecord>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Status).IsRequired().HasMaxLength(50);
            entity.Property(x => x.CheckedAtUtc).IsRequired();
        });

        modelBuilder.Entity<UserProfile>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.FullName).IsRequired().HasMaxLength(200);
            entity.Property(x => x.ProfessionalTitle).HasMaxLength(200);
            entity.Property(x => x.Email).HasMaxLength(256);
            entity.Property(x => x.Phone).HasMaxLength(50);
            entity.Property(x => x.Location).HasMaxLength(200);
            entity.Property(x => x.LinkedInUrl).HasMaxLength(500);
            entity.Property(x => x.GitHubUrl).HasMaxLength(500);
            entity.Property(x => x.PortfolioUrl).HasMaxLength(500);
        });

        modelBuilder.Entity<Resume>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Title).IsRequired().HasMaxLength(200);
            entity.Property(x => x.FileName).IsRequired().HasMaxLength(300);
            entity.Property(x => x.StoredFileName).IsRequired().HasMaxLength(300);
            entity.Property(x => x.FilePath).IsRequired().HasMaxLength(1000);
            entity.Property(x => x.ContentType).IsRequired().HasMaxLength(200);
            entity.Property(x => x.Description).HasMaxLength(1000);
            entity.HasOne(x => x.UserProfile)
                .WithMany(x => x.Resumes)
                .HasForeignKey(x => x.UserProfileId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<CoverLetter>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Title).IsRequired().HasMaxLength(200);
            entity.Property(x => x.FileName).IsRequired().HasMaxLength(300);
            entity.Property(x => x.StoredFileName).IsRequired().HasMaxLength(300);
            entity.Property(x => x.FilePath).IsRequired().HasMaxLength(1000);
            entity.Property(x => x.ContentType).IsRequired().HasMaxLength(200);
            entity.Property(x => x.Description).HasMaxLength(1000);
            entity.HasOne(x => x.UserProfile)
                .WithMany(x => x.CoverLetters)
                .HasForeignKey(x => x.UserProfileId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Certification>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Name).IsRequired().HasMaxLength(200);
            entity.Property(x => x.Issuer).HasMaxLength(200);
            entity.Property(x => x.CredentialId).HasMaxLength(200);
            entity.Property(x => x.Url).HasMaxLength(500);
            entity.Property(x => x.FileName).HasMaxLength(300);
            entity.Property(x => x.StoredFileName).HasMaxLength(300);
            entity.Property(x => x.FilePath).HasMaxLength(1000);
            entity.Property(x => x.ContentType).HasMaxLength(200);
            entity.Property(x => x.Description).HasMaxLength(1000);
            entity.HasOne(x => x.UserProfile)
                .WithMany(x => x.Certifications)
                .HasForeignKey(x => x.UserProfileId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        base.OnModelCreating(modelBuilder);
    }
}
