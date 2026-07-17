using System.Net.Http.Json;
using BlackTech.Application.Abstractions;
using BlackTech.Application.Leads;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace BlackTech.Infrastructure.Notifications;

/// <summary>
/// Posts a JSON payload for each new lead to a configured webhook URL
/// (Slack/Discord/CRM/Zapier). Uses a typed HttpClient from IHttpClientFactory.
/// </summary>
public sealed class WebhookNotificationService(
    HttpClient httpClient,
    IOptions<NotificationOptions> options,
    ILogger<WebhookNotificationService> logger) : INotificationService
{
    private readonly HttpClient _httpClient = httpClient;
    private readonly WebhookOptions _webhook = options.Value.Webhook;
    private readonly ILogger<WebhookNotificationService> _logger = logger;

    public async Task<bool> NotifyNewLeadAsync(Lead lead, CancellationToken cancellationToken = default)
    {
        if (!_webhook.Enabled || string.IsNullOrWhiteSpace(_webhook.Url))
        {
            _logger.LogDebug("Webhook notifications disabled; skipping.");
            return true; // Channel intentionally off — not a failure.
        }

        try
        {
            var payload = new
            {
                text = $"🆕 Novo lead: *{lead.Name}* ({lead.Interest})",
                lead.Name,
                lead.Email,
                lead.Phone,
                lead.Company,
                interest = lead.Interest.ToString(),
                lead.Message,
                locale = lead.SourceLocale,
                receivedAtUtc = lead.ReceivedAtUtc
            };

            using var response = await _httpClient.PostAsJsonAsync(
                _webhook.Url, payload, cancellationToken);

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError(
                    "Webhook returned {Status} for lead {Email}.",
                    (int)response.StatusCode, lead.Email);
                return false;
            }

            _logger.LogInformation("Lead webhook delivered for {Email}.", lead.Email);
            return true;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to deliver lead webhook.");
            return false;
        }
    }
}
