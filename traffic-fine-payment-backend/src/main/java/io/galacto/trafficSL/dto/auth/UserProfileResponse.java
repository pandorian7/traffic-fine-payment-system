package io.galacto.trafficSL.dto.auth;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserProfileResponse {

    private String email;

    private String fullName;

    private String phoneNumber;

    private String role;
}
