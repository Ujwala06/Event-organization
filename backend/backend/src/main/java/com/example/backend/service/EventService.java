package com.example.backend.service;

import java.util.List;

import com.example.backend.dto.event.CreateEventRequest;
import com.example.backend.dto.event.EventResponse;
import com.example.backend.dto.event.UpdateEventRequest;

public interface EventService {

    EventResponse createEvent(CreateEventRequest request);

    List<EventResponse> getAllEvents();

    EventResponse getEventById(Long id);

    EventResponse updateEvent(Long id, UpdateEventRequest request);

    void deleteEvent(Long id);
}