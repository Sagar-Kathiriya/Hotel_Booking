package ch.hslu.eduse.hotelbooking.room.dto;

import java.math.BigDecimal;

public record RoomResponse(
        Long id,
        String roomType,
        String displayName,
        BigDecimal pricePerNight,
        int totalRooms,
        int availableRooms,
        String description,
        String amenities
) {}
