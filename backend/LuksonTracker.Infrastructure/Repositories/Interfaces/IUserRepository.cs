using LuksonTracker.Model.Entities;

namespace LuksonTracker.Infrastructure.Repositories.Interfaces;

public interface IUserRepository
{
    Task<User?> GetByEmailAsync(string email);
    Task<bool> ExistsAsync(string email);
    Task AddAsync(User user);
}
