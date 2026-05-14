package ch.hslu.eduse.hotelbooking.auth;

import ch.hslu.eduse.hotelbooking.auth.dto.AuthResponse;
import ch.hslu.eduse.hotelbooking.auth.dto.LoginRequest;
import ch.hslu.eduse.hotelbooking.auth.dto.RegisterRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class GuestController {

    private final GuestService guestService;

    public GuestController(GuestService guestService) {
        this.guestService = guestService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.status(201).body(guestService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(guestService.login(request));
    }
}
