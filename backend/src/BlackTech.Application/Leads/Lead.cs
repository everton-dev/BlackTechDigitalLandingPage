namespace BlackTech.Application.Leads;

/// <summary>
/// A captured sales lead. This is the internal model the notification adapter
/// consumes — distinct from the inbound <see cref="LeadRequest"/> DTO so the
/// public contract and the domain shape can evolve independently.
/// </summary>
public sealed record Lead
{
    public required string Name { get; init; }
    public required string Email { get; init; }
    public required string Phone { get; init; }
    public string? Company { get; init; }
    public required ProductInterest Interest { get; init; }
    public string? Message { get; init; }

    /// <summary>UTC timestamp the lead was received by the API.</summary>
    public required DateTimeOffset ReceivedAtUtc { get; init; }

    /// <summary>Originating locale of the landing page (pt/en/es), if provided.</summary>
    public string? SourceLocale { get; init; }
}
