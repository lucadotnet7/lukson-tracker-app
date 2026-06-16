namespace LuksonTracker.Model.DTOs.Expense;

public record CreateExpenseRequest(string Description, decimal Amount, string? Category, DateOnly Date);
