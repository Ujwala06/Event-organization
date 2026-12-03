package com.example.backend.service.impl;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.backend.dto.payment.CreatePaymentRequest;
import com.example.backend.dto.payment.PaymentResponse;
import com.example.backend.entity.Payment;
import com.example.backend.entity.Registration;
import com.example.backend.enums.PaymentStatus;
import com.example.backend.enums.RegistrationStatus;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.mapper.PaymentMapper;
import com.example.backend.repository.PaymentRepository;
import com.example.backend.repository.RegistrationRepository;
import com.example.backend.service.PaymentService;
import com.example.backend.util.TransactionIdGenerator;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final RegistrationRepository registrationRepository;
    private final PaymentMapper paymentMapper;

    @Override
    public PaymentResponse makePayment(CreatePaymentRequest request) {

        Registration registration = registrationRepository
                .findById(request.getRegistrationId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Registration not found"));

        if (paymentRepository.existsByRegistration(registration)) {
            throw new RuntimeException("Payment already completed.");
        }

        String transactionId =
                TransactionIdGenerator.generate();

        Payment payment = Payment.builder()
                .registration(registration)
                .amount(registration.getEvent().getRegistrationFee())
                .paymentMethod(request.getPaymentMethod())
                .transactionId(transactionId)
                .paymentDate(LocalDateTime.now())
                .status(PaymentStatus.SUCCESS)
                .build();

        registration.setStatus(RegistrationStatus.CONFIRMED);

        registrationRepository.save(registration);

        Payment savedPayment =
                paymentRepository.save(payment);

        return paymentMapper.toResponse(savedPayment);
    }

    private String generateTransactionId() {

        return "PAY-"
                + UUID.randomUUID()
                .toString()
                .substring(0, 8)
                .toUpperCase();
    }
}