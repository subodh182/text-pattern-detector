package com.textpattern.detector.controller;

import com.textpattern.detector.dto.AnalyzeRequest;
import com.textpattern.detector.service.TextAnalyzerService;
import com.textpattern.detector.service.DocumentParsingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/analyzer")
public class AnalyzerController {

    private final TextAnalyzerService analyzerService;
    private final DocumentParsingService parsingService;

    public AnalyzerController(TextAnalyzerService analyzerService, DocumentParsingService parsingService) {
        this.analyzerService = analyzerService;
        this.parsingService = parsingService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyze(@RequestBody AnalyzeRequest request) {
        if (request.getText() == null || request.getText().isEmpty()) {
            throw new IllegalArgumentException("Text cannot be empty");
        }
        return ResponseEntity.ok(analyzerService.analyzeText(request.getText()));
    }

    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    public ResponseEntity<Map<String, Object>> uploadAndAnalyze(@RequestParam("file") MultipartFile file) {
        try {
            String extractedText = parsingService.extractText(file);
            Map<String, Object> result = analyzerService.analyzeText(extractedText);
            // Optionally, add a flag to indicate if text extraction failed completely
            if (extractedText.equals("No readable text could be extracted from this document.")) {
                result.put("extractionFailed", true);
            }
            result.put("extractedText", extractedText);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
