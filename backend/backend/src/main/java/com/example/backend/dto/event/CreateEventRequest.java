package com.example.backend.dto.event;

import java.time.LocalDate;
import java.time.LocalTime;

import com.example.backend.enums.EventStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

@Data
public class CreateEventRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Venue is required")
    private String venue;

    @NotNull(message = "Event date is required")
    private LocalDate eventDate;

    @NotNull(message = "Event time is required")
    private LocalTime eventTime;

    @PositiveOrZero(message = "Fee cannot be negative")
    private Double registrationFee;

    @Positive(message = "Maximum participants must be greater than zero")
    private Integer maxParticipants;

    private String imageUrl;

    private EventStatus status;
}