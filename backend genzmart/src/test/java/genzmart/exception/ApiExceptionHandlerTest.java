package genzmart.exception;

import genzmart.controller.ForgotPasswordController;
import genzmart.service.ForgotPasswordService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.server.ResponseStatusException;

import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class ApiExceptionHandlerTest {
    private ForgotPasswordService forgotPasswordService;
    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        forgotPasswordService = mock(ForgotPasswordService.class);
        mockMvc = MockMvcBuilders
                .standaloneSetup(new ForgotPasswordController(forgotPasswordService))
                .setControllerAdvice(new ApiExceptionHandler())
                .build();
    }

    @Test
    void preservesResponseStatusExceptionStatusAndMessage() throws Exception {
        doThrow(new ResponseStatusException(
                HttpStatus.SERVICE_UNAVAILABLE,
                "Unable to send the password reset email right now"
        )).when(forgotPasswordService).requestPasswordReset("user@example.com");

        mockMvc.perform(post("/api/forgotpassword")
                        .contentType("application/json")
                        .content("{\"email\":\"user@example.com\"}"))
                .andExpect(status().isServiceUnavailable())
                .andExpect(jsonPath("$.status").value(503))
                .andExpect(jsonPath("$.message")
                        .value("Unable to send the password reset email right now"))
                .andExpect(jsonPath("$.path").value("/api/forgotpassword"));
    }
}
