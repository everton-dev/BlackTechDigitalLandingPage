using BlackTech.Application.Leads;

namespace BlackTech.Application.Abstractions;

/// <summary>
/// Port for delivering a captured lead to the sales team.
/// Implementations (SMTP, webhook, …) live in the Infrastructure layer; the
/// Application core depends only on this abstraction (Dependency Inversion).
/// </summary>
public interface INotificationService
{
    /// <summary>
    /// Delivers the lead to all configured channels.
    /// Should not throw for transient channel failures the caller can't act on;
    /// return false so the use case can decide how to respond.
    /// </summary>
    Task<bool> NotifyNewLeadAsync(Lead lead, CancellationToken cancellationToken = default);
}
