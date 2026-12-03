package com.example.backend.dto.event;

import java.time.LocalDate;
import java.time.LocalTime;

import com.example.backend.enums.EventStatus;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class EventResponse {

    private Long id;

    private String title;

    private String description;

    private String category;

    private String venue;

    private LocalDate eventDate;

    private LocalTime eventTime;

    private Double registrationFee;

    private Integer maxParticipants;

    private Integer availableSeats;

    private String imageUrl;

    private EventStatus status;
}