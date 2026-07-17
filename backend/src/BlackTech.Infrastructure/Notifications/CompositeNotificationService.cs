using BlackTech.Application.Abstractions;
using BlackTech.Application.Leads;
using Microsoft.Extensions.Logging;

namespace BlackTech.Infrastructure.Notifications;

/// <summary>
/// Fans a lead out to every registered channel (SMTP, webhook, …).
/// A lead is considered delivered if <b>at least one</b> channel succeeds, so a
/// single failing channel doesn't lose the lead. Disabled channels report
/// success and are effectively no-ops.
/// </summary>
public sealed class CompositeNotificationService(
    IEnumerable<INotificationService> channels,
    ILogger<CompositeNotificationService> logger) : INotificationService
{
    private readonly List<INotificationService> _channels = channels.ToList();
    private readonly ILogger<CompositeNotificationService> _logger = logger;

    public async Task<bool> NotifyNewLeadAsync(Lead lead, CancellationToken cancellationToken = default)
    {
        if (_channels.Count == 0)
        {
            _logger.LogWarning("No notification channels registered; lead {Email} not delivered.", lead.Email);
            return false;
        }

        var results = await Task.WhenAll(
            _channels.Select(c => SafeNotifyAsync(c, lead, cancellationToken)));

        var anySucceeded = results.Any(ok => ok);
        if (!anySucceeded)
        {
            _logger.LogError("All notification channels failed for lead {Email}.", lead.Email);
        }

        return anySucceeded;
    }

    private async Task<bool> SafeNotifyAsync(
        INotificationService channel, Lead lead, CancellationToken ct)
    {
        try
        {
            return await channel.NotifyNewLeadAsync(lead, ct);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Notification channel {Channel} threw.", channel.GetType().Name);
            return false;
        }
    }
}
