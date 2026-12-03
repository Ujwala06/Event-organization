package com.example.backend.dto.payment;

import com.example.backend.enums.PaymentMethod;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreatePaymentRequest {

    @NotNull(message = "Registration Id is required")
    private Long registrationId;

    @NotNull(message = "Payment Method is required")
    private PaymentMethod paymentMethod;
}