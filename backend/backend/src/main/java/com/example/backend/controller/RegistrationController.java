package com.example.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.registration.RegistrationRequest;
import com.example.backend.dto.registration.RegistrationResponse;
import com.example.backend.service.RegistrationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/registrations")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationController {

    private final RegistrationService registrationService;

    // Temporary: email passed as request parameter
    @PostMapping
    public RegistrationResponse register(
            @RequestBody RegistrationRequest request,
            @RequestParam String email) {

        return registrationService.registerForEvent(request, email);
    }

    @GetMapping("/my")
    public List<RegistrationResponse> getMyRegistrations(
            @RequestParam String email) {

        return registrationService.getMyRegistrations(email);
    }

    @DeleteMapping("/{id}")
    public String cancelRegistration(
            @PathVariable Long id,
            @RequestParam String email) {

        registrationService.cancelRegistration(id, email);

        return "Registration Cancelled Successfully";
    }
}