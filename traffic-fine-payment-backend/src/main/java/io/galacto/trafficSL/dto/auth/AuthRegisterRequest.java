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

    private String licenseNumber;

    private String badgeNumber;
}

