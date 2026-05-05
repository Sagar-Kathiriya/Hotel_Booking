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
import java.util.UUID;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final BookingMapper bookingMapper;

    public BookingService(BookingRepository bookingRepository,
                          RoomRepository roomRepository,
                          BookingMapper bookingMapper) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
        this.bookingMapper = bookingMapper;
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
                totalPrice,
                confirmationNumber,
                request.numberOfGuests(),
                request.specialRequests()
        );

        return bookingMapper.toResponse(bookingRepository.save(booking));
    }

    public BookingResponse findByConfirmationNumber(String confirmationNumber) {
        Booking booking = bookingRepository.findByConfirmationNumber(confirmationNumber)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found: " + confirmationNumber));
        return bookingMapper.toResponse(booking);
    }
}
