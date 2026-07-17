using BlackTech.Application.Abstractions;
using BlackTech.Application.Common;
using Microsoft.Extensions.Logging;

namespace BlackTech.Application.Leads;

/// <summary>
/// Use case: validate an inbound lead request and forward it to the sales team
/// via the configured notification channels. No persistence (YAGNI — we notify,
/// we don't store).
/// </summary>
public sealed class CreateLeadHandler(
    INotificationService notifications,
    TimeProvider timeProvider,
    ILogger<CreateLeadHandler> logger)
{
    private readonly INotificationService _notifications = notifications;
    private readonly TimeProvider _timeProvider = timeProvider;
    private readonly ILogger<CreateLeadHandler> _logger = logger;

    public async Task<Result> HandleAsync(LeadRequest request, CancellationToken ct = default)
    {
        // Honeypot: silently succeed without notifying — bots get a 200, sales
        // gets nothing. Returning success avoids signalling the trap to scrapers.
        if (!string.IsNullOrWhiteSpace(request.Website))
        {
            _logger.LogInformation("Honeypot triggered; dropping suspected bot submission.");
            return Result.Success();
        }

        if (!Validate(request, out var errors))
        {
            return Result.Validation(errors);
        }

        if (!TryParseInterest(request.Interest, out var interest))
        {
            return Result.Validation(new Dictionary<string, string[]>
            {
                [nameof(LeadRequest.Interest)] = ["Unknown product interest."]
            });
        }

        var lead = new Lead
        {
            Name = request.Name.Trim(),
            Email = request.Email.Trim(),
            Phone = request.Phone.Trim(),
            Company = NullIfBlank(request.Company),
            Interest = interest,
            Message = NullIfBlank(request.Message),
            SourceLocale = NullIfBlank(request.Locale),
            ReceivedAtUtc = _timeProvider.GetUtcNow()
        };

        var delivered = await _notifications.NotifyNewLeadAsync(lead, ct);
        if (!delivered)
        {
            _logger.LogError("Lead notification delivery failed for {Email}.", lead.Email);
            return Result.Failure("Could not deliver the lead notification.");
        }

        _logger.LogInformation(
            "Lead captured: {Email} interested in {Interest}.", lead.Email, lead.Interest);
        return Result.Success();
    }

    /// <summary>Explicit validation (framework-independent guarantee).</summary>
    private static bool Validate(
        LeadRequest r,
        out IReadOnlyDictionary<string, string[]> errors)
    {
        var map = new Dictionary<string, string[]>();

        if (string.IsNullOrWhiteSpace(r.Name) || r.Name.Trim().Length < 2)
            map[nameof(r.Name)] = ["Name is required (min 2 characters)."];

        if (string.IsNullOrWhiteSpace(r.Email) || !IsEmail(r.Email))
            map[nameof(r.Email)] = ["A valid email is required."];

        if (string.IsNullOrWhiteSpace(r.Phone) || r.Phone.Trim().Length < 6)
            map[nameof(r.Phone)] = ["Phone is required (min 6 characters)."];

        if (string.IsNullOrWhiteSpace(r.Interest))
            map[nameof(r.Interest)] = ["Product interest is required."];

        errors = map;
        return map.Count == 0;
    }

    private static bool IsEmail(string value)
    {
        // Pragmatic check: exactly one '@', with non-empty local and domain parts
        // containing a dot. Avoids heavy regex while catching obvious garbage.
        var at = value.IndexOf('@');
        if (at <= 0 || at != value.LastIndexOf('@') || at == value.Length - 1)
            return false;
        var domain = value[(at + 1)..];
        return domain.Contains('.') && !domain.StartsWith('.') && !domain.EndsWith('.');
    }

    /// <summary>Maps the frontend interest key to the enum (case-insensitive).</summary>
    private static bool TryParseInterest(string key, out ProductInterest interest)
    {
        interest = key.Trim().ToLowerInvariant() switch
        {
            "realestate" or "real_estate" => ProductInterest.RealEstate,
            "music" => ProductInterest.Music,
            "martialarts" or "martial_arts" => ProductInterest.MartialArts,
            "other" => ProductInterest.Other,
            _ => (ProductInterest)(-1)
        };
        return Enum.IsDefined(interest);
    }

    private static string? NullIfBlank(string? value) =>
        string.IsNullOrWhiteSpace(value) ? null : value.Trim();
}
