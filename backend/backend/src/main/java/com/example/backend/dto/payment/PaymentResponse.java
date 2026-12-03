package com.example.backend.dto.payment;

import java.time.LocalDateTime;

import com.example.backend.enums.PaymentMethod;
import com.example.backend.enums.PaymentStatus;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PaymentResponse {

    private Long paymentId;

    private String transactionId;

    private Double amount;

    private PaymentMethod paymentMethod;

    private PaymentStatus status;

    private LocalDateTime paymentDate;

    private String message;
}