package ch.hslu.eduse.hotelbooking.auth.dto;

public record AuthResponse(
        String token,
        String email,
        String firstName,
        String lastName
) {}
