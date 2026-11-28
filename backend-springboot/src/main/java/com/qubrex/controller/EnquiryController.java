package com.qubrex.controller;

import com.qubrex.model.EnquiryRecord;
import com.qubrex.model.EnquiryRequest;
import com.qubrex.service.EnquiryService;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class EnquiryController {

    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @GetMapping
public String testApiRoot() {
    return "QUBREX API ROOT IS WORKING";
}
    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of("ok", true, "service", "qubrex-springboot-api");
    }

    @GetMapping("/enquiries")
    public Map<String, Object> listEnquiries() {
        List<EnquiryRecord> all = enquiryService.readAllRecords();
        List<EnquiryRecord> latest = new ArrayList<>(all);
        Collections.reverse(latest);
        if (latest.size() > 25) {
            latest = latest.subList(0, 25);
        }
        return Map.of("count", all.size(), "enquiries", latest);
    }

    @GetMapping({"/enquiries/excel", "/enquiries/export"})
    public ResponseEntity<Resource> downloadExcel() {
        Resource resource = new FileSystemResource(enquiryService.getExcelPath());
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"qubrex_enquiries.xlsx\"")
            .body(resource);
    }

    @PostMapping("/enquiries")
    public ResponseEntity<Map<String, Object>> createEnquiry(@RequestBody EnquiryRequest request) {
        Map<String, String> errors = enquiryService.validate(request);
        if (!errors.isEmpty()) {
            Map<String, Object> errorBody = new LinkedHashMap<>();
            errorBody.put("ok", false);
            errorBody.put("error", "Please check the highlighted fields and try again.");
            errorBody.put("errors", errors);
            return ResponseEntity.badRequest().body(errorBody);
        }

        try {
            EnquiryRecord record = enquiryService.submitEnquiry(request);

            Map<String, Object> summary = new LinkedHashMap<>();
            summary.put("id", record.getId());
            summary.put("name", record.getName());
            summary.put("email", record.getEmail());
            summary.put("course", record.getCourse());
            summary.put("createdAt", record.getCreatedAt());

            Map<String, Object> response = new LinkedHashMap<>();
            response.put("ok", true);
            response.put("enquiry", summary);
            response.put("message", String.format(
                "Thank you, %s. Our admissions advisor will reach out within 24 hours regarding %s.",
                record.getName(), record.getCourse()));

            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IOException ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                "ok", false,
                "error", "Unable to save your enquiry right now. Please try again."
            ));
        }
    }

    @PostMapping("/enquiries/retry")
    public ResponseEntity<Map<String, Object>> retryPending() {
        try {
            return ResponseEntity.ok(enquiryService.retryPending());
        } catch (IOException ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                "ok", false,
                "error", "Unable to retry pending emails."
            ));
        }
    }
}
