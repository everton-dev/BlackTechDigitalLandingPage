namespace BlackTech.Infrastructure.Notifications;

/// <summary>
/// Strongly-typed configuration for lead notifications, bound from the
/// "Notifications" configuration section (appsettings + environment variables).
/// </summary>
public sealed class NotificationOptions
{
    public const string SectionName = "Notifications";

    public SmtpOptions Smtp { get; init; } = new();
    public WebhookOptions Webhook { get; init; } = new();
}

/// <summary>SMTP delivery settings. Enabled only when <see cref="Enabled"/> is true.</summary>
public sealed class SmtpOptions
{
    public bool Enabled { get; init; }
    public string Host { get; init; } = string.Empty;
    public int Port { get; init; } = 587;
    public bool UseStartTls { get; init; } = true;
    public string Username { get; init; } = string.Empty;
    public string Password { get; init; } = string.Empty;

    /// <summary>The From address shown on outgoing lead emails.</summary>
    public string FromAddress { get; init; } = string.Empty;
    public string FromName { get; init; } = "Black Tech Digital";

    /// <summary>Sales inbox that receives lead notifications.</summary>
    public string ToAddress { get; init; } = string.Empty;
}

/// <summary>Webhook delivery settings (e.g. Slack/Discord/CRM). Optional.</summary>
public sealed class WebhookOptions
{
    public bool Enabled { get; init; }

    /// <summary>Target URL that receives a JSON POST for each new lead.</summary>
    public string Url { get; init; } = string.Empty;
}
