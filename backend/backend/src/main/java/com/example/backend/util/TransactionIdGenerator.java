package com.example.backend.util;

import java.util.UUID;

public class TransactionIdGenerator {

    private TransactionIdGenerator() {
    }

    public static String generate() {

        return "PAY-"
                + UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();
    }
}