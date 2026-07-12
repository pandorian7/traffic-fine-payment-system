package io.galacto.trafficSL.entity;

import java.util.UUID;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Convert(converter = RoleAttributeConverter.class)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private Role role = Role.DRIVER;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Profile profile;

    /*
     * Helper method to keep both sides of the relationship synchronized
     * when creating a user with a profile.
     */
    public void setProfile(Profile profile) {
        this.profile = profile;

        if (profile != null && profile.getUser() != this) {
            profile.setUser(this);
        }
    }
}