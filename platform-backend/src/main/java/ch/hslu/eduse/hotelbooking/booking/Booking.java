package ch.hslu.eduse.hotelbooking.booking;

import ch.hslu.eduse.hotelbooking.room.Room;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;

    @Column(nullable = false)
    private LocalDate checkInDate;

    @Column(nullable = false)
    private LocalDate checkOutDate;

    @Column(nullable = false)
    private String guestFirstName;

    @Column(nullable = false)
    private String guestLastName;

    @Column(nullable = false)
    private String guestEmail;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalPrice;

    @Column(nullable = false, unique = true)
    private String confirmationNumber;

    @Column(nullable = false)
    private int numberOfGuests;

    @Column(length = 500)
    private String specialRequests;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    protected Booking() {
        // JPA requires no-arg constructor
    }

    public Booking(Room room, LocalDate checkInDate, LocalDate checkOutDate,
                   String guestFirstName, String guestLastName, String guestEmail,
                   BigDecimal totalPrice, String confirmationNumber,
                   int numberOfGuests, String specialRequests) {
        this.room = room;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.guestFirstName = guestFirstName;
        this.guestLastName = guestLastName;
        this.guestEmail = guestEmail;
        this.totalPrice = totalPrice;
        this.confirmationNumber = confirmationNumber;
        this.numberOfGuests = numberOfGuests;
        this.specialRequests = specialRequests;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public Room getRoom() { return room; }
    public LocalDate getCheckInDate() { return checkInDate; }
    public LocalDate getCheckOutDate() { return checkOutDate; }
    public String getGuestFirstName() { return guestFirstName; }
    public String getGuestLastName() { return guestLastName; }
    public String getGuestEmail() { return guestEmail; }
    public BigDecimal getTotalPrice() { return totalPrice; }
    public String getConfirmationNumber() { return confirmationNumber; }
    public int getNumberOfGuests() { return numberOfGuests; }
    public String getSpecialRequests() { return specialRequests; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
