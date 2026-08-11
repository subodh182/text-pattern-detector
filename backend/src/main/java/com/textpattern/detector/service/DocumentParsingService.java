package com.textpattern.detector.service;

import net.sourceforge.tess4j.Tesseract;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xslf.usermodel.XMLSlideShow;
import org.apache.poi.xslf.usermodel.XSLFTextShape;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;

@Service
public class DocumentParsingService {

    public String extractText(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            return "";
        }
        
        String filename = file.getOriginalFilename() != null ? file.getOriginalFilename().toLowerCase() : "";
        String contentType = file.getContentType() != null ? file.getContentType().toLowerCase() : "";
        
        try (InputStream is = file.getInputStream()) {
            // PDF
            if (filename.endsWith(".pdf") || contentType.equals("application/pdf")) {
                try (PDDocument document = Loader.loadPDF(is.readAllBytes())) {
                    PDFTextStripper stripper = new PDFTextStripper();
                    stripper.setSortByPosition(true); // Preserve layout somewhat
                    return stripper.getText(document);
                }
            }
            // DOCX
            else if (filename.endsWith(".docx") || contentType.contains("wordprocessingml")) {
                try (XWPFDocument doc = new XWPFDocument(is)) {
                    StringBuilder sb = new StringBuilder();
                    doc.getParagraphs().forEach(p -> sb.append(p.getText()).append("\n"));
                    return sb.toString();
                }
            }
            // XLSX
            else if (filename.endsWith(".xlsx") || contentType.contains("spreadsheetml")) {
                try (XSSFWorkbook workbook = new XSSFWorkbook(is)) {
                    StringBuilder sb = new StringBuilder();
                    for (int i = 0; i < workbook.getNumberOfSheets(); i++) {
                        XSSFSheet sheet = workbook.getSheetAt(i);
                        sheet.forEach(row -> {
                            row.forEach(cell -> {
                                sb.append(cell.toString()).append(" ");
                            });
                            sb.append("\n");
                        });
                    }
                    return sb.toString();
                }
            }
            // PPTX
            else if (filename.endsWith(".pptx") || contentType.contains("presentationml")) {
                try (XMLSlideShow ppt = new XMLSlideShow(is)) {
                    StringBuilder sb = new StringBuilder();
                    ppt.getSlides().forEach(slide -> {
                        slide.getShapes().forEach(shape -> {
                            if (shape instanceof XSLFTextShape) {
                                sb.append(((XSLFTextShape) shape).getText()).append("\n");
                            }
                        });
                    });
                    return sb.toString();
                }
            }
            // Images (JPG, PNG) using Tesseract OCR
            else if (filename.endsWith(".jpg") || filename.endsWith(".jpeg") || filename.endsWith(".png") || contentType.startsWith("image/")) {
                try {
                    Tesseract tesseract = new Tesseract();
                    // NOTE: tesseract.setDatapath("path/to/tessdata") might be required based on OS.
                    // Assuming default installation for now.
                    java.io.File tempFile = java.io.File.createTempFile("ocr_", filename);
                    file.transferTo(tempFile);
                    String result = tesseract.doOCR(tempFile);
                    tempFile.delete();
                    return result;
                } catch (Exception e) {
                    System.err.println("OCR Failed: " + e.getMessage());
                    return "No readable text could be extracted from this document.";
                }
            }
            // Fallback for TXT, JSON, XML, CSV, Source Code (Java, JS, etc.)
            else {
                return new String(is.readAllBytes(), StandardCharsets.UTF_8);
            }
        } catch (Exception e) {
            e.printStackTrace();
            return "No readable text could be extracted from this document.";
        }
    }
}
