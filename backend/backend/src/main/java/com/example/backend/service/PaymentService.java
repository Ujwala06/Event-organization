package com.example.backend.service;

import com.example.backend.dto.payment.CreatePaymentRequest;
import com.example.backend.dto.payment.PaymentResponse;

public interface PaymentService {

    PaymentResponse makePayment(CreatePaymentRequest request);

}