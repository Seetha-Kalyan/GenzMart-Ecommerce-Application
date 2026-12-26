package genzmart.service;

import genzmart.entity.PasswordResetToken;
import genzmart.entity.User;
import genzmart.repository.CustomerRepository;
import genzmart.repository.PasswordResetTokenRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Instant;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

class ForgotPasswordServiceTest {
    private CustomerRepository customerRepository;
    private PasswordResetTokenRepository tokenRepository;
    private PasswordEncoder passwordEncoder;
    private JavaMailSender mailSender;
    private ForgotPasswordService service;

    @BeforeEach
    void setUp() {
        customerRepository = mock(CustomerRepository.class);
        tokenRepository = mock(PasswordResetTokenRepository.class);
        passwordEncoder = mock(PasswordEncoder.class);
        mailSender = mock(JavaMailSender.class);
        service = new ForgotPasswordService(
                customerRepository,
                tokenRepository,
                passwordEncoder,
                mailSender,
                "http://localhost:5173/reset-password",
                "noreply@example.com"
        );
    }

    @Test
    void unknownEmailDoesNotCreateTokenOrSendEmail() {
        when(customerRepository.findUserByEmail("missing@example.com")).thenReturn(null);

        service.requestPasswordReset("missing@example.com");

        verifyNoInteractions(tokenRepository, mailSender);
    }

    @Test
    void resetPasswordEncodesNewPasswordAndConsumesToken() {
        User user = new User();
        PasswordResetToken token = new PasswordResetToken();
        token.setUser(user);
        token.setExpiresAt(Instant.now().plusSeconds(60));
        when(tokenRepository.findByTokenHash(anyString())).thenReturn(Optional.of(token));
        when(passwordEncoder.encode("new-password")).thenReturn("encoded-password");

        service.resetPassword("single-use-token", "new-password");

        assertEquals("encoded-password", user.getPassword());
        verify(customerRepository).save(user);
        verify(tokenRepository).delete(token);
    }
}
