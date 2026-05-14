package ch.hslu.eduse.hotelbooking.auth.dto;

public record RegisterRequest(
        String firstName,
        String lastName,
        String email,
        String password
) {}
