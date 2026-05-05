package ch.hslu.eduse.hotelbooking.room;

import ch.hslu.eduse.hotelbooking.room.dto.RoomResponse;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<RoomResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.findById(id));
    }

    /**
     * GET /api/rooms                              → all rooms
     * GET /api/rooms?checkIn=2025-10-13&checkOut=2025-10-15  → available rooms only
     */
    @GetMapping
    public ResponseEntity<List<RoomResponse>> findRooms(
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut
    ) {
        if (checkIn != null && checkOut != null) {
            return ResponseEntity.ok(roomService.findAvailable(checkIn, checkOut));
        }
        return ResponseEntity.ok(roomService.findAll());
    }
}
