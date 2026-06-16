using LuksonTracker.Model.Entities;

namespace LuksonTracker.Infrastructure.Repositories.Interfaces;

public interface IBudgetRepository
{
    Task<List<Budget>> GetAllByUserIdAsync(Guid userId);
    Task<Budget?> GetByIdAsync(Guid id);
    Task AddAsync(Budget budget);
    Task UpdateAsync(Budget budget);
    Task DeleteAsync(Budget budget);
}
