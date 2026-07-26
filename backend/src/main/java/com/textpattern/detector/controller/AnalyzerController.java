package com.textpattern.detector.controller;

import com.textpattern.detector.dto.AnalyzeRequest;
import com.textpattern.detector.service.TextAnalyzerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/analyzer")
public class AnalyzerController {

    private final TextAnalyzerService analyzerService;

    public AnalyzerController(TextAnalyzerService analyzerService) {
        this.analyzerService = analyzerService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyze(@RequestBody AnalyzeRequest request) {
        if (request.getText() == null || request.getText().isEmpty()) {
            throw new IllegalArgumentException("Text cannot be empty");
        }
        return ResponseEntity.ok(analyzerService.analyzeText(request.getText()));
    }
}
