using LuksonTracker.Infrastructure.Repositories.Interfaces;
using LuksonTracker.Model.DTOs.Budget;
using LuksonTracker.Model.Entities;
using LuksonTracker.Services.Interfaces;

namespace LuksonTracker.Services;

public class BudgetService(IBudgetRepository budgetRepository) : IBudgetService
{
    public async Task<List<BudgetResponse>> GetAllAsync(Guid userId)
    {
        var budgets = await budgetRepository.GetAllByUserIdAsync(userId);
        return budgets.Select(ToResponse).ToList();
    }

    public async Task<BudgetResponse> GetByIdAsync(Guid id, Guid userId)
    {
        var budget = await GetOwnedOrThrowAsync(id, userId);
        return ToResponse(budget);
    }

    public async Task<BudgetResponse> CreateAsync(CreateBudgetRequest dto, Guid userId)
    {
        var budget = new Budget
        {
            UserId = userId,
            Name = dto.Name,
            Amount = dto.Amount,
            Currency = dto.Currency
        };

        await budgetRepository.AddAsync(budget);
        return ToResponse(budget);
    }

    public async Task<BudgetResponse> UpdateAsync(Guid id, UpdateBudgetRequest dto, Guid userId)
    {
        var budget = await GetOwnedOrThrowAsync(id, userId);

        budget.Name = dto.Name;
        budget.Amount = dto.Amount;
        budget.Currency = dto.Currency;

        await budgetRepository.UpdateAsync(budget);
        return ToResponse(budget);
    }

    public async Task DeleteAsync(Guid id, Guid userId)
    {
        var budget = await GetOwnedOrThrowAsync(id, userId);
        await budgetRepository.DeleteAsync(budget);
    }

    private async Task<Budget> GetOwnedOrThrowAsync(Guid id, Guid userId)
    {
        var budget = await budgetRepository.GetByIdAsync(id);
        if (budget is null || budget.UserId != userId)
            throw new KeyNotFoundException("Presupuesto no encontrado.");
        return budget;
    }

    private static BudgetResponse ToResponse(Budget b) =>
        new(b.Id, b.Name, b.Amount, b.Currency, b.CreatedAt);
}
