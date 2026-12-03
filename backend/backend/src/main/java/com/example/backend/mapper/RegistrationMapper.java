package com.example.backend.mapper;

import org.springframework.stereotype.Component;

import com.example.backend.dto.registration.RegistrationResponse;
import com.example.backend.entity.Registration;

@Component
public class RegistrationMapper {

    public RegistrationResponse toResponse(Registration registration) {

        return RegistrationResponse.builder()
                .registrationId(registration.getId())
                .userId(registration.getUser().getId())
                .userName(registration.getUser().getFullName())
                .eventId(registration.getEvent().getId())
                .eventTitle(registration.getEvent().getTitle())
                .registrationDate(registration.getRegistrationDate())
                .status(registration.getStatus())
                .build();
    }
}