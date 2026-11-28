package com.qubrex.service;

import com.qubrex.model.EnquiryRecord;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Service
public class ExcelExportService {

    private static final String[] HEADERS = {
        "Enquiry ID",
        "Submitted Date & Time (IST)",
        "Full Name",
        "Email Address",
        "Phone Number",
        "Selected Course",
        "Program Fee",
        "Message & Career Goals",
        "Email Delivery Status",
        "Admin Recipient Email"
    };

    private static final int[] COLUMN_WIDTHS = {
        15 * 256, 28 * 256, 24 * 256, 30 * 256, 18 * 256,
        40 * 256, 14 * 256, 48 * 256, 30 * 256, 28 * 256
    };

    @Value("${qubrex.recipient-email:thirukumarant143@gmail.com}")
    private String recipientEmail;

    @Value("${qubrex.program-fee:₹36,000}")
    private String programFee;

    public synchronized void syncWorkbook(Path excelPath, List<EnquiryRecord> records) throws IOException {
        Files.createDirectories(excelPath.getParent());

        try (XSSFWorkbook workbook = new XSSFWorkbook()) {
            Sheet sheet = workbook.createSheet("Qubrex Enquiries");
            sheet.createFreezePane(0, 1);

            CellStyle headerStyle = workbook.createCellStyle();
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setColor(IndexedColors.WHITE.getIndex());
            headerFont.setFontHeightInPoints((short) 11);
            headerStyle.setFont(headerFont);
            headerStyle.setFillForegroundColor(
                new org.apache.poi.xssf.usermodel.XSSFColor(
                    new byte[]{1, 111, (byte) 234},
                    new org.apache.poi.xssf.usermodel.DefaultIndexedColorMap()
                )
            );
            headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
            headerStyle.setAlignment(HorizontalAlignment.LEFT);
            headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);
            headerStyle.setWrapText(true);

            CellStyle bodyStyle = workbook.createCellStyle();
            bodyStyle.setVerticalAlignment(VerticalAlignment.TOP);
            bodyStyle.setBorderTop(BorderStyle.THIN);
            bodyStyle.setBorderBottom(BorderStyle.THIN);
            bodyStyle.setBorderLeft(BorderStyle.THIN);
            bodyStyle.setBorderRight(BorderStyle.THIN);
            bodyStyle.setTopBorderColor(IndexedColors.GREY_25_PERCENT.getIndex());
            bodyStyle.setBottomBorderColor(IndexedColors.GREY_25_PERCENT.getIndex());
            bodyStyle.setLeftBorderColor(IndexedColors.GREY_25_PERCENT.getIndex());
            bodyStyle.setRightBorderColor(IndexedColors.GREY_25_PERCENT.getIndex());

            CellStyle wrapStyle = workbook.createCellStyle();
            wrapStyle.cloneStyleFrom(bodyStyle);
            wrapStyle.setWrapText(true);

            Row headerRow = sheet.createRow(0);
            headerRow.setHeightInPoints(28);
            for (int i = 0; i < HEADERS.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(HEADERS[i]);
                cell.setCellStyle(headerStyle);
                sheet.setColumnWidth(i, COLUMN_WIDTHS[i]);
            }

            int rowIdx = 1;
            for (EnquiryRecord record : records) {
                Row row = sheet.createRow(rowIdx++);
                String message = (record.getMessage() != null && !record.getMessage().isBlank())
                    ? record.getMessage().trim()
                    : "—";
                String fee = (record.getFee() != null && !record.getFee().isBlank())
                    ? record.getFee()
                    : programFee;

                String[] values = {
                    safe(record.getId()),
                    safe(record.getSubmittedAtIST()),
                    safe(record.getName()),
                    safe(record.getEmail()),
                    safe(record.getPhone()),
                    safe(record.getCourse()),
                    fee,
                    message,
                    safe(record.getEmailStatus()),
                    recipientEmail
                };

                for (int col = 0; col < values.length; col++) {
                    Cell cell = row.createCell(col);
                    cell.setCellValue(values[col]);
                    cell.setCellStyle((col == 5 || col == 7) ? wrapStyle : bodyStyle);
                }
            }

            sheet.setAutoFilter(new CellRangeAddress(0, Math.max(0, records.size()), 0, HEADERS.length - 1));

            try (FileOutputStream out = new FileOutputStream(excelPath.toFile())) {
                workbook.write(out);
            }
        }
    }

    private String safe(String value) {
        return value != null ? value : "";
    }
}
