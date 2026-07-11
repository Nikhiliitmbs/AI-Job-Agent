namespace backend.DTOs;

/// <summary>
/// Standard API response envelope used by all controllers.
/// </summary>
/// <typeparam name="T">The payload type returned by the endpoint.</typeparam>
public class ApiResponse<T>
{
    /// <summary>
    /// Gets or sets a value indicating whether the request completed successfully.
    /// </summary>
    public bool Success { get; set; } = true;

    /// <summary>
    /// Gets or sets the human-readable response message.
    /// </summary>
    public string Message { get; set; } = "Request completed successfully.";

    /// <summary>
    /// Gets or sets the data payload for the response.
    /// </summary>
    public T? Data { get; set; }

    /// <summary>
    /// Gets or sets the HTTP status code associated with the response.
    /// </summary>
    public int StatusCode { get; set; } = 200;

    /// <summary>
    /// Gets or sets the UTC timestamp for the response.
    /// </summary>
    public DateTime TimestampUtc { get; set; } = DateTime.UtcNow;

    /// <summary>
    /// Creates a typed API response wrapper.
    /// </summary>
    public static ApiResponse<T> Create(T? data, string message = "Request completed successfully.", int statusCode = 200, bool success = true)
        => new()
        {
            Success = success,
            Message = message,
            Data = data,
            StatusCode = statusCode
        };
}
