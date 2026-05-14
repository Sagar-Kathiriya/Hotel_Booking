package ch.hslu.eduse.hotelbooking.auth.dto;

public record LoginRequest(
        String email,
        String password
) {}
