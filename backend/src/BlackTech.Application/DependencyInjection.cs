using BlackTech.Application.Leads;
using Microsoft.Extensions.DependencyInjection;

namespace BlackTech.Application;

/// <summary>Registers Application-layer use cases.</summary>
public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<CreateLeadHandler>();
        return services;
    }
}
