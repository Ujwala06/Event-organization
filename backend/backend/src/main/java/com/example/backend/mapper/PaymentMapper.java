package com.example.backend.mapper;

import org.springframework.stereotype.Component;

import com.example.backend.dto.payment.PaymentResponse;
import com.example.backend.entity.Payment;

@Component
public class PaymentMapper {

    public PaymentResponse toResponse(Payment payment) {

        return PaymentResponse.builder()
                .paymentId(payment.getId())
                .transactionId(payment.getTransactionId())
                .amount(payment.getAmount())
                .paymentMethod(payment.getPaymentMethod())
                .paymentDate(payment.getPaymentDate())
                .status(payment.getStatus())
                .message("Payment Successful")
                .build();
    }

}