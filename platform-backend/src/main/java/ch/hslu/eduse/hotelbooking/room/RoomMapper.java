package ch.hslu.eduse.hotelbooking.room;

import ch.hslu.eduse.hotelbooking.room.dto.RoomResponse;
import org.springframework.stereotype.Component;

@Component
public class RoomMapper {

    public RoomResponse toResponse(Room room, int availableRooms) {
        return new RoomResponse(
                room.getId(),
                room.getRoomType().name(),
                room.getRoomType().getDisplayName(),
                room.getPricePerNight(),
                room.getTotalRooms(),
                availableRooms,
                room.getDescription(),
                room.getAmenities()
        );
    }
}
