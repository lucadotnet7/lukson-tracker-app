using LuksonTracker.Model.Entities;

namespace LuksonTracker.Model.DTOs.Budget;

public record CreateBudgetRequest(string Name, decimal Amount, ECurrency Currency = ECurrency.ARS);
