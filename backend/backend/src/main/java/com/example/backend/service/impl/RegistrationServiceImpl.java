package com.example.backend.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.backend.dto.registration.RegistrationRequest;
import com.example.backend.dto.registration.RegistrationResponse;
import com.example.backend.entity.Event;
import com.example.backend.entity.Registration;
import com.example.backend.entity.User;
import com.example.backend.enums.EventStatus;
import com.example.backend.enums.RegistrationStatus;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.mapper.RegistrationMapper;
import com.example.backend.repository.EventRepository;
import com.example.backend.repository.RegistrationRepository;
import com.example.backend.repository.UserRepository;
import com.example.backend.service.RegistrationService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RegistrationServiceImpl implements RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final RegistrationMapper registrationMapper;

    @Override
    public RegistrationResponse registerForEvent(
            RegistrationRequest request,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Event not found"));

        // Rule 1
        if (event.getStatus() != EventStatus.OPEN) {
            throw new RuntimeException("Registration is closed");
        }

        // Rule 2
        if (event.getAvailableSeats() <= 0) {
            throw new RuntimeException("No seats available");
        }

        // Rule 3
        if (registrationRepository.existsByUserAndEvent(user, event)) {
            throw new RuntimeException(
                    "You have already registered for this event");
        }

        Registration registration = Registration.builder()
                .user(user)
                .event(event)
                .registrationDate(LocalDateTime.now())
                .status(RegistrationStatus.PENDING_PAYMENT)
                .build();

        event.setAvailableSeats(event.getAvailableSeats() - 1);

        eventRepository.save(event);

        Registration savedRegistration =
                registrationRepository.save(registration);

        return registrationMapper.toResponse(savedRegistration);
    }

   @Override
public List<RegistrationResponse> getMyRegistrations(String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                    new ResourceNotFoundException("User not found"));

    return registrationRepository.findByUser(user)
            .stream()
            .map(registrationMapper::toResponse)
            .toList();
}
@Override
public void cancelRegistration(Long registrationId, String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                    new ResourceNotFoundException("User not found"));

    Registration registration = registrationRepository.findById(registrationId)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Registration not found"));

    // Security Check
    if (!registration.getUser().getId().equals(user.getId())) {
        throw new RuntimeException("You cannot cancel another user's registration");
    }

    Event event = registration.getEvent();

    event.setAvailableSeats(event.getAvailableSeats() + 1);

    eventRepository.save(event);

    registration.setStatus(RegistrationStatus.CANCELLED);

    registrationRepository.save(registration);
}
}