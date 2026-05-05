package ch.hslu.eduse.hotelbooking.room;

public enum RoomType {
    STANDARD_ROOM("Standard Room"),
    DELUXE_SUITE("Deluxe Suite");

    private final String displayName;

    RoomType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
