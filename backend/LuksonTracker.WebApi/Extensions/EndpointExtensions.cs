using LuksonTracker.WebApi.Endpoints;

public static class EndpointExtensions
{
    public static IApplicationBuilder MapEndpoints(this WebApplication app)
    {
        app.MapAuthEndpoints();
        app.MapBudgetEndpoints();
        app.MapExpenseEndpoints();

        return app;
    }
}