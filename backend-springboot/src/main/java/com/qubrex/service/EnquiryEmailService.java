package com.qubrex.service;

import com.qubrex.model.EnquiryRecord;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.web.util.HtmlUtils;

import java.nio.file.Files;
import java.nio.file.Path;

@Service
public class EnquiryEmailService {

    private static final Logger log = LoggerFactory.getLogger(EnquiryEmailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String smtpUser;

    @Value("${spring.mail.password:}")
    private String smtpPassword;

    @Value("${qubrex.recipient-email:thirukumarant143@gmail.com}")
    private String recipientEmail;

    @Value("${qubrex.from-email:Qubrex Admissions <info@qubrex.in>}")
    private String fromEmail;

    @Value("${qubrex.program-fee:₹36,000}")
    private String programFee;

    public EnquiryEmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public record MailResult(boolean sent, String status) {}

    public MailResult sendEnquiryNotification(EnquiryRecord record, Path excelFilePath) {
        if (smtpUser == null || smtpUser.isBlank() || smtpPassword == null || smtpPassword.isBlank()) {
            log.warn("[Enquiry {}] SMTP credentials (SMTP_USER / SMTP_PASS) not configured; saved to Excel only.", record.getId());
            return new MailResult(false, "Queued (Configure SMTP_USER & SMTP_PASS)");
        }

        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

            String effectiveFrom = (fromEmail != null && !fromEmail.isBlank()) ? fromEmail : smtpUser;
            helper.setFrom(effectiveFrom);
            helper.setTo(recipientEmail);
            helper.setReplyTo(record.getEmail());
            helper.setSubject(String.format("[Qubrex Enquiry %s] %s — %s",
                record.getId(), record.getCourse(), record.getName()));

            String htmlBody = buildHtmlBody(record);
            helper.setText(buildTextBody(record), htmlBody);

            if (excelFilePath != null && Files.exists(excelFilePath)) {
                helper.addAttachment("qubrex_enquiries.xlsx", new FileSystemResource(excelFilePath));
            }

            mailSender.send(mimeMessage);
            return new MailResult(true, "Sent to " + recipientEmail);
        } catch (Exception ex) {
            String reason = ex.getMessage() != null ? ex.getMessage() : "SMTP send failed";
            log.warn("[Enquiry {}] Email delivery failed for {}: {}", record.getId(), recipientEmail, reason);
            String truncated = reason.length() > 80 ? reason.substring(0, 80) : reason;
            return new MailResult(false, "Send failed (" + truncated + ")");
        }
    }

    private String buildTextBody(EnquiryRecord record) {
        String message = (record.getMessage() != null && !record.getMessage().isBlank())
            ? record.getMessage().trim()
            : "No message provided";
        String fee = (record.getFee() != null && !record.getFee().isBlank()) ? record.getFee() : programFee;

        return String.join("\n",
            "New Qubrex Course Enquiry (" + record.getId() + ")",
            "==========================================",
            "Submitted At : " + record.getSubmittedAtIST(),
            "Full Name    : " + record.getName(),
            "Email        : " + record.getEmail(),
            "Phone        : " + record.getPhone(),
            "Course       : " + record.getCourse(),
            "Program Fee  : " + fee,
            "Message      : " + message,
            "",
            "All enquiries are collected in qubrex_enquiries.xlsx (attached).",
            "Qubrex · Puducherry · info@qubrex.in"
        );
    }

    private String buildHtmlBody(EnquiryRecord record) {
        String message = (record.getMessage() != null && !record.getMessage().isBlank())
            ? record.getMessage().trim()
            : "No message provided";
        String fee = (record.getFee() != null && !record.getFee().isBlank()) ? record.getFee() : programFee;

        return """
            <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #016FEA; color: #ffffff; padding: 20px 24px;">
                <p style="margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; opacity: 0.9;">Qubrex Admissions Desk · Puducherry</p>
                <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">New Course Enquiry · %s</h2>
              </div>
              <div style="padding: 24px; background-color: #ffffff;">
                <table style="width: 100%%; border-collapse: collapse; font-size: 14px;">
                  <tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; width: 170px;">Submitted (IST)</td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">%s</td></tr>
                  <tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Full Name</td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">%s</td></tr>
                  <tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Email Address</td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;"><a href="mailto:%s" style="color: #016FEA; text-decoration: none; font-weight: 600;">%s</a></td></tr>
                  <tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Phone Number</td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">%s</td></tr>
                  <tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Selected Course</td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">%s</td></tr>
                  <tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Program Fee</td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">%s</td></tr>
                  <tr><td style="padding: 10px 0; color: #64748b; vertical-align: top;">Message &amp; Goals</td><td style="padding: 10px 0; line-height: 1.5; white-space: pre-wrap;">%s</td></tr>
                </table>
                <p style="margin: 20px 0 0; font-size: 12px; color: #64748b;">
                  The updated consolidated Excel sheet (<strong>qubrex_enquiries.xlsx</strong>) is attached to this email.
                </p>
              </div>
            </div>
            """.formatted(
            HtmlUtils.htmlEscape(record.getId()),
            HtmlUtils.htmlEscape(record.getSubmittedAtIST()),
            HtmlUtils.htmlEscape(record.getName()),
            HtmlUtils.htmlEscape(record.getEmail()),
            HtmlUtils.htmlEscape(record.getEmail()),
            HtmlUtils.htmlEscape(record.getPhone()),
            HtmlUtils.htmlEscape(record.getCourse()),
            HtmlUtils.htmlEscape(fee),
            HtmlUtils.htmlEscape(message)
        );
    }
}
