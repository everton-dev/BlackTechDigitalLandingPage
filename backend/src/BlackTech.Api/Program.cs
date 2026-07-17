using System.Threading.RateLimiting;
using BlackTech.Api.Endpoints;
using BlackTech.Application;
using BlackTech.Infrastructure;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

// --- CORS: restrict to the landing page origin(s) --------------------------
// Origins come from configuration (Cors:AllowedOrigins) so prod can lock this
// to the real domain. In production behind Nginx same-origin, CORS is a safety net.
const string CorsPolicy = "landing-page";
var allowedOrigins = builder.Configuration
    .GetSection("Cors:AllowedOrigins")
    .Get<string[]>() ?? ["http://localhost:4200"];

builder.Services.AddCors(options =>
{
    options.AddPolicy(CorsPolicy, policy => policy
        .WithOrigins(allowedOrigins)
        .WithMethods("POST", "GET")
        .WithHeaders("Content-Type"));
});

// --- Rate limiting: protect the public lead endpoint from abuse -------------
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddFixedWindowLimiter(LeadsEndpoints.RateLimitPolicy, limiter =>
    {
        limiter.Window = TimeSpan.FromMinutes(1);
        limiter.PermitLimit = 5;          // 5 submissions / minute / instance
        limiter.QueueLimit = 0;
        limiter.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;
    });
});

// --- Forwarded headers: we run behind Nginx (see Task 5) -------------------
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    // Trust the reverse proxy in the docker network. Clearing the known lists
    // accepts forwarded headers from any proxy — safe here because only Nginx
    // (on the internal Docker network) can reach the API; it is never exposed.
    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
});

// --- Application + Infrastructure -------------------------------------------
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

// --- Cross-cutting ----------------------------------------------------------
builder.Services.AddOpenApi();
builder.Services.AddHealthChecks();
builder.Services.AddProblemDetails();

var app = builder.Build();

app.UseForwardedHeaders();
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors(CorsPolicy);
app.UseRateLimiter();

// --- Routes -----------------------------------------------------------------
app.MapHealthChecks("/health").AllowAnonymous();

app.MapGroup("/api")
    .MapLeadsEndpoints();

app.Run();
