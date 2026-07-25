package io.galacto.trafficSL.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import io.galacto.trafficSL.dto.auth.AuthLoginRequest;
import io.galacto.trafficSL.dto.auth.AuthRegisterRequest;
import io.galacto.trafficSL.entity.Profile;
import io.galacto.trafficSL.entity.Role;
import io.galacto.trafficSL.entity.User;
import io.galacto.trafficSL.repository.ProfileRepository;
import io.galacto.trafficSL.repository.UserRepository;
import io.galacto.trafficSL.security.JwtUtils;
import io.galacto.trafficSL.security.TrafficSLUserDetails;
import jakarta.transaction.Transactional;

@Service
public class AuthService {

    final private PasswordEncoder passwordEncoder;
    final private UserRepository userRepository;
    final private ProfileRepository profileRepository;
    private final AuthenticationManager authManager;
    private final JwtUtils jwtUtils;

    public AuthService(
        PasswordEncoder passwordEncoder, 
        UserRepository userRepository,
            ProfileRepository profileRepository, 
            AuthenticationManager authManager,
            JwtUtils jwtUtils
    ) {
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.authManager = authManager;
        this.jwtUtils = jwtUtils;
    }

    @Transactional
    public User register(AuthRegisterRequest req) {
        User user = new User();
        user.setEmail(req.getEmail());
        user.setPasswordHash(passwordEncoder.encode(req.getPassword()));
        
        if (req.getEmail().toLowerCase().contains("police")) {
            user.setRole(Role.OFFICER);
        } else {
            user.setRole(Role.USER);
        }

        Profile profile = new Profile();
        profile.setFullName(req.getFullName());
        profile.setPhoneNumber(req.getPhoneNumber());
        profile.setLicenseNumber(req.getLicenseNumber());
        profile.setNic(req.getNic());
        profile.setBadgeNumber(req.getBadgeNumber());
        profile.setUser(user);

        user.setProfile(profile);


        userRepository.save(user);
        profileRepository.save(profile);

        return user;
    }

    @Transactional
    public String login(AuthLoginRequest req) {

        var token = new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword());
        Authentication authentication = authManager.authenticate(token);
        TrafficSLUserDetails userDetails = (TrafficSLUserDetails) authentication.getPrincipal();

        return jwtUtils.generateToken(userDetails.getUsername(), userDetails.getRole());
    }
}
