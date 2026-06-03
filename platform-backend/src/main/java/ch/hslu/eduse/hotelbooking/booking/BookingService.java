package ch.hslu.eduse.hotelbooking.booking;

import ch.hslu.eduse.hotelbooking.booking.dto.BookingRequest;
import ch.hslu.eduse.hotelbooking.booking.dto.BookingResponse;
import ch.hslu.eduse.hotelbooking.common.exceptions.ResourceNotFoundException;
import ch.hslu.eduse.hotelbooking.room.Room;
import ch.hslu.eduse.hotelbooking.room.RoomRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final BookingMapper bookingMapper;
    private final EmailService emailService;

    public BookingService(BookingRepository bookingRepository,
                          RoomRepository roomRepository,
                          BookingMapper bookingMapper,
                          EmailService emailService) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
        this.bookingMapper = bookingMapper;
        this.emailService = emailService;
    }

    @Transactional
    public BookingResponse create(BookingRequest request) {
        Room room = roomRepository.findById(request.roomId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Room not found: " + request.roomId()));

        // Check availability
        long overlapping = bookingRepository.countOverlappingBookings(
                room.getId(), request.checkInDate(), request.checkOutDate());
        if (overlapping >= room.getTotalRooms()) {
            throw new IllegalStateException("No rooms available for the selected dates.");
        }

        long nights = ChronoUnit.DAYS.between(request.checkInDate(), request.checkOutDate());
        BigDecimal totalPrice = room.getPricePerNight().multiply(BigDecimal.valueOf(nights));

        // Generate a unique confirmation number e.g. HSLU-CH0023
        String shortId = UUID.randomUUID().toString().substring(0, 4).toUpperCase();
        String confirmationNumber = "HSLU-CH-" + shortId;

        Booking booking = new Booking(
                room,
                request.checkInDate(),
                request.checkOutDate(),
                request.guestFirstName(),
                request.guestLastName(),
                request.guestEmail(),
                totalPrice,
                confirmationNumber,
                request.numberOfGuests(),
                request.specialRequests()
        );

        BookingResponse response = bookingMapper.toResponse(bookingRepository.save(booking));
        emailService.sendBookingConfirmation(response);
        return response;
    }

    public BookingResponse findByConfirmationNumber(String confirmationNumber) {
        Booking booking = bookingRepository.findByConfirmationNumber(confirmationNumber)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found: " + confirmationNumber));
        return bookingMapper.toResponse(booking);
    }

    public List<BookingResponse> findBookingsByGuestEmail(String guestEmail) {
        return bookingRepository.findByGuestEmail(guestEmail).stream()
                .map(bookingMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public void cancelBooking(String confirmationNumber, String guestEmail) {
        Booking booking = bookingRepository.findByConfirmationNumber(confirmationNumber)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found: " + confirmationNumber));

        if (!booking.getGuestEmail().equalsIgnoreCase(guestEmail)) {
            throw new SecurityException("You are not authorized to cancel this booking.");
        }

        bookingRepository.delete(booking);
        // Optionally, send a cancellation email
        // emailService.sendBookingCancellation(bookingMapper.toResponse(booking));
    }
}
