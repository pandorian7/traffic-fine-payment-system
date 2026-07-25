package io.galacto.trafficSL.dto.auth;

import java.util.UUID;
import io.galacto.trafficSL.entity.Role;
import io.galacto.trafficSL.entity.User;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserProfileResponse {
    private UUID id;
    private String email;
    private Role role;
    private String fullName;
    private String phoneNumber;
    private String badgeNumber;
    private String licenseNumber;
    private String nic;

    public static UserProfileResponse fromEntity(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole())
                .fullName(user.getProfile() != null ? user.getProfile().getFullName() : null)
                .phoneNumber(user.getProfile() != null ? user.getProfile().getPhoneNumber() : null)
                .badgeNumber(user.getProfile() != null ? user.getProfile().getBadgeNumber() : null)
                .licenseNumber(user.getProfile() != null ? user.getProfile().getLicenseNumber() : null)
                .nic(user.getProfile() != null ? user.getProfile().getNic() : null)
                .build();
    }
}

