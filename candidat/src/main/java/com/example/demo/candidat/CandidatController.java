package com.example.demo.candidat;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/candidats")
public class CandidatController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello from CANDIDAT";
    }
}
