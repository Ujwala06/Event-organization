package com.example.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.event.CreateEventRequest;
import com.example.backend.dto.event.EventResponse;
import com.example.backend.dto.event.UpdateEventRequest;
import com.example.backend.service.EventService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class EventController {

    private final EventService eventService;

    // Create Event
    @PostMapping
    public EventResponse createEvent(@Valid @RequestBody CreateEventRequest request) {
        return eventService.createEvent(request);
    }

    // Get All Events
    @GetMapping
    public List<EventResponse> getAllEvents() {
        return eventService.getAllEvents();
    }
    @GetMapping("/{id}")
public EventResponse getEventById(@PathVariable Long id) {
    return eventService.getEventById(id);
}
@PutMapping("/{id}")
public EventResponse updateEvent(
        @PathVariable Long id,
        @RequestBody UpdateEventRequest request) {

    return eventService.updateEvent(id, request);
}
@DeleteMapping("/{id}")
public String deleteEvent(@PathVariable Long id) {

    eventService.deleteEvent(id);

    return "Event Deleted Successfully";
}
}