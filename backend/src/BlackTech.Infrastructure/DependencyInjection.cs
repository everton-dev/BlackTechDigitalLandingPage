using BlackTech.Application.Abstractions;
using BlackTech.Infrastructure.Notifications;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace BlackTech.Infrastructure;

/// <summary>Registers Infrastructure adapters (notification channels).</summary>
public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services
            .AddOptions<NotificationOptions>()
            .Bind(configuration.GetSection(NotificationOptions.SectionName))
            .ValidateOnStart();

        services.AddSingleton(TimeProvider.System);

        // Concrete channels are registered as themselves so the composite can
        // aggregate them without a self-referential INotificationService cycle.
        services.AddScoped<SmtpNotificationService>();
        services.AddHttpClient<WebhookNotificationService>();

        // The port the Application layer consumes resolves to the composite,
        // which fans out to whichever channels are enabled via configuration.
        services.AddScoped<INotificationService>(sp => new CompositeNotificationService(
            channels: new INotificationService[]
            {
                sp.GetRequiredService<SmtpNotificationService>(),
                sp.GetRequiredService<WebhookNotificationService>()
            },
            logger: sp.GetRequiredService<ILogger<CompositeNotificationService>>()));

        return services;
    }
}
