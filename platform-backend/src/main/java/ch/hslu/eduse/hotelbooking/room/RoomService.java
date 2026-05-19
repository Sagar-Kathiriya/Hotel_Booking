package ch.hslu.eduse.hotelbooking.room;

import ch.hslu.eduse.hotelbooking.booking.BookingRepository;
import ch.hslu.eduse.hotelbooking.common.exceptions.ResourceNotFoundException;
import ch.hslu.eduse.hotelbooking.room.dto.RoomResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class RoomService {

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;
    private final RoomMapper roomMapper;

    public RoomService(RoomRepository roomRepository,
                       BookingRepository bookingRepository,
                       RoomMapper roomMapper) {
        this.roomRepository = roomRepository;
        this.bookingRepository = bookingRepository;
        this.roomMapper = roomMapper;
    }

    /**
     * Returns all rooms with availableRooms = totalRooms (no date filter).
     */
    public List<RoomResponse> findAll() {
        return roomRepository.findAll().stream()
                .map(room -> roomMapper.toResponse(room, room.getTotalRooms()))
                .toList();
    }

    public RoomResponse findById(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found: " + id));
        return roomMapper.toResponse(room, room.getTotalRooms());
    }

    /**
     * Returns rooms that have at least one room available for the given date range.
     */
    public List<RoomResponse> findAvailable(LocalDate checkIn, LocalDate checkOut) {
        return roomRepository.findAll().stream()
                .map(room -> {
                    long booked = bookingRepository.countOverlappingBookings(
                            room.getId(), checkIn, checkOut);
                    int available = room.getTotalRooms() - (int) booked;
                    return roomMapper.toResponse(room, available);
                })
                .filter(r -> r.availableRooms() > 0)
                .toList();
    }
}
