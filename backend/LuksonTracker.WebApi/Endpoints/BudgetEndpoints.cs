using System.Security.Claims;
using LuksonTracker.Model.DTOs.Budget;
using LuksonTracker.Services.Interfaces;

namespace LuksonTracker.WebApi.Endpoints;

public static class BudgetEndpoints
{
    public static void MapBudgetEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/budgets").WithTags("Budgets").RequireAuthorization();

        group.MapGet("/", async (ClaimsPrincipal user, IBudgetService budgetService) =>
        {
            var userId = GetUserId(user);
            var budgets = await budgetService.GetAllAsync(userId);
            return Results.Ok(budgets);
        });

        group.MapGet("/{id:guid}", async (Guid id, ClaimsPrincipal user, IBudgetService budgetService) =>
        {
            try
            {
                var userId = GetUserId(user);
                var budget = await budgetService.GetByIdAsync(id, userId);
                return Results.Ok(budget);
            }
            catch (KeyNotFoundException ex)
            {
                return Results.NotFound(new { mensaje = ex.Message });
            }
        });

        group.MapPost("/", async (CreateBudgetRequest dto, ClaimsPrincipal user, IBudgetService budgetService) =>
        {
            var userId = GetUserId(user);
            var budget = await budgetService.CreateAsync(dto, userId);
            return Results.Created($"/api/budgets/{budget.Id}", budget);
        });

        group.MapPut("/{id:guid}", async (Guid id, UpdateBudgetRequest dto, ClaimsPrincipal user, IBudgetService budgetService) =>
        {
            try
            {
                var userId = GetUserId(user);
                var budget = await budgetService.UpdateAsync(id, dto, userId);
                return Results.Ok(budget);
            }
            catch (KeyNotFoundException ex)
            {
                return Results.NotFound(new { mensaje = ex.Message });
            }
        });

        group.MapDelete("/{id:guid}", async (Guid id, ClaimsPrincipal user, IBudgetService budgetService) =>
        {
            try
            {
                var userId = GetUserId(user);
                await budgetService.DeleteAsync(id, userId);
                return Results.NoContent();
            }
            catch (KeyNotFoundException ex)
            {
                return Results.NotFound(new { mensaje = ex.Message });
            }
        });
    }

    private static Guid GetUserId(ClaimsPrincipal user) =>
        Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);
}
