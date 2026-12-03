package com.example.backend.mapper;

import org.springframework.stereotype.Component;

import com.example.backend.dto.event.CreateEventRequest;
import com.example.backend.dto.event.EventResponse;
import com.example.backend.entity.Event;

@Component
public class EventMapper {
       // DTO -> Entity
    public Event toEntity(CreateEventRequest request) {

        return Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .venue(request.getVenue())
                .eventDate(request.getEventDate())
                .eventTime(request.getEventTime())
                .registrationFee(request.getRegistrationFee())
                .maxParticipants(request.getMaxParticipants())
                .availableSeats(request.getMaxParticipants())
                .imageUrl(request.getImageUrl())
                .status(request.getStatus())
                .build();
    }
    public EventResponse toResponse(Event event) {
        return EventResponse.builder()
                .id(event.getId())
                .title(event.getTitle())
                .description(event.getDescription())
                .category(event.getCategory())
                .venue(event.getVenue())
                .eventDate(event.getEventDate())
                .eventTime(event.getEventTime())
                .registrationFee(event.getRegistrationFee())
                .maxParticipants(event.getMaxParticipants())
                .availableSeats(event.getAvailableSeats())
                .imageUrl(event.getImageUrl())
                .status(event.getStatus())
                .build();
    }
}
