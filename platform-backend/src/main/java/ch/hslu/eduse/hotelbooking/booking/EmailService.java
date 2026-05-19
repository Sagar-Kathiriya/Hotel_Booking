package ch.hslu.eduse.hotelbooking.booking;

import ch.hslu.eduse.hotelbooking.booking.dto.BookingResponse;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;

@Service
public class EmailService {

    private static final DateTimeFormatter DATE_FMT =
            DateTimeFormatter.ofPattern("EEE, d MMM yyyy");

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromAddress;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendBookingConfirmation(BookingResponse booking) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromAddress);
            helper.setTo(booking.guestEmail());
            helper.setSubject("Booking Confirmed – " + booking.confirmationNumber());
            helper.setText(buildHtml(booking), true);

            mailSender.send(message);
        } catch (Exception e) {
            // Catch ALL exceptions (including Spring's MailSendException which is a RuntimeException)
            // so a mail failure never rolls back the booking transaction
            System.err.println("Failed to send confirmation email: " + e.getMessage());
        }
    }

    private String buildHtml(BookingResponse b) {
        long nights = b.nights();
        String checkIn  = b.checkInDate().format(DATE_FMT);
        String checkOut = b.checkOutDate().format(DATE_FMT);
        String total    = String.format("CHF %.2f", b.totalPrice().doubleValue());
        String specialRequests = b.specialRequests() != null && !b.specialRequests().isBlank()
                ? "<tr><td style='padding:6px 0;color:#888;font-size:13px;'>Special Requests</td>"
                  + "<td style='padding:6px 0;font-size:13px;color:#2c3e50;'>" + b.specialRequests() + "</td></tr>"
                : "";

        return """
            <!DOCTYPE html>
            <html lang="en">
            <body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,sans-serif;">
              <table width="100%%" cellpadding="0" cellspacing="0" style="background:#f4f6f8;padding:40px 0;">
                <tr><td align="center">
                  <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.08);">

                    <!-- Header -->
                    <tr>
                      <td style="background:linear-gradient(135deg,#27ae60,#2ecc71);padding:36px 40px;text-align:center;">
                        <p style="margin:0 0 8px;font-size:32px;">✓</p>
                        <h1 style="margin:0;color:#fff;font-size:22px;font-weight:700;">Booking Confirmed!</h1>
                        <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">
                          Thank you, %s. Your stay at HSLU City Hotel is booked.
                        </p>
                      </td>
                    </tr>

                    <!-- Confirmation number -->
                    <tr>
                      <td style="padding:24px 40px 0;text-align:center;">
                        <p style="margin:0 0 4px;font-size:11px;color:#aaa;letter-spacing:1.5px;text-transform:uppercase;">Booking ID</p>
                        <p style="margin:0;font-size:26px;font-weight:800;letter-spacing:3px;color:#27ae60;">%s</p>
                      </td>
                    </tr>

                    <!-- Divider -->
                    <tr><td style="padding:20px 40px 0;"><hr style="border:none;border-top:1px solid #f0f0f0;margin:0;"/></td></tr>

                    <!-- Details table -->
                    <tr>
                      <td style="padding:20px 40px 28px;">
                        <table width="100%%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="padding:6px 0;color:#888;font-size:13px;">Room</td>
                            <td style="padding:6px 0;font-size:13px;color:#2c3e50;font-weight:600;">%s</td>
                          </tr>
                          <tr>
                            <td style="padding:6px 0;color:#888;font-size:13px;">Check-in</td>
                            <td style="padding:6px 0;font-size:13px;color:#2c3e50;">%s</td>
                          </tr>
                          <tr>
                            <td style="padding:6px 0;color:#888;font-size:13px;">Check-out</td>
                            <td style="padding:6px 0;font-size:13px;color:#2c3e50;">%s</td>
                          </tr>
                          <tr>
                            <td style="padding:6px 0;color:#888;font-size:13px;">Duration</td>
                            <td style="padding:6px 0;font-size:13px;color:#2c3e50;">%d night%s</td>
                          </tr>
                          <tr>
                            <td style="padding:6px 0;color:#888;font-size:13px;">Guests</td>
                            <td style="padding:6px 0;font-size:13px;color:#2c3e50;">%d</td>
                          </tr>
                          %s
                        </table>
                      </td>
                    </tr>

                    <!-- Total price -->
                    <tr>
                      <td style="padding:0 40px 28px;">
                        <table width="100%%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">
                          <tr>
                            <td style="padding:14px 16px;font-size:14px;color:#64748b;font-weight:600;">Total Amount</td>
                            <td style="padding:14px 16px;font-size:18px;font-weight:800;color:#2c3e50;text-align:right;">%s</td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="background:#f8fafc;padding:20px 40px;text-align:center;border-top:1px solid #f0f0f0;">
                        <p style="margin:0;font-size:12px;color:#aaa;">
                          HSLU City Hotel · Lucerne, Switzerland<br/>
                          Questions? Contact us at hotel@hslu.ch
                        </p>
                      </td>
                    </tr>

                  </table>
                </td></tr>
              </table>
            </body>
            </html>
            """.formatted(
                b.guestFirstName(),
                b.confirmationNumber(),
                b.roomDisplayName(),
                checkIn,
                checkOut,
                nights, nights != 1 ? "s" : "",
                b.numberOfGuests(),
                specialRequests,
                total
        );
    }
}
