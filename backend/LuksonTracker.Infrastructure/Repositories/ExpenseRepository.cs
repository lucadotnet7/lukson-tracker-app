using LuksonTracker.Infrastructure.Data;
using LuksonTracker.Infrastructure.Repositories.Interfaces;
using LuksonTracker.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace LuksonTracker.Infrastructure.Repositories;

public class ExpenseRepository(LuksonDbContext db) : IExpenseRepository
{
    public Task<List<Expense>> GetAllByBudgetIdAsync(Guid budgetId) =>
        db.Expenses
          .Where(e => e.BudgetId == budgetId)
          .OrderByDescending(e => e.Date)
          .ToListAsync();

    public Task<Expense?> GetByIdAsync(Guid id) =>
        db.Expenses.Include(e => e.Budget).FirstOrDefaultAsync(e => e.Id == id);

    public async Task AddAsync(Expense expense)
    {
        db.Expenses.Add(expense);
        await db.SaveChangesAsync();
    }

    public async Task UpdateAsync(Expense expense)
    {
        db.Expenses.Update(expense);
        await db.SaveChangesAsync();
    }

    public async Task DeleteAsync(Expense expense)
    {
        db.Expenses.Remove(expense);
        await db.SaveChangesAsync();
    }
}
