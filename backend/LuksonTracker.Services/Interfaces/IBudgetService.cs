using LuksonTracker.Model.DTOs.Budget;

namespace LuksonTracker.Services.Interfaces;

public interface IBudgetService
{
    Task<List<BudgetResponse>> GetAllAsync(Guid userId);
    Task<BudgetResponse> GetByIdAsync(Guid id, Guid userId);
    Task<BudgetResponse> CreateAsync(CreateBudgetRequest dto, Guid userId);
    Task<BudgetResponse> UpdateAsync(Guid id, UpdateBudgetRequest dto, Guid userId);
    Task DeleteAsync(Guid id, Guid userId);
}
