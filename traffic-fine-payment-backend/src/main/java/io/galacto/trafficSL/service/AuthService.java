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


    private final PasswordEncoder passwordEncoder;

    private final UserRepository userRepository;

    private final ProfileRepository profileRepository;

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




    /*
     * Driver Registration
     *
     * Creates:
     *
     * users table
     *      |
     *      |-- email
     *      |-- password_hash
     *      |-- DRIVER role
     *
     *
     * profiles table
     *      |
     *      |-- full_name
     *      |-- phone_number
     *
     */
    @Transactional
    public User register(AuthRegisterRequest req) {


        // Create User
        User user = User.builder()
                .email(req.getEmail())
                .passwordHash(
                        passwordEncoder.encode(req.getPassword())
                )
                .role(Role.DRIVER)
                .build();



        // Create Profile
        Profile profile = Profile.builder()
                .fullName(req.getFullName())
                .phoneNumber(req.getPhoneNumber())
                .build();



        // Connect both sides
        user.setProfile(profile);



        // Save user
        // Cascade will save profile also,
        // but keeping profileRepository.save is also safe
        userRepository.save(user);

        profileRepository.save(profile);



        return user;
    }







    /*
     * Login
     *
     * Email + password
     *
     * Authenticate using Spring Security
     *
     * Generate JWT
     *
     * Return token to controller
     *
     */
    public String login(AuthLoginRequest req) {


        UsernamePasswordAuthenticationToken authenticationToken =
                new UsernamePasswordAuthenticationToken(
                        req.getEmail(),
                        req.getPassword()
                );



        Authentication authentication =
                authManager.authenticate(authenticationToken);



        TrafficSLUserDetails userDetails =
                (TrafficSLUserDetails) authentication.getPrincipal();



        return jwtUtils.generateToken(
                userDetails.getUsername(),
                userDetails.getRole()
        );
    }

}