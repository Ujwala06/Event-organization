package com.example.backend.config;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.backend.entity.Event;
import com.example.backend.entity.User;
import com.example.backend.enums.EventStatus;
import com.example.backend.enums.Role;
import com.example.backend.repository.EventRepository;
import com.example.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // 1. Seed Users
        if (!userRepository.existsByEmail("admin@gmail.com")) {
            User admin = User.builder()
                    .fullName("Admin")
                    .email("admin@gmail.com")
                    .password(passwordEncoder.encode("admin123"))
                    .phone("1234567890")
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(admin);
            System.out.println("Seeded Admin User");
        }

        if (!userRepository.existsByEmail("student@gmail.com")) {
            User student = User.builder()
                    .fullName("Student")
                    .email("student@gmail.com")
                    .password(passwordEncoder.encode("student123"))
                    .phone("1234567890")
                    .role(Role.STUDENT)
                    .build();
            userRepository.save(student);
            System.out.println("Seeded Student User");
        }

        // 2. Seed Events
        if (eventRepository.count() == 0) {
            List<Event> events = List.of(
                createEvent("Project Expo", "Technical", "VIT Vellore, Tech Hall 1"),
                createEvent("Vibe Coding", "Technical", "VIT Vellore, CSE Lab 3"),
                createEvent("Tickles", "Non-Technical", "VIT Vellore, Amphitheater"),
                createEvent("Ideathon", "Technical", "VIT Vellore, Smart Classroom 1"),
                createEvent("Bottle Storm", "Non-Technical", "VIT Vellore, Outdoors"),
                createEvent("Movie Mania", "Non-Technical", "VIT Vellore, Seminar Hall"),
                createEvent("Treasure Hunt", "Non-Technical", "VIT Vellore, Campus Grounds"),
                createEvent("E-Sports", "Non-Technical", "VIT Vellore, CSE Seminar Hall")
            );
            eventRepository.saveAll(events);
            System.out.println("Seeded 8 Events");
        }
    }

    private Event createEvent(String title, String category, String venue) {
        return Event.builder()
                .title(title)
                .description("Welcome to " + title + " event at EUPHORIA 2K27! Showcase your skills and compete with peers.")
                .category(category)
                .venue(venue)
                .eventDate(LocalDate.of(2027, 2, 20))
                .eventTime(LocalTime.of(9, 0))
                .registrationFee(200.0)
                .maxParticipants(100)
                .availableSeats(100)
                .imageUrl("images/" + title.toLowerCase().replace(" ", "") + ".jpg")
                .status(EventStatus.OPEN)
                .build();
    }
}
