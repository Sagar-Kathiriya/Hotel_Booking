package ch.hslu.eduse.hotelbooking.booking;

import ch.hslu.eduse.hotelbooking.booking.dto.BookingRequest;
import ch.hslu.eduse.hotelbooking.booking.dto.BookingResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<BookingResponse> create(@RequestBody BookingRequest request) {
        BookingResponse created = bookingService.create(request);
        return ResponseEntity
                .created(URI.create("/api/bookings/" + created.confirmationNumber()))
                .body(created);
    }

    @GetMapping("/{confirmationNumber}")
    public ResponseEntity<BookingResponse> findByConfirmationNumber(
            @PathVariable String confirmationNumber) {
        return ResponseEntity.ok(bookingService.findByConfirmationNumber(confirmationNumber));
    }

    @GetMapping
    public ResponseEntity<List<BookingResponse>> findByEmail(@RequestParam String email) {
        return ResponseEntity.ok(bookingService.findBookingsByGuestEmail(email));
    }

    @DeleteMapping("/{confirmationNumber}")
    public ResponseEntity<Void> cancel(
            @PathVariable String confirmationNumber,
            @RequestParam String email) {
        bookingService.cancelBooking(confirmationNumber, email);
        return ResponseEntity.noContent().build();
    }
}
