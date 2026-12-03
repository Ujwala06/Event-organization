package com.example.backend.service;

import java.util.List;

import com.example.backend.dto.registration.RegistrationRequest;
import com.example.backend.dto.registration.RegistrationResponse;

public interface RegistrationService {

    RegistrationResponse registerForEvent(
            RegistrationRequest request,
            String email);

    List<RegistrationResponse> getMyRegistrations(String email);

    void cancelRegistration(Long registrationId, String email);

}