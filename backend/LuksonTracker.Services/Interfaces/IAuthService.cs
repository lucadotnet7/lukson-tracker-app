using LuksonTracker.Model.DTOs.Auth;

namespace LuksonTracker.Services.Interfaces;

public interface IAuthService
{
    Task<AuthResponse> RegisterAsync(RegisterRequest dto);
    Task<AuthResponse> LoginAsync(LoginRequest dto);
}
