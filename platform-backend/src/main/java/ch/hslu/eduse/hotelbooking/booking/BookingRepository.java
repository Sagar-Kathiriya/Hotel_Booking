package ch.hslu.eduse.hotelbooking.booking;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    Optional<Booking> findByConfirmationNumber(String confirmationNumber);

    List<Booking> findByGuestEmail(String guestEmail);

    /**
     * Counts bookings for a given room that overlap with [checkIn, checkOut).
     * Overlap condition: existing.checkIn < requested.checkOut
     *                AND existing.checkOut > requested.checkIn
     */
    @Query("SELECT COUNT(b) FROM Booking b " +
           "WHERE b.room.id = :roomId " +
           "AND b.checkInDate < :checkOut " +
           "AND b.checkOutDate > :checkIn")
    long countOverlappingBookings(
            @Param("roomId") Long roomId,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut
    );
}
