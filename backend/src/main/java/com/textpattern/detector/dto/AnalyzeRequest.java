package com.textpattern.detector.dto;

public class AnalyzeRequest {
    private String text;

    public AnalyzeRequest() {}

    public AnalyzeRequest(String text) {
        this.text = text;
    }

    public static AnalyzeRequestBuilder builder() {
        return new AnalyzeRequestBuilder();
    }

    public static class AnalyzeRequestBuilder {
        private String text;

        public AnalyzeRequestBuilder text(String text) { this.text = text; return this; }

        public AnalyzeRequest build() {
            return new AnalyzeRequest(text);
        }
    }

    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
}
