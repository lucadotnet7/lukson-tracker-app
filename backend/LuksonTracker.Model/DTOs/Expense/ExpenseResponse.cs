namespace LuksonTracker.Model.DTOs.Expense;

public record ExpenseResponse(Guid Id, Guid BudgetId, string Description, decimal Amount, string? Category, DateOnly Date, DateTime CreatedAt);
