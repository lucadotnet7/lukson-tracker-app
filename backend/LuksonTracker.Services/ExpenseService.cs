using LuksonTracker.Infrastructure.Repositories.Interfaces;
using LuksonTracker.Model.DTOs.Expense;
using LuksonTracker.Model.Entities;
using LuksonTracker.Services.Interfaces;

namespace LuksonTracker.Services;

public class ExpenseService(IExpenseRepository expenseRepository, IBudgetRepository budgetRepository) : IExpenseService
{
    public async Task<List<ExpenseResponse>> GetAllAsync(Guid budgetId, Guid userId)
    {
        await EnsureBudgetOwnershipAsync(budgetId, userId);
        var expenses = await expenseRepository.GetAllByBudgetIdAsync(budgetId);
        return expenses.Select(ToResponse).ToList();
    }

    public async Task<ExpenseResponse> CreateAsync(Guid budgetId, CreateExpenseRequest dto, Guid userId)
    {
        await EnsureBudgetOwnershipAsync(budgetId, userId);

        var expense = new Expense
        {
            BudgetId = budgetId,
            Description = dto.Description,
            Amount = dto.Amount,
            Category = dto.Category,
            Date = dto.Date
        };

        await expenseRepository.AddAsync(expense);
        return ToResponse(expense);
    }

    public async Task<ExpenseResponse> UpdateAsync(Guid id, UpdateExpenseRequest dto, Guid userId)
    {
        var expense = await GetOwnedOrThrowAsync(id, userId);

        expense.Description = dto.Description;
        expense.Amount = dto.Amount;
        expense.Category = dto.Category;
        expense.Date = dto.Date;

        await expenseRepository.UpdateAsync(expense);
        return ToResponse(expense);
    }

    public async Task DeleteAsync(Guid id, Guid userId)
    {
        var expense = await GetOwnedOrThrowAsync(id, userId);
        await expenseRepository.DeleteAsync(expense);
    }

    private async Task EnsureBudgetOwnershipAsync(Guid budgetId, Guid userId)
    {
        var budget = await budgetRepository.GetByIdAsync(budgetId);
        if (budget is null || budget.UserId != userId)
            throw new KeyNotFoundException("Presupuesto no encontrado.");
    }

    private async Task<Expense> GetOwnedOrThrowAsync(Guid id, Guid userId)
    {
        var expense = await expenseRepository.GetByIdAsync(id);
        if (expense is null || expense.Budget.UserId != userId)
            throw new KeyNotFoundException("Gasto no encontrado.");
        return expense;
    }

    private static ExpenseResponse ToResponse(Expense e) =>
        new(e.Id, e.BudgetId, e.Description, e.Amount, e.Category, e.Date, e.CreatedAt);
}
