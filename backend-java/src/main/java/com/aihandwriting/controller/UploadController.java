package com.aihandwriting.controller;

import com.aihandwriting.service.AIService;
import com.aihandwriting.service.OCRService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.FileOutputStream;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class UploadController {

    private final OCRService ocrService;
    private final AIService aiService;

    @PostMapping("/upload")
    public ResponseEntity<?> handleUpload(@RequestParam("file") MultipartFile file) {
        File tempFile = null;

        try {
            // Create temporary file safely
            tempFile = File.createTempFile("upload-", "-" + file.getOriginalFilename());

            // Write uploaded file to temp file
            try (FileOutputStream fos = new FileOutputStream(tempFile)) {
                fos.write(file.getBytes());
            }

            // OCR extraction
            String extractedText = ocrService.extractText(tempFile);
            System.out.println("🧠 Extracted Text: " + extractedText);

            // AI structured extraction
            String structured = aiService.extractStructuredData(extractedText);

            // Prepare response
            Map<String, Object> response = new HashMap<>();
            response.put("ocrText", extractedText);
            response.put("structured", structured);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .body("❌ Server Error: " + e.getMessage());

        } finally {
            // Clean temp file
            if (tempFile != null && tempFile.exists()) {
                tempFile.delete();
            }
        }
    }
}
