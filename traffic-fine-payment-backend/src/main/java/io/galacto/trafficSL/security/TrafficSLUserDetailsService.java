package io.galacto.trafficSL.security;

import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import io.galacto.trafficSL.repository.UserRepository;

@Service
public class TrafficSLUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public TrafficSLUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public TrafficSLUserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        
        var UserOpt = userRepository.findByEmail(email);
        if (UserOpt.isEmpty()) {
            throw new UsernameNotFoundException("User not found with email: " + email);
        }

        var user = UserOpt.get();

        return new TrafficSLUserDetails(user);
    }
}
