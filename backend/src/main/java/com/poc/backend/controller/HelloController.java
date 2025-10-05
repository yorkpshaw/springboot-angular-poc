package com.poc.backend.controller;

import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for basic API endpoints
 * Demonstrates frontend-backend communication
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class HelloController {

    /**
     * Simple hello endpoint
     * GET /api/hello
     */
    @GetMapping("/hello")
    public Message sayHello() {
        return new Message("Hello from Spring Boot! 🚀");
    }

    /**
     * Server status endpoint
     * GET /api/status
     */
    @GetMapping("/status")
    public Status getStatus() {
        return new Status(
            "Server is running",
            "OK",
            System.currentTimeMillis()
        );
    }

    // DTOs (Data Transfer Objects)
    record Message(String text) {}
    record Status(String message, String status, long timestamp) {}
}
