using LuksonTracker.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace LuksonTracker.Infrastructure.Data;

public class LuksonDbContext(DbContextOptions<LuksonDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Budget> Budgets => Set<Budget>();
    public DbSet<Expense> Expenses => Set<Expense>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(u => u.Id);
            entity.HasIndex(u => u.Email).IsUnique();
            entity.Property(u => u.Email).IsRequired();
            entity.Property(u => u.PasswordHash).IsRequired();
        });

        modelBuilder.Entity<Budget>(entity =>
        {
            entity.HasKey(b => b.Id);
            entity.Property(b => b.Name).IsRequired();
            entity.Property(b => b.Amount).HasColumnType("numeric(12,2)");
            entity.Property(b => b.Currency)
                  .IsRequired()
                  .HasConversion<string>()
                  .HasDefaultValue(ECurrency.ARS);
            entity.HasOne(b => b.User)
                  .WithMany(u => u.Budgets)
                  .HasForeignKey(b => b.UserId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Expense>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Description).IsRequired();
            entity.Property(e => e.Amount).HasColumnType("numeric(12,2)");
            entity.HasOne(e => e.Budget)
                  .WithMany(b => b.Expenses)
                  .HasForeignKey(e => e.BudgetId)
                  .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
