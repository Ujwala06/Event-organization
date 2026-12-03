package com.example.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.registration.RegistrationResponse;
import com.example.backend.repository.RegistrationRepository;
import com.example.backend.mapper.RegistrationMapper;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AdminController {

    private final RegistrationRepository registrationRepository;
    private final RegistrationMapper registrationMapper;

    @GetMapping("/registrations")
    public List<RegistrationResponse> getAllRegistrations() {
        return registrationRepository.findAll()
                .stream()
                .map(registrationMapper::toResponse)
                .toList();
    }
}
