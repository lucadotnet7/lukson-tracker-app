using LuksonTracker.Model.Entities;

namespace LuksonTracker.Model.DTOs.Budget;

public record UpdateBudgetRequest(string Name, decimal Amount, ECurrency Currency);
