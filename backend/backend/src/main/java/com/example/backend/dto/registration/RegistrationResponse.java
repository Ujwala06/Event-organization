package com.example.backend.dto.registration;

import java.time.LocalDateTime;

import com.example.backend.enums.RegistrationStatus;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RegistrationResponse {

    private Long registrationId;

    private Long userId;

    private String userName;

    private Long eventId;

    private String eventTitle;

    private LocalDateTime registrationDate;

    private RegistrationStatus status;
}