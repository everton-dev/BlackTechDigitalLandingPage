namespace BlackTech.Application.Common;

/// <summary>
/// Minimal result type so use cases can report success/failure without throwing
/// exceptions for expected outcomes (e.g. validation errors).
/// </summary>
public readonly record struct Result
{
    public bool IsSuccess { get; }

    /// <summary>Field-keyed validation errors (empty on success).</summary>
    public IReadOnlyDictionary<string, string[]> Errors { get; }

    /// <summary>Non-validation failure message (e.g. downstream error).</summary>
    public string? Error { get; }

    private Result(bool isSuccess, IReadOnlyDictionary<string, string[]> errors, string? error)
    {
        IsSuccess = isSuccess;
        Errors = errors;
        Error = error;
    }

    private static readonly IReadOnlyDictionary<string, string[]> NoErrors =
        new Dictionary<string, string[]>();

    public static Result Success() => new(true, NoErrors, null);

    public static Result Validation(IReadOnlyDictionary<string, string[]> errors) =>
        new(false, errors, null);

    public static Result Failure(string error) => new(false, NoErrors, error);

    public bool HasValidationErrors => Errors.Count > 0;
}
