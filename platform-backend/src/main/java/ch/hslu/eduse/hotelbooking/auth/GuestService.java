package ch.hslu.eduse.hotelbooking.auth;

import ch.hslu.eduse.hotelbooking.auth.dto.AuthResponse;
import ch.hslu.eduse.hotelbooking.auth.dto.LoginRequest;
import ch.hslu.eduse.hotelbooking.auth.dto.RegisterRequest;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class GuestService implements UserDetailsService {

    private final GuestRepository guestRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public GuestService(GuestRepository guestRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.guestRepository = guestRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {
        if (guestRepository.existsByEmail(request.email().toLowerCase())) {
            throw new IllegalStateException("An account with this email already exists");
        }
        Guest guest = new Guest();
        guest.setFirstName(request.firstName().trim());
        guest.setLastName(request.lastName().trim());
        guest.setEmail(request.email().toLowerCase().trim());
        guest.setPassword(passwordEncoder.encode(request.password()));
        guestRepository.save(guest);
        String token = jwtService.generateToken(guest.getEmail());
        return new AuthResponse(token, guest.getEmail(), guest.getFirstName(), guest.getLastName());
    }

    public AuthResponse login(LoginRequest request) {
        Guest guest = guestRepository.findByEmail(request.email().toLowerCase().trim())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));
        if (!passwordEncoder.matches(request.password(), guest.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }
        String token = jwtService.generateToken(guest.getEmail());
        return new AuthResponse(token, guest.getEmail(), guest.getFirstName(), guest.getLastName());
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Guest guest = guestRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Guest not found: " + email));
        return User.withUsername(guest.getEmail())
                .password(guest.getPassword())
                .roles("GUEST")
                .build();
    }
}
