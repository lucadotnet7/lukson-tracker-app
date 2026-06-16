using LuksonTracker.Model.DTOs.Expense;

namespace LuksonTracker.Services.Interfaces;

public interface IExpenseService
{
    Task<List<ExpenseResponse>> GetAllAsync(Guid budgetId, Guid userId);
    Task<ExpenseResponse> CreateAsync(Guid budgetId, CreateExpenseRequest dto, Guid userId);
    Task<ExpenseResponse> UpdateAsync(Guid id, UpdateExpenseRequest dto, Guid userId);
    Task DeleteAsync(Guid id, Guid userId);
}
