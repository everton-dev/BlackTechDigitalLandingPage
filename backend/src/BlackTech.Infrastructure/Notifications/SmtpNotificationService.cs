using System.Net;
using System.Net.Mail;
using BlackTech.Application.Abstractions;
using BlackTech.Application.Leads;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace BlackTech.Infrastructure.Notifications;

/// <summary>
/// Delivers leads to the sales inbox via SMTP using the framework's built-in
/// <see cref="SmtpClient"/> — sufficient for low-volume transactional email with
/// no extra dependencies.
/// </summary>
public sealed class SmtpNotificationService(
    IOptions<NotificationOptions> options,
    ILogger<SmtpNotificationService> logger) : INotificationService
{
    private readonly SmtpOptions _smtp = options.Value.Smtp;
    private readonly ILogger<SmtpNotificationService> _logger = logger;

    public async Task<bool> NotifyNewLeadAsync(Lead lead, CancellationToken cancellationToken = default)
    {
        if (!_smtp.Enabled)
        {
            _logger.LogDebug("SMTP notifications disabled; skipping.");
            return true; // Not a failure — this channel is intentionally off.
        }

        try
        {
            using var message = BuildMessage(lead);
            using var client = new SmtpClient(_smtp.Host, _smtp.Port)
            {
                EnableSsl = _smtp.UseStartTls,
                DeliveryMethod = SmtpDeliveryMethod.Network,
                Credentials = new NetworkCredential(_smtp.Username, _smtp.Password)
            };

            await client.SendMailAsync(message, cancellationToken);
            _logger.LogInformation("Lead email sent to {To}.", _smtp.ToAddress);
            return true;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send lead email via SMTP.");
            return false;
        }
    }

    private MailMessage BuildMessage(Lead lead)
    {
        var subject = FormattableString.Invariant(
            $"[Novo Lead] {lead.Interest} — {lead.Name}");

        // Culture-invariant body (CA1305): the notification format must not vary
        // with the server's locale.
        var body = FormattableString.Invariant(
            $"""
            Novo lead recebido pela landing page:

            Nome:      {lead.Name}
            E-mail:    {lead.Email}
            Telefone:  {lead.Phone}
            Empresa:   {lead.Company ?? "-"}
            Interesse: {lead.Interest}
            Idioma:    {lead.SourceLocale ?? "-"}
            Recebido:  {lead.ReceivedAtUtc:yyyy-MM-dd HH:mm:ss} UTC

            Mensagem:
            {lead.Message ?? "(sem mensagem)"}
            """);

        var message = new MailMessage
        {
            From = new MailAddress(_smtp.FromAddress, _smtp.FromName),
            Subject = subject,
            Body = body,
            IsBodyHtml = false
        };
        message.To.Add(new MailAddress(_smtp.ToAddress));

        // Let sales reply directly to the lead.
        message.ReplyToList.Add(new MailAddress(lead.Email, lead.Name));

        return message;
    }
}
