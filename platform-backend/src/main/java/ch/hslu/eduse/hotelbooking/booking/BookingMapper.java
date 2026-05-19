package ch.hslu.eduse.hotelbooking.booking;

import ch.hslu.eduse.hotelbooking.booking.dto.BookingResponse;
import org.springframework.stereotype.Component;

import java.time.temporal.ChronoUnit;

@Component
public class BookingMapper {

    public BookingResponse toResponse(Booking booking) {
        long nights = ChronoUnit.DAYS.between(booking.getCheckInDate(), booking.getCheckOutDate());
        return new BookingResponse(
                booking.getId(),
                booking.getConfirmationNumber(),
                booking.getRoom().getRoomType().name(),
                booking.getRoom().getRoomType().getDisplayName(),
                booking.getCheckInDate(),
                booking.getCheckOutDate(),
                booking.getGuestFirstName(),
                booking.getGuestLastName(),
                booking.getGuestEmail(),
                booking.getTotalPrice(),
                nights,
                booking.getNumberOfGuests(),
                booking.getSpecialRequests()
        );
    }
}
