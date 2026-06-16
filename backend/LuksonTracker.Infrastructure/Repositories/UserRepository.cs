using LuksonTracker.Infrastructure.Data;
using LuksonTracker.Infrastructure.Repositories.Interfaces;
using LuksonTracker.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace LuksonTracker.Infrastructure.Repositories;

public class UserRepository(LuksonDbContext db) : IUserRepository
{
    public Task<User?> GetByEmailAsync(string email) =>
        db.Users.FirstOrDefaultAsync(u => u.Email == email);

    public Task<bool> ExistsAsync(string email) =>
        db.Users.AnyAsync(u => u.Email == email);

    public async Task AddAsync(User user)
    {
        db.Users.Add(user);
        await db.SaveChangesAsync();
    }
}
