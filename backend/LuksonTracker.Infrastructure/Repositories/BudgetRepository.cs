using LuksonTracker.Infrastructure.Data;
using LuksonTracker.Infrastructure.Repositories.Interfaces;
using LuksonTracker.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace LuksonTracker.Infrastructure.Repositories;

public class BudgetRepository(LuksonDbContext db) : IBudgetRepository
{
    public Task<List<Budget>> GetAllByUserIdAsync(Guid userId) =>
        db.Budgets
          .Where(b => b.UserId == userId)
          .OrderByDescending(b => b.CreatedAt)
          .ToListAsync();

    public Task<Budget?> GetByIdAsync(Guid id) =>
        db.Budgets.FirstOrDefaultAsync(b => b.Id == id);

    public async Task AddAsync(Budget budget)
    {
        db.Budgets.Add(budget);
        await db.SaveChangesAsync();
    }

    public async Task UpdateAsync(Budget budget)
    {
        db.Budgets.Update(budget);
        await db.SaveChangesAsync();
    }

    public async Task DeleteAsync(Budget budget)
    {
        db.Budgets.Remove(budget);
        await db.SaveChangesAsync();
    }
}
