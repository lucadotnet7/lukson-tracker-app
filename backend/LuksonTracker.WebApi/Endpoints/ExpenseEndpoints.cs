using System.Security.Claims;
using LuksonTracker.Model.DTOs.Expense;
using LuksonTracker.Services.Interfaces;

namespace LuksonTracker.WebApi.Endpoints;

public static class ExpenseEndpoints
{
    public static void MapExpenseEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/budgets/{budgetId:guid}/expenses")
                       .WithTags("Expenses")
                       .RequireAuthorization();

        group.MapGet("/", async (Guid budgetId, ClaimsPrincipal user, IExpenseService expenseService) =>
        {
            try
            {
                var userId = GetUserId(user);
                var expenses = await expenseService.GetAllAsync(budgetId, userId);
                return Results.Ok(expenses);
            }
            catch (KeyNotFoundException ex)
            {
                return Results.NotFound(new { mensaje = ex.Message });
            }
        });

        group.MapPost("/", async (Guid budgetId, CreateExpenseRequest dto, ClaimsPrincipal user, IExpenseService expenseService) =>
        {
            try
            {
                var userId = GetUserId(user);
                var expense = await expenseService.CreateAsync(budgetId, dto, userId);
                return Results.Created($"/api/budgets/{budgetId}/expenses/{expense.Id}", expense);
            }
            catch (KeyNotFoundException ex)
            {
                return Results.NotFound(new { mensaje = ex.Message });
            }
        });

        group.MapPut("/{id:guid}", async (Guid budgetId, Guid id, UpdateExpenseRequest dto, ClaimsPrincipal user, IExpenseService expenseService) =>
        {
            try
            {
                var userId = GetUserId(user);
                var expense = await expenseService.UpdateAsync(id, dto, userId);
                return Results.Ok(expense);
            }
            catch (KeyNotFoundException ex)
            {
                return Results.NotFound(new { mensaje = ex.Message });
            }
        });

        group.MapDelete("/{id:guid}", async (Guid budgetId, Guid id, ClaimsPrincipal user, IExpenseService expenseService) =>
        {
            try
            {
                var userId = GetUserId(user);
                await expenseService.DeleteAsync(id, userId);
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
