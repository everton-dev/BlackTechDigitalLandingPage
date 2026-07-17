namespace BlackTech.Application.Leads;

/// <summary>Response returned to the client after a successful lead submission.</summary>
public sealed record LeadResponse(string Message)
{
    public static LeadResponse Accepted() =>
        new("Lead received. Our team will be in touch shortly.");
}
