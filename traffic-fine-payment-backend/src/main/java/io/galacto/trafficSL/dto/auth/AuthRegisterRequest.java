package io.galacto.trafficSL.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class AuthRegisterRequest {

    @Email
    @NotBlank
    private String email;

    @NotBlank
    private String password;

    @NotBlank
    private String fullName;

    @NotBlank
    @Pattern(
        regexp = "^(?:\\+94|0)?7\\d{8}$",
        message = "Invalid Sri Lankan mobile number"
    )
    private String phoneNumber;

    /*
     * Registration now creates officers as well as drivers (AuthService assigns
     * OFFICER by email), so the role-specific identifiers below cannot be
     * mandatory — an officer has no licence or NIC, and a driver has no badge.
     * @Pattern permits null, so each value is format-checked only when supplied.
     */

    /** Sri Lankan driving licence number, e.g. B1234567. Drivers only. */
    @Pattern(
        regexp = "^[A-Za-z]\\d{7}$",
        message = "Invalid driving licence number (expected format: B1234567)"
    )
    private String licenseNumber;

    /**
     * National Identity Card number — either the old 9-digit form ending in
     * V or X, or the new 12-digit form. Drivers only.
     */
    @Pattern(
        regexp = "^(?:\\d{9}[VvXx]|\\d{12})$",
        message = "Invalid NIC (expected 9 digits followed by V/X, or 12 digits)"
    )
    private String nic;

    /** Police badge number. Officers only. */
    private String badgeNumber;
}

