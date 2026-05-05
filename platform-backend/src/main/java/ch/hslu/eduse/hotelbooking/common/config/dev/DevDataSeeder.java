package ch.hslu.eduse.hotelbooking.common.config.dev;

import ch.hslu.eduse.hotelbooking.room.Room;
import ch.hslu.eduse.hotelbooking.room.RoomRepository;
import ch.hslu.eduse.hotelbooking.room.RoomType;
import jakarta.transaction.Transactional;
import org.jspecify.annotations.NonNull;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@Profile("dev")
public class DevDataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DevDataSeeder.class);

    private final RoomRepository roomRepository;

    public DevDataSeeder(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    @Override
    @Transactional
    public void run(String @NonNull ... args) {
        if (roomRepository.count() > 0) {
            log.info("Database already seeded - skipping.");
            return;
        }
        seed();
    }

    public void seed() {
        log.info("Seeding development database ...");

        roomRepository.save(new Room(
                RoomType.STANDARD_ROOM,
                BigDecimal.valueOf(140),
                8,
                "Cozy room with 1 double bed, ideal for couples or solo travellers.",
                "1 double bed, free WiFi, air conditioning, flat-screen TV"
        ));

        roomRepository.save(new Room(
                RoomType.DELUXE_SUITE,
                BigDecimal.valueOf(360),
                2,
                "Spacious suite with stunning lake view and premium amenities.",
                "1 large double bed, lake view, jacuzzi, free WiFi, minibar, flat-screen TV"
        ));

        log.info("Seeded {} rooms.", roomRepository.count());
    }
}
