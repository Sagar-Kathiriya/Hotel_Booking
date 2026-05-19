package ch.hslu.eduse.hotelbooking.booking.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record BookingResponse(
        Long id,
        String confirmationNumber,
        String roomType,
        String roomDisplayName,
        LocalDate checkInDate,
        LocalDate checkOutDate,
        String guestFirstName,
        String guestLastName,
        String guestEmail,
        BigDecimal totalPrice,
        long nights,
        int numberOfGuests,
        String specialRequests
) {}
