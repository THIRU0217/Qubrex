import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import ExcelJS from 'exceljs';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  fee?: string;
  message: string;
  createdAt: string;
  submittedAtIST?: string;
  emailSent?: boolean;
  emailStatus?: string;
}

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const ENQUIRIES_EXCEL_FILE = path.join(DATA_DIR, 'qubrex_enquiries.xlsx');
const ENQUIRY_RECIPIENT_EMAIL =
  process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() || 'qubrexedu@gmail.com';
const PROGRAM_FEE_DISPLAY = '₹36,000';

let persistenceQueue: Promise<void> = Promise.resolve();

function formatISTDateTime(date: Date): string {
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
  return `${formatted} IST`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function readEnquiries(): EnquiryRecord[] {
  try {
    ensureDataDir();
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeEnquiries(records: EnquiryRecord[]): void {
  ensureDataDir();
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

async function syncEnquiriesExcel(records: EnquiryRecord[]): Promise<void> {
  ensureDataDir();

  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Qubrex Admissions Backend';
  workbook.created = new Date();
  workbook.modified = new Date();

  const sheet = workbook.addWorksheet('Qubrex Enquiries', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });

  sheet.columns = [
    { header: 'Enquiry ID', key: 'id', width: 15 },
    { header: 'Submitted Date & Time (IST)', key: 'submittedAtIST', width: 28 },
    { header: 'Full Name', key: 'name', width: 24 },
    { header: 'Email Address', key: 'email', width: 30 },
    { header: 'Phone Number', key: 'phone', width: 18 },
    { header: 'Selected Course', key: 'course', width: 40 },
    { header: 'Program Fee', key: 'fee', width: 14 },
    { header: 'Message & Career Goals', key: 'message', width: 48 },
    { header: 'Email Delivery Status', key: 'emailStatus', width: 30 },
    { header: 'Admin Recipient Email', key: 'recipientEmail', width: 28 },
  ];

  const headerRow = sheet.getRow(1);
  headerRow.height = 28;
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF016FEA' },
    };
    cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
    cell.border = {
      top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      bottom: { style: 'medium', color: { argb: 'FF0058C4' } },
      right: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    };
  });

  for (const record of records) {
    const submittedDate = record.createdAt ? new Date(record.createdAt) : new Date();
    const row = sheet.addRow({
      id: record.id,
      submittedAtIST: record.submittedAtIST || formatISTDateTime(submittedDate),
      name: record.name,
      email: record.email,
      phone: record.phone,
      course: record.course,
      fee: record.fee || PROGRAM_FEE_DISPLAY,
      message: record.message?.trim() ? record.message.trim() : '—',
      emailStatus:
        record.emailStatus ||
        (record.emailSent ? `Sent to ${ENQUIRY_RECIPIENT_EMAIL}` : 'Recorded'),
      recipientEmail: ENQUIRY_RECIPIENT_EMAIL,
    });

    row.eachCell((cell, colNumber) => {
      cell.alignment = {
        vertical: 'top',
        horizontal: 'left',
        wrapText: colNumber === 8 || colNumber === 6,
      };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        right: { style: 'thin', color: { argb: 'FFE2E8F0' } },
      };
    });
  }

  sheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: Math.max(1, records.length + 1), column: 10 },
  };

  await workbook.xlsx.writeFile(ENQUIRIES_EXCEL_FILE);
}

function stripSurroundingQuotes(val: string): string {
  return val.trim().replace(/^["']|["']$/g, '').trim();
}

function getMailConfig() {
  const smtpUser = stripSurroundingQuotes(
    process.env.SMTP_USER || process.env.GMAIL_USER || '',
  );
  const rawSmtpPass = stripSurroundingQuotes(
    process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '',
  );
  const smtpHost =
    stripSurroundingQuotes(process.env.SMTP_HOST || '') ||
    (smtpUser ? 'smtp.gmail.com' : '');
  const isGmail = smtpHost.toLowerCase().includes('gmail');
  // Gmail App Passwords are displayed in 4-char groups with spaces; strip spaces automatically
  const smtpPass = isGmail ? rawSmtpPass.replace(/\s+/g, '') : rawSmtpPass;
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : smtpPort === 465;
  const smtpFrom =
    stripSurroundingQuotes(process.env.SMTP_FROM || '') ||
    (smtpUser ? `Qubrex Admissions <${smtpUser}>` : 'Qubrex Admissions <info@qubrex.in>');
  const resendApiKey = stripSurroundingQuotes(process.env.RESEND_API_KEY || '');
  const resendFrom =
    stripSurroundingQuotes(process.env.RESEND_FROM || '') || 'Qubrex Admissions <onboarding@resend.dev>';

  return {
    smtpUser,
    smtpPass,
    smtpHost,
    smtpPort,
    smtpSecure,
    smtpFrom,
    isGmail,
    resendApiKey,
    resendFrom,
  };
}

function buildEnquiryEmailContent(record: EnquiryRecord) {
  const submittedAt = record.submittedAtIST || formatISTDateTime(new Date(record.createdAt));
  const safeMessage = record.message?.trim() ? record.message.trim() : 'No message provided';
  const subject = `[Qubrex Enquiry ${record.id}] ${record.course} — ${record.name}`;

  const textBody = [
    `New Qubrex Course Enquiry (${record.id})`,
    `==========================================`,
    `Submitted At : ${submittedAt}`,
    `Full Name    : ${record.name}`,
    `Email        : ${record.email}`,
    `Phone        : ${record.phone}`,
    `Course       : ${record.course}`,
    `Program Fee  : ${record.fee || PROGRAM_FEE_DISPLAY}`,
    `Message      : ${safeMessage}`,
    ``,
    `All enquiries are collected in qubrex_enquiries.xlsx (attached).`,
    `Qubrex · Puducherry · info@qubrex.in`,
  ].join('\n');

  const telHref = record.phone.replace(/[^\d+]/g, '');
  const font = "Segoe UI, Roboto, Helvetica, Arial, sans-serif";
  const detailRow = (label: string, valueHtml: string, last = false) => `
              <tr>
                <td style="padding: 14px 20px; ${last ? '' : 'border-bottom: 1px solid #eef2f7;'} width: 38%; font-family: ${font}; font-size: 13px; color: #64748b; vertical-align: top;">${label}</td>
                <td style="padding: 14px 20px; ${last ? '' : 'border-bottom: 1px solid #eef2f7;'} font-family: ${font}; font-size: 14px; color: #0f172a; font-weight: 600; vertical-align: top;">${valueHtml}</td>
              </tr>`;

  const htmlBody = `
<!doctype html>
<html>
  <body style="margin: 0; padding: 0; background-color: #f1f5f9;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f1f5f9;">
      <tr>
        <td align="center" style="padding: 32px 12px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 620px; background-color: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0;">

            <!-- Header -->
            <tr>
              <td style="background-color: #016FEA; background-image: linear-gradient(135deg, #016FEA 0%, #0050b3 100%); padding: 28px 32px;">
                <p style="margin: 0; font-family: ${font}; font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: 0.2px;">Qubrex</p>
                <p style="margin: 2px 0 0; font-family: ${font}; font-size: 11px; color: #cfe3ff; letter-spacing: 1.2px; text-transform: uppercase;">Beyond Learning Into Careers</p>
                <p style="margin: 22px 0 0; font-family: ${font}; font-size: 24px; font-weight: 700; color: #ffffff;">New Course Enquiry</p>
                <p style="margin: 8px 0 0; font-family: ${font}; font-size: 13px; color: #e0edff;">
                  <span style="display: inline-block; background-color: rgba(255,255,255,0.18); border-radius: 999px; padding: 4px 12px; font-weight: 700; color: #ffffff;">${escapeHtml(record.id)}</span>
                  &nbsp; ${escapeHtml(submittedAt)}
                </p>
              </td>
            </tr>

            <!-- Course highlight -->
            <tr>
              <td style="padding: 28px 32px 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #eef6ff; border: 1px solid #cfe3ff; border-radius: 12px;">
                  <tr>
                    <td style="padding: 18px 20px;">
                      <p style="margin: 0; font-family: ${font}; font-size: 11px; color: #016FEA; letter-spacing: 1px; text-transform: uppercase; font-weight: 700;">Interested Course</p>
                      <p style="margin: 6px 0 0; font-family: ${font}; font-size: 18px; color: #0f172a; font-weight: 700;">${escapeHtml(record.course)}</p>
                    </td>
                    <td align="right" style="padding: 18px 20px; white-space: nowrap;">
                      <p style="margin: 0; font-family: ${font}; font-size: 11px; color: #64748b; letter-spacing: 1px; text-transform: uppercase; font-weight: 700;">Program Fee</p>
                      <p style="margin: 6px 0 0; font-family: ${font}; font-size: 18px; color: #016FEA; font-weight: 800;">${escapeHtml(record.fee || PROGRAM_FEE_DISPLAY)}</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Student details -->
            <tr>
              <td style="padding: 20px 32px 0;">
                <p style="margin: 0 0 10px; font-family: ${font}; font-size: 12px; color: #475569; letter-spacing: 1px; text-transform: uppercase; font-weight: 700;">Student Details</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #e2e8f0; border-radius: 12px;">
                  ${detailRow('Full Name', escapeHtml(record.name))}
                  ${detailRow('Email Address', `<a href="mailto:${escapeHtml(record.email)}" style="color: #016FEA; text-decoration: none;">${escapeHtml(record.email)}</a>`)}
                  ${detailRow('Phone Number', `<a href="tel:${escapeHtml(telHref)}" style="color: #016FEA; text-decoration: none;">${escapeHtml(record.phone)}</a>`)}
                  ${detailRow('Submitted On', escapeHtml(submittedAt), true)}
                </table>
              </td>
            </tr>

            <!-- Message -->
            <tr>
              <td style="padding: 20px 32px 0;">
                <p style="margin: 0 0 10px; font-family: ${font}; font-size: 12px; color: #475569; letter-spacing: 1px; text-transform: uppercase; font-weight: 700;">Message &amp; Career Goals</p>
                <div style="background-color: #f8fafc; border-left: 4px solid #016FEA; border-radius: 8px; padding: 16px 18px; font-family: ${font}; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-wrap;">${escapeHtml(safeMessage)}</div>
              </td>
            </tr>

            <!-- Actions -->
            <tr>
              <td style="padding: 26px 32px 8px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="background-color: #016FEA; border-radius: 8px;">
                      <a href="mailto:${escapeHtml(record.email)}?subject=${encodeURIComponent(`Re: Your Qubrex enquiry for ${record.course}`)}" style="display: inline-block; padding: 12px 22px; font-family: ${font}; font-size: 14px; font-weight: 700; color: #ffffff; text-decoration: none;">Reply to Student</a>
                    </td>
                    <td style="width: 10px;"></td>
                    <td style="border: 1px solid #016FEA; border-radius: 8px;">
                      <a href="tel:${escapeHtml(telHref)}" style="display: inline-block; padding: 11px 22px; font-family: ${font}; font-size: 14px; font-weight: 700; color: #016FEA; text-decoration: none;">Call ${escapeHtml(record.phone)}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding: 24px 32px 28px;">
                <p style="margin: 0; padding-top: 18px; border-top: 1px solid #eef2f7; font-family: ${font}; font-size: 12px; line-height: 1.6; color: #94a3b8;">
                  The consolidated enquiry sheet <strong style="color: #64748b;">qubrex_enquiries.xlsx</strong> is attached.<br />
                  Sent automatically from the Qubrex website enquiry form · Puducherry
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `;

  return { subject, textBody, htmlBody };
}

async function sendViaResend(
  record: EnquiryRecord,
  apiKey: string,
  from: string,
): Promise<{ sent: boolean; status: string }> {
  const { subject, textBody, htmlBody } = buildEnquiryEmailContent(record);
  const attachments = fs.existsSync(ENQUIRIES_EXCEL_FILE)
    ? [
        {
          filename: 'qubrex_enquiries.xlsx',
          content: fs.readFileSync(ENQUIRIES_EXCEL_FILE).toString('base64'),
        },
      ]
    : undefined;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [ENQUIRY_RECIPIENT_EMAIL],
      reply_to: record.email,
      subject,
      text: textBody,
      html: htmlBody,
      attachments,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    return { sent: false, status: `Resend failed (${response.status}: ${errText.slice(0, 60)})` };
  }

  return { sent: true, status: `Sent to ${ENQUIRY_RECIPIENT_EMAIL} (Resend)` };
}

async function verifySmtpTransport(cfg: ReturnType<typeof getMailConfig>): Promise<{
  ok: boolean;
  reason?: string;
}> {
  if (!cfg.smtpUser || !cfg.smtpPass || !cfg.smtpHost) {
    return { ok: false, reason: 'SMTP credentials not configured' };
  }
  try {
    const transporter = nodemailer.createTransport({
      host: cfg.smtpHost,
      port: cfg.smtpPort,
      secure: cfg.smtpSecure,
      auth: {
        user: cfg.smtpUser,
        pass: cfg.smtpPass,
      },
    });
    await transporter.verify();
    return { ok: true };
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'SMTP verification failed';
    return { ok: false, reason };
  }
}

async function sendEnquiryNotificationEmail(
  record: EnquiryRecord,
): Promise<{ sent: boolean; status: string }> {
  const cfg = getMailConfig();
  const hasSmtp = Boolean(cfg.smtpUser && cfg.smtpPass && cfg.smtpHost);

  if (hasSmtp) {
    try {
      const transporter = nodemailer.createTransport({
        host: cfg.smtpHost,
        port: cfg.smtpPort,
        secure: cfg.smtpSecure,
        auth: {
          user: cfg.smtpUser,
          pass: cfg.smtpPass,
        },
      });

      const { subject, textBody, htmlBody } = buildEnquiryEmailContent(record);
      const attachments = fs.existsSync(ENQUIRIES_EXCEL_FILE)
        ? [{ filename: 'qubrex_enquiries.xlsx', path: ENQUIRIES_EXCEL_FILE }]
        : [];

      await transporter.sendMail({
        from: cfg.smtpFrom,
        to: ENQUIRY_RECIPIENT_EMAIL,
        replyTo: record.email,
        subject,
        text: textBody,
        html: htmlBody,
        attachments,
      });

      return {
        sent: true,
        status: `Sent to ${ENQUIRY_RECIPIENT_EMAIL}`,
      };
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Unknown SMTP error';
      const isAuthFailure = /535|EAUTH|Username and Password not accepted|Invalid login/i.test(
        reason,
      );
      if (isAuthFailure) {
        console.warn(
          `[Enquiry ${record.id}] Gmail SMTP rejected login (535). Ensure SMTP_PASS is a 16-character Google App Password, not a regular Gmail password.`,
        );
      } else {
        console.warn(
          `[Enquiry ${record.id}] SMTP delivery deferred for ${ENQUIRY_RECIPIENT_EMAIL}:`,
          reason,
        );
      }

      if (cfg.resendApiKey) {
        try {
          return await sendViaResend(record, cfg.resendApiKey, cfg.resendFrom);
        } catch (resendErr) {
          console.warn(`[Enquiry ${record.id}] Resend fallback failed:`, resendErr);
        }
      }
      return {
        sent: false,
        status: isAuthFailure
          ? 'Pending valid Gmail App Password (535 auth rejected)'
          : `Send failed (${reason.slice(0, 80)})`,
      };
    }
  }

  if (cfg.resendApiKey) {
    try {
      return await sendViaResend(record, cfg.resendApiKey, cfg.resendFrom);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Unknown Resend error';
      return { sent: false, status: `Resend failed (${reason.slice(0, 60)})` };
    }
  }

  console.warn(
    `[Enquiry ${record.id}] Mail credentials not configured; saved to Excel & JSON. Target mail: ${ENQUIRY_RECIPIENT_EMAIL}`,
  );
  return {
    sent: false,
    status: 'Queued (Configure Gmail App Password or RESEND_API_KEY)',
  };
}

async function retryPendingEnquiries(): Promise<{ retried: number; sent: number }> {
  const records = readEnquiries();
  const pending = records.filter((r) => !r.emailSent);
  if (pending.length === 0) {
    return { retried: 0, sent: 0 };
  }

  const cfg = getMailConfig();
  const smtpCheck = await verifySmtpTransport(cfg);
  if (!smtpCheck.ok && !cfg.resendApiKey) {
    console.warn(
      `[Enquiry Retry] ${pending.length} enquiry(s) saved in Excel; awaiting valid Gmail App Password or RESEND_API_KEY (${smtpCheck.reason}).`,
    );
    return { retried: 0, sent: 0 };
  }

  let sentCount = 0;
  for (const record of pending) {
    const result = await sendEnquiryNotificationEmail(record);
    record.emailSent = result.sent;
    record.emailStatus = result.status;
    if (result.sent) sentCount += 1;
  }

  writeEnquiries(records);
  await syncEnquiriesExcel(records);
  return { retried: pending.length, sent: sentCount };
}

function validateEnquiryPayload(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: { name: string; email: string; phone: string; course: string; message: string };
} {
  const errors: Record<string, string> = {};
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: { form: 'Invalid request payload.' } };
  }

  const input = body as Record<string, unknown>;
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const phone = typeof input.phone === 'string' ? input.phone.trim() : '';
  const course = typeof input.course === 'string' ? input.course.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (!course) {
    errors.course = 'Please select a course from the list.';
  }

  if (message.length > 2000) {
    errors.message = 'Message must be under 2,000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: { name, email, phone, course, message },
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  // Ensure the consolidated Excel workbook is initialized on startup
  await syncEnquiriesExcel(readEnquiries());

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'qubrex-api' });
  });

  app.get('/api/enquiries', (_req, res) => {
    const records = readEnquiries();
    res.json({ count: records.length, enquiries: records.slice(-25).reverse() });
  });

  app.get(['/api/enquiries/excel', '/api/enquiries/export'], async (_req, res) => {
    try {
      if (!fs.existsSync(ENQUIRIES_EXCEL_FILE)) {
        await syncEnquiriesExcel(readEnquiries());
      }
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader('Content-Disposition', 'attachment; filename="qubrex_enquiries.xlsx"');
      res.sendFile(ENQUIRIES_EXCEL_FILE);
    } catch (err) {
      console.error('Failed to export enquiries Excel:', err);
      res.status(500).json({ ok: false, error: 'Unable to export Excel workbook.' });
    }
  });

  app.post('/api/enquiries/retry', async (_req, res) => {
    try {
      const result = await retryPendingEnquiries();
      res.json({ ok: true, ...result });
    } catch (err) {
      console.error('Failed to retry pending enquiry emails:', err);
      res.status(500).json({ ok: false, error: 'Unable to retry pending emails.' });
    }
  });

  app.post('/api/enquiries', (req, res) => {
    const validation = validateEnquiryPayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        errors: validation.errors,
      });
      return;
    }

    const payloadData = validation.data;

    const run = persistenceQueue.then(async () => {
      const now = new Date();
      const records = readEnquiries();
      const referenceNum = String(1001 + records.length);
      const record: EnquiryRecord = {
        id: `QBX-${referenceNum}`,
        ...payloadData,
        fee: PROGRAM_FEE_DISPLAY,
        createdAt: now.toISOString(),
        submittedAtIST: formatISTDateTime(now),
        emailSent: false,
        emailStatus: 'Pending',
      };

      records.push(record);
      writeEnquiries(records);
      await syncEnquiriesExcel(records);

      const emailResult = await sendEnquiryNotificationEmail(record);
      record.emailSent = emailResult.sent;
      record.emailStatus = emailResult.status;

      writeEnquiries(records);
      await syncEnquiriesExcel(records);

      return record;
    });

    persistenceQueue = run.then(
      () => undefined,
      () => undefined,
    );

    run
      .then((record) => {
        res.status(201).json({
          ok: true,
          enquiry: {
            id: record.id,
            name: record.name,
            email: record.email,
            course: record.course,
            createdAt: record.createdAt,
          },
          message: `Thank you, ${record.name}. Our admissions advisor will reach out within 24 hours regarding ${record.course}.`,
        });
      })
      .catch((err) => {
        console.error('Failed to process enquiry:', err);
        res.status(500).json({
          ok: false,
          error: 'Unable to save your enquiry right now. Please try again.',
        });
      });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Qubrex server listening on http://0.0.0.0:${port}`);
    // Automatically retry any unsent enquiry notifications once valid credentials are available
    retryPendingEnquiries()
      .then((res) => {
        if (res.retried > 0) {
          console.log(
            `[Enquiry Retry] Checked ${res.retried} unsent enquiry(s); delivered ${res.sent}.`,
          );
        }
      })
      .catch((err) => {
        console.error('[Enquiry Retry] Startup retry check failed:', err);
      });
  });
}

startServer().catch((err) => {
  console.error('Failed to start Qubrex server:', err);
  process.exit(1);
});
