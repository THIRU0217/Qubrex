package com.qubrex.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.qubrex.model.EnquiryRecord;
import com.qubrex.model.EnquiryRequest;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.regex.Pattern;

@Service
public class EnquiryService {

    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    private static final DateTimeFormatter IST_FORMATTER =
        DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm:ss a 'IST'", Locale.ENGLISH)
            .withZone(ZoneId.of("Asia/Kolkata"));

    private final ObjectMapper objectMapper;
    private final ExcelExportService excelExportService;
    private final EnquiryEmailService emailService;

    @Value("${qubrex.data-dir:data}")
    private String dataDirName;

    @Value("${qubrex.program-fee:₹36,000}")
    private String programFee;

    private Path jsonPath;
    private Path excelPath;

    public EnquiryService(ExcelExportService excelExportService, EnquiryEmailService emailService) {
        this.excelExportService = excelExportService;
        this.emailService = emailService;
        this.objectMapper = new ObjectMapper().enable(SerializationFeature.INDENT_OUTPUT);
    }

    @PostConstruct
    public synchronized void init() throws IOException {
        Path dataDir = Paths.get(dataDirName).toAbsolutePath();
        Files.createDirectories(dataDir);
        this.jsonPath = dataDir.resolve("enquiries.json");
        this.excelPath = dataDir.resolve("qubrex_enquiries.xlsx");

        if (!Files.exists(jsonPath)) {
            Files.writeString(jsonPath, "[]");
        }
        excelExportService.syncWorkbook(excelPath, readAllRecords());
    }

    public Map<String, String> validate(EnquiryRequest req) {
        Map<String, String> errors = new LinkedHashMap<>();
        if (req == null) {
            errors.put("form", "Invalid request payload.");
            return errors;
        }

        String name = trim(req.getName());
        String email = trim(req.getEmail());
        String phone = trim(req.getPhone());
        String course = trim(req.getCourse());
        String message = trim(req.getMessage());

        if (name.length() < 2 || name.length() > 120) {
            errors.put("name", "Please enter your full name (at least 2 characters).");
        }
        if (!EMAIL_PATTERN.matcher(email).matches() || email.length() > 160) {
            errors.put("email", "Please enter a valid email address.");
        }
        String digits = phone.replaceAll("[^\\d]", "");
        if (digits.length() < 10 || digits.length() > 15) {
            errors.put("phone", "Please enter a valid 10 to 15 digit phone number.");
        }
        if (course.isEmpty()) {
            errors.put("course", "Please select a course from the list.");
        }
        if (message.length() > 2000) {
            errors.put("message", "Message must be under 2,000 characters.");
        }
        return errors;
    }

    public synchronized EnquiryRecord submitEnquiry(EnquiryRequest req) throws IOException {
        List<EnquiryRecord> records = readAllRecords();
        Instant now = Instant.now();

        EnquiryRecord record = new EnquiryRecord();
        record.setId("QBX-" + (1001 + records.size()));
        record.setName(trim(req.getName()));
        record.setEmail(trim(req.getEmail()));
        record.setPhone(trim(req.getPhone()));
        record.setCourse(trim(req.getCourse()));
        record.setFee(programFee);
        record.setMessage(trim(req.getMessage()));
        record.setCreatedAt(now.toString());
        record.setSubmittedAtIST(IST_FORMATTER.format(now));
        record.setEmailSent(false);
        record.setEmailStatus("Pending");

        records.add(record);
        writeAllRecords(records);
        excelExportService.syncWorkbook(excelPath, records);

        EnquiryEmailService.MailResult mailResult = emailService.sendEnquiryNotification(record, excelPath);
        record.setEmailSent(mailResult.sent());
        record.setEmailStatus(mailResult.status());

        writeAllRecords(records);
        excelExportService.syncWorkbook(excelPath, records);
        return record;
    }

    public synchronized Map<String, Object> retryPending() throws IOException {
        List<EnquiryRecord> records = readAllRecords();
        int retried = 0;
        int sent = 0;

        for (EnquiryRecord record : records) {
            if (!record.isEmailSent()) {
                retried++;
                EnquiryEmailService.MailResult result = emailService.sendEnquiryNotification(record, excelPath);
                record.setEmailSent(result.sent());
                record.setEmailStatus(result.status());
                if (result.sent()) {
                    sent++;
                }
            }
        }

        if (retried > 0) {
            writeAllRecords(records);
            excelExportService.syncWorkbook(excelPath, records);
        }

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("ok", true);
        summary.put("retried", retried);
        summary.put("sent", sent);
        return summary;
    }

    public synchronized List<EnquiryRecord> readAllRecords() {
        try {
            if (!Files.exists(jsonPath)) {
                return new ArrayList<>();
            }
            return objectMapper.readValue(jsonPath.toFile(), new TypeReference<>() {});
        } catch (IOException ex) {
            return new ArrayList<>();
        }
    }

    private void writeAllRecords(List<EnquiryRecord> records) throws IOException {
        objectMapper.writeValue(jsonPath.toFile(), records);
    }

    public Path getExcelPath() {
        return excelPath;
    }

    private String trim(String s) {
        return s != null ? s.trim() : "";
    }
}
