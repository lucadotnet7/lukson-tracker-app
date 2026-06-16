using LuksonTracker.Model.Entities;

namespace LuksonTracker.Infrastructure.Repositories.Interfaces;

public interface IExpenseRepository
{
    Task<List<Expense>> GetAllByBudgetIdAsync(Guid budgetId);
    Task<Expense?> GetByIdAsync(Guid id);
    Task AddAsync(Expense expense);
    Task UpdateAsync(Expense expense);
    Task DeleteAsync(Expense expense);
}
