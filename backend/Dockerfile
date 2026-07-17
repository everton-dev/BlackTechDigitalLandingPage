# =============================================================================
# .NET 10 Web API — multi-stage production image
# Build context: the backend/ directory (contains BlackTech.sln + src/).
# =============================================================================

# ---- Stage 1: build -------------------------------------------------------
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Restore first using only project files for optimal layer caching.
COPY BlackTech.sln ./
COPY src/BlackTech.Api/BlackTech.Api.csproj src/BlackTech.Api/
COPY src/BlackTech.Application/BlackTech.Application.csproj src/BlackTech.Application/
COPY src/BlackTech.Infrastructure/BlackTech.Infrastructure.csproj src/BlackTech.Infrastructure/
COPY tests/BlackTech.UnitTests/BlackTech.UnitTests.csproj tests/BlackTech.UnitTests/
RUN dotnet restore src/BlackTech.Api/BlackTech.Api.csproj

# Copy the rest and publish a trimmed, release build.
COPY . .
RUN dotnet publish src/BlackTech.Api/BlackTech.Api.csproj \
    -c Release \
    -o /app/publish \
    --no-restore \
    /p:UseAppHost=false

# ---- Stage 2: runtime -----------------------------------------------------
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app

# curl is used by the container HEALTHCHECK / compose healthcheck; the aspnet
# runtime image does not include it by default. Install as root, then drop privs.
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*

# Kestrel listens on 8080 (non-privileged); Nginx proxies /api to it.
ENV ASPNETCORE_HTTP_PORTS=8080
ENV ASPNETCORE_ENVIRONMENT=Production
ENV DOTNET_RUNNING_IN_CONTAINER=true

# Run as the non-root user provided by the aspnet image.
USER $APP_UID

COPY --from=build /app/publish ./

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD curl -fsS http://localhost:8080/health || exit 1

ENTRYPOINT ["dotnet", "BlackTech.Api.dll"]
