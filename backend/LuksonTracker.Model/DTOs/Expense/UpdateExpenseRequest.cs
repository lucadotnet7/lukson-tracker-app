namespace LuksonTracker.Model.DTOs.Expense;

public record UpdateExpenseRequest(string Description, decimal Amount, string? Category, DateOnly Date);
