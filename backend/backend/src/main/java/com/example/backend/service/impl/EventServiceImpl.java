package com.example.backend.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.backend.dto.event.CreateEventRequest;
import com.example.backend.dto.event.EventResponse;
import com.example.backend.dto.event.UpdateEventRequest;
import com.example.backend.entity.Event;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.mapper.EventMapper;
import com.example.backend.repository.EventRepository;
import com.example.backend.service.EventService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final EventMapper eventMapper;

    @Override
    public EventResponse createEvent(CreateEventRequest request) {

        Event event = eventMapper.toEntity(request);

        Event savedEvent = eventRepository.save(event);

        return eventMapper.toResponse(savedEvent);
    }

    @Override
    public List<EventResponse> getAllEvents() {

        return eventRepository.findAll()
                .stream()
                .map(eventMapper::toResponse)
                .toList();
    }

   @Override
public EventResponse getEventById(Long id) {

    Event event = eventRepository.findById(id)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found with id : " + id));

    return eventMapper.toResponse(event);
}

  @Override
public EventResponse updateEvent(Long id, UpdateEventRequest request) {

    Event event = eventRepository.findById(id)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found with id : " + id));

    event.setTitle(request.getTitle());
    event.setDescription(request.getDescription());
    event.setCategory(request.getCategory());
    event.setVenue(request.getVenue());
    event.setEventDate(request.getEventDate());
    event.setEventTime(request.getEventTime());
    event.setRegistrationFee(request.getRegistrationFee());
    event.setMaxParticipants(request.getMaxParticipants());
    event.setAvailableSeats(request.getAvailableSeats());
    event.setImageUrl(request.getImageUrl());
    event.setStatus(request.getStatus());

    Event updatedEvent = eventRepository.save(event);

    return eventMapper.toResponse(updatedEvent);
}
   @Override
public void deleteEvent(Long id) {

    Event event = eventRepository.findById(id)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found with id : " + id));

    eventRepository.delete(event);
}
}