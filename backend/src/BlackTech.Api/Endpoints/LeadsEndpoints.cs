using BlackTech.Application.Leads;

namespace BlackTech.Api.Endpoints;

/// <summary>
/// Lead-capture endpoints, grouped under /api/leads.
/// </summary>
public static class LeadsEndpoints
{
    public const string RateLimitPolicy = "lead-capture";

    public static IEndpointRouteBuilder MapLeadsEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app
            .MapGroup("/leads")
            .WithTags("Leads");

        group.MapPost("/", CreateLeadAsync)
            .WithName("CreateLead")
            .WithSummary("Capture a sales lead from the landing page.")
            .RequireRateLimiting(RateLimitPolicy)
            .Produces<LeadResponse>(StatusCodes.Status200OK)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status502BadGateway);

        return app;
    }

    private static async Task<IResult> CreateLeadAsync(
        LeadRequest request,
        CreateLeadHandler handler,
        CancellationToken cancellationToken)
    {
        var result = await handler.HandleAsync(request, cancellationToken);

        if (result.IsSuccess)
        {
            return Results.Ok(LeadResponse.Accepted());
        }

        if (result.HasValidationErrors)
        {
            // Results.ValidationProblem requires IDictionary; Result.Errors is a
            // read-only view, so project it into a concrete dictionary here.
            return Results.ValidationProblem(
                result.Errors.ToDictionary(kvp => kvp.Key, kvp => kvp.Value));
        }

        // Downstream delivery failure (e.g. SMTP + webhook both down).
        return Results.Problem(
            title: "Lead could not be delivered",
            detail: result.Error,
            statusCode: StatusCodes.Status502BadGateway);
    }
}
