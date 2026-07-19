package com.shivansh.backend.config;

import com.shivansh.backend.entity.Role;
import com.shivansh.backend.entity.User;
import com.shivansh.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if admin user already exists
        if (userRepository.findByEmail("admin@codeassistant.com").isEmpty()) {
            log.info("Admin user not found. Seeding default admin user...");
            
            User admin = new User();
            admin.setName("System Administrator");
            admin.setEmail("admin@codeassistant.com");
            admin.setPassword(passwordEncoder.encode("Admin@1234")); // Default password
            admin.setRole(Role.ADMIN);
            
            userRepository.save(admin);
            log.info("Default admin user created: admin@codeassistant.com / Admin@1234");
        }
    }
}
