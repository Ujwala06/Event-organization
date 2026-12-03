package com.example.backend.dto.registration;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegistrationRequest {

    @NotNull(message = "Event Id is required")
    private Long eventId;
}