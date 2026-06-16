using LuksonTracker.Model.Entities;

namespace LuksonTracker.Model.DTOs.Budget;

public record BudgetResponse(Guid Id, string Name, decimal Amount, ECurrency Currency, DateTime CreatedAt);
