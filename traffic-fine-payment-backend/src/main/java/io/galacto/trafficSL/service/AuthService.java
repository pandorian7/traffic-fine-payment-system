package io.galacto.trafficSL.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import io.galacto.trafficSL.dto.auth.AuthRegisterRequest;
import io.galacto.trafficSL.entity.Profile;
import io.galacto.trafficSL.entity.Role;
import io.galacto.trafficSL.entity.User;
import io.galacto.trafficSL.repository.ProfileRepository;
import io.galacto.trafficSL.repository.UserRepository;
import jakarta.transaction.Transactional;

@Service
public class AuthService {

    final private PasswordEncoder passwordEncoder;
    final private UserRepository userRepository;
    final private ProfileRepository profileRepository;

    public AuthService(PasswordEncoder passwordEncoder, UserRepository userRepository,
            ProfileRepository profileRepository) {
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
    }

    @Transactional
    public User register(AuthRegisterRequest req) {
        User user = new User();
        user.setEmail(req.getEmail());
        user.setPasswordHash(passwordEncoder.encode(req.getPassword()));
        user.setRole(Role.USER);

        Profile profile = new Profile();
        profile.setFullName(req.getFullName());
        profile.setPhoneNumber(req.getPhoneNumber());
        profile.setUser(user);

        user.setProfile(profile);

        userRepository.save(user);
        profileRepository.save(profile);

        return user;
    }
}
