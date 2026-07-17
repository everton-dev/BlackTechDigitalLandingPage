using BlackTech.Application.Abstractions;
using BlackTech.Application.Leads;
using Microsoft.Extensions.Logging.Abstractions;
using NSubstitute;
using Xunit;

namespace BlackTech.UnitTests.Leads;

public sealed class CreateLeadHandlerTests
{
    private readonly INotificationService _notifications = Substitute.For<INotificationService>();
    private readonly TimeProvider _time = TimeProvider.System;

    private CreateLeadHandler CreateSut() =>
        new(_notifications, _time, NullLogger<CreateLeadHandler>.Instance);

    private static LeadRequest ValidRequest() => new()
    {
        Name = "Maria Silva",
        Email = "maria@example.com",
        Phone = "+55 11 99999-0000",
        Interest = "realEstate",
        Message = "Quero uma demo.",
        Locale = "pt"
    };

    [Fact]
    public async Task Valid_request_notifies_and_succeeds()
    {
        _notifications.NotifyNewLeadAsync(Arg.Any<Lead>(), Arg.Any<CancellationToken>())
            .Returns(true);
        var sut = CreateSut();

        var result = await sut.HandleAsync(ValidRequest());

        Assert.True(result.IsSuccess);
        await _notifications.Received(1).NotifyNewLeadAsync(
            Arg.Is<Lead>(l => l.Email == "maria@example.com" && l.Interest == ProductInterest.RealEstate),
            Arg.Any<CancellationToken>());
    }

    [Theory]
    [InlineData("", "maria@example.com", "+5511999990000")]      // missing name
    [InlineData("Maria", "not-an-email", "+5511999990000")]      // bad email
    [InlineData("Maria", "maria@example.com", "123")]            // short phone
    public async Task Invalid_request_returns_validation_and_does_not_notify(
        string name, string email, string phone)
    {
        var sut = CreateSut();
        var request = ValidRequest() with { Name = name, Email = email, Phone = phone };

        var result = await sut.HandleAsync(request);

        Assert.False(result.IsSuccess);
        Assert.True(result.HasValidationErrors);
        await _notifications.DidNotReceive().NotifyNewLeadAsync(
            Arg.Any<Lead>(), Arg.Any<CancellationToken>());
    }

    [Fact]
    public async Task Unknown_interest_returns_validation_error()
    {
        var sut = CreateSut();
        var request = ValidRequest() with { Interest = "spaceships" };

        var result = await sut.HandleAsync(request);

        Assert.False(result.IsSuccess);
        Assert.True(result.Errors.ContainsKey(nameof(LeadRequest.Interest)));
    }

    [Fact]
    public async Task Honeypot_field_populated_succeeds_silently_without_notifying()
    {
        var sut = CreateSut();
        var request = ValidRequest() with { Website = "http://spam.example" };

        var result = await sut.HandleAsync(request);

        Assert.True(result.IsSuccess);
        await _notifications.DidNotReceive().NotifyNewLeadAsync(
            Arg.Any<Lead>(), Arg.Any<CancellationToken>());
    }

    [Fact]
    public async Task Notification_failure_returns_failure_result()
    {
        _notifications.NotifyNewLeadAsync(Arg.Any<Lead>(), Arg.Any<CancellationToken>())
            .Returns(false);
        var sut = CreateSut();

        var result = await sut.HandleAsync(ValidRequest());

        Assert.False(result.IsSuccess);
        Assert.False(result.HasValidationErrors);
        Assert.NotNull(result.Error);
    }

    [Theory]
    [InlineData("realEstate", ProductInterest.RealEstate)]
    [InlineData("music", ProductInterest.Music)]
    [InlineData("martialArts", ProductInterest.MartialArts)]
    [InlineData("other", ProductInterest.Other)]
    public async Task Interest_keys_map_to_enum(string key, ProductInterest expected)
    {
        _notifications.NotifyNewLeadAsync(Arg.Any<Lead>(), Arg.Any<CancellationToken>())
            .Returns(true);
        var sut = CreateSut();
        var request = ValidRequest() with { Interest = key };

        await sut.HandleAsync(request);

        await _notifications.Received(1).NotifyNewLeadAsync(
            Arg.Is<Lead>(l => l.Interest == expected), Arg.Any<CancellationToken>());
    }
}
