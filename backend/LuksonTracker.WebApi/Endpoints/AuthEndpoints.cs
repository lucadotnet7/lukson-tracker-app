using LuksonTracker.Model.DTOs.Auth;
using LuksonTracker.Services.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;

namespace LuksonTracker.WebApi.Endpoints;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/auth").WithTags("Auth");

        group.MapPost("/register", async Task<Results<Created<AuthResponse>, BadRequest<object>>>
            (RegisterRequest dto, IAuthService authService) =>
        {
            try
            {
                var response = await authService.RegisterAsync(dto);
                return TypedResults.Created("/api/auth/register", response);
            }
            catch (InvalidOperationException ex)
            {
                return TypedResults.BadRequest<object>(new { mensaje = ex.Message });
            }
        });

        group.MapPost("/login", async Task<Results<Ok<AuthResponse>, UnauthorizedHttpResult>>
            (LoginRequest dto, IAuthService authService) =>
        {
            try
            {
                var response = await authService.LoginAsync(dto);
                return TypedResults.Ok(response);
            }
            catch (UnauthorizedAccessException)
            {
                return TypedResults.Unauthorized();
            }
        });
    }
}
