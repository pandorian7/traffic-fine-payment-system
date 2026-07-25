package io.galacto.trafficSL.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "phone_number", nullable = false, length = 15)
    private String phoneNumber;

    @Column(name = "badge_number", unique = true, length = 30)
    private String badgeNumber;

    @Column(name = "license_number", unique = true, length = 30)
    private String licenseNumber;

    /**
     * National Identity Card number. Nullable because officer and admin
     * profiles are provisioned without one; the registration DTO requires it
     * for drivers, which is the only path that creates USER accounts.
     */
    @Column(name = "nic", unique = true, length = 12)
    private String nic;
}