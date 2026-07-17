using System.ComponentModel.DataAnnotations;

namespace BlackTech.Application.Leads;

/// <summary>
/// Inbound lead-capture payload from the landing page form.
/// DataAnnotations provide declarative validation; the handler also validates
/// explicitly so the rules hold regardless of the hosting pipeline.
/// </summary>
public sealed record LeadRequest
{
    [Required]
    [StringLength(120, MinimumLength = 2)]
    public string Name { get; init; } = string.Empty;

    [Required]
    [EmailAddress]
    [StringLength(200)]
    public string Email { get; init; } = string.Empty;

    [Required]
    [StringLength(40, MinimumLength = 6)]
    public string Phone { get; init; } = string.Empty;

    [StringLength(160)]
    public string? Company { get; init; }

    /// <summary>Accepts the frontend keys: realEstate | music | martialArts | other.</summary>
    [Required]
    public string Interest { get; init; } = string.Empty;

    [StringLength(2000)]
    public string? Message { get; init; }

    /// <summary>Originating locale (pt/en/es), used for context in notifications.</summary>
    [StringLength(5)]
    public string? Locale { get; init; }

    /// <summary>
    /// Honeypot: a hidden field real users never fill. If populated, the request
    /// is almost certainly a bot and is silently accepted-but-dropped.
    /// </summary>
    [StringLength(0, ErrorMessage = "Invalid submission.")]
    public string? Website { get; init; }
}
