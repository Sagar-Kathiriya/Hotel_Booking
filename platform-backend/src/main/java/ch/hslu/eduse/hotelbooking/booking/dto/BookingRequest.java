package ch.hslu.eduse.hotelbooking.booking.dto;

import java.time.LocalDate;

public record BookingRequest(
        Long roomId,
        LocalDate checkInDate,
        LocalDate checkOutDate,
        String guestFirstName,
        String guestLastName,
        String guestEmail,
        int numberOfGuests,
        String specialRequests
) {}
