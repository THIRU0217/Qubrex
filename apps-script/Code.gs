/**
 * Qubrex enquiry backend (Google Apps Script).
 *
 * Saves each website enquiry to a Google Sheet and emails it, with an Excel copy
 * of the sheet attached. Run `setup` once, then deploy as a web app.
 * Setup steps: see DEPLOYMENT.md.
 */

var RECIPIENTS = ['qubrexedu@gmail.com', 'info@qubrex.in'];
// Keep in step with src/data/courses.ts.
var DEFAULT_FEE = '₹36,000';
var COURSE_FEES = {
  'Forward Deployed Engineer (FDE)': '₹80,000',
  'AI Application Development Workshop': '₹49'
};
var SHEET_TITLE = 'Qubrex Enquiries';
var FIRST_ID = 1003; // QBX-1001 and QBX-1002 were issued by the earlier server.
var HEADERS = [
  'Enquiry ID', 'Submitted Date & Time (IST)', 'Full Name', 'Email Address', 'Phone Number',
  'Selected Course', 'Program Fee', 'Message & Career Goals', 'Email Delivery Status',
  'Admin Recipient Email'
];
var STATUS_COLUMN = 9;

/** Run once from the editor: grants permissions, creates the sheet and the retry timer. */
function setup() {
  var sheet = getSheet_();
  var file = DriveApp.getFileById(sheet.getParent().getId());
  var hasTrigger = ScriptApp.getProjectTriggers().some(function (t) {
    return t.getHandlerFunction() === 'retryPending';
  });
  if (!hasTrigger) {
    ScriptApp.newTrigger('retryPending').timeBased().everyHours(1).create();
  }
  Logger.log('Enquiry sheet "%s": %s', file.getName(), sheet.getParent().getUrl());
  Logger.log('Emails remaining today: %s', MailApp.getRemainingDailyQuota());
}

function doGet() {
  return json_({ ok: true, service: 'qubrex-enquiries' });
}

function doPost(e) {
  try {
    var input = JSON.parse(e.postData.contents);
    var result = validate_(input);
    if (!result.valid) {
      return json_({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        errors: result.errors
      });
    }

    var record;
    var row;
    var sheet;
    var lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      sheet = getSheet_();
      var props = PropertiesService.getScriptProperties();
      var number = Number(props.getProperty('NEXT_ID') || FIRST_ID);
      var now = new Date();
      record = result.data;
      record.id = 'QBX-' + number;
      record.submittedAt = Utilities.formatDate(now, 'Asia/Kolkata', 'dd MMM yyyy, hh:mm:ss a') + ' IST';
      record.createdAt = now.toISOString();

      sheet.appendRow([
        record.id, record.submittedAt, cell_(record.name), cell_(record.email), cell_(record.phone),
        cell_(record.course), fee_(record.course), cell_(record.message || '—'), 'Pending',
        RECIPIENTS.join(', ')
      ]);
      row = sheet.getLastRow();
      props.setProperty('NEXT_ID', String(number + 1));
    } finally {
      lock.releaseLock();
    }

    sheet.getRange(row, STATUS_COLUMN).setValue(send_(record, sheet));

    return json_({
      ok: true,
      enquiry: {
        id: record.id,
        name: record.name,
        email: record.email,
        course: record.course,
        createdAt: record.createdAt
      },
      message: 'Thank you, ' + record.name +
        '. Our admissions advisor will reach out within 24 hours regarding ' + record.course + '.'
    });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Unable to save your enquiry right now. Please try again.' });
  }
}

/** Resends enquiries whose email failed. Runs hourly. */
function retryPending() {
  var sheet = getSheet_();
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (String(r[STATUS_COLUMN - 1]).indexOf('Send failed') !== 0) continue;
    var record = {
      id: r[0], submittedAt: r[1], name: String(r[2]), email: String(r[3]), phone: String(r[4]),
      course: String(r[5]), message: r[7] === '—' ? '' : String(r[7])
    };
    sheet.getRange(i + 1, STATUS_COLUMN).setValue(send_(record, sheet));
  }
}

function validate_(input) {
  var text = function (v) { return typeof v === 'string' ? v.trim() : ''; };
  var data = {
    name: text(input && input.name),
    email: text(input && input.email),
    phone: text(input && input.phone),
    course: text(input && input.course),
    message: text(input && input.message)
  };
  var errors = {};
  if (data.name.length < 2 || data.name.length > 120) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  var digits = data.phone.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 15 || data.phone.length > 40) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }
  if (!data.course || data.course.length > 200) {
    errors.course = 'Please select a course from the list.';
  }
  if (data.message.length > 2000) {
    errors.message = 'Message must be under 2,000 characters.';
  }
  return { valid: Object.keys(errors).length === 0, errors: errors, data: data };
}

function getSheet_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];

  var book = SpreadsheetApp.create(SHEET_TITLE);
  var sheet = book.getSheets()[0];
  sheet.setName(SHEET_TITLE);
  sheet.appendRow(HEADERS);
  sheet.getRange(1, 1, 1, HEADERS.length)
    .setFontWeight('bold').setFontColor('#FFFFFF').setBackground('#016FEA');
  sheet.setFrozenRows(1);
  sheet.setColumnWidths(1, HEADERS.length, 180);
  props.setProperty('SHEET_ID', book.getId());
  return sheet;
}

function fee_(course) {
  return Object.prototype.hasOwnProperty.call(COURSE_FEES, course) ? COURSE_FEES[course] : DEFAULT_FEE;
}

/** Stops visitor text from being run as a spreadsheet formula. */
function cell_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function excelCopy_(sheet) {
  SpreadsheetApp.flush();
  var url = 'https://docs.google.com/spreadsheets/d/' + sheet.getParent().getId() + '/export?format=xlsx';
  return UrlFetchApp.fetch(url, {
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }
  }).getBlob().setName('qubrex_enquiries.xlsx');
}

/** Sends the notification and returns the delivery status to record. */
function send_(record, sheet) {
  try {
    var attachments = [];
    try {
      attachments.push(excelCopy_(sheet));
    } catch (attachmentError) {
      console.warn('Excel copy not attached: ' + attachmentError);
    }
    var message = record.message || 'No message provided';
    MailApp.sendEmail({
      to: RECIPIENTS.join(','),
      replyTo: record.email,
      name: 'Qubrex Admissions',
      subject: '[Qubrex Enquiry ' + record.id + '] ' + record.course + ' — ' + record.name,
      body: [
        'New Qubrex Course Enquiry (' + record.id + ')',
        '==========================================',
        'Submitted At : ' + record.submittedAt,
        'Full Name    : ' + record.name,
        'Email        : ' + record.email,
        'Phone        : ' + record.phone,
        'Course       : ' + record.course,
        'Program Fee  : ' + fee_(record.course),
        'Message      : ' + message,
        '',
        'All enquiries are collected in the Qubrex Enquiries sheet.',
        'Qubrex · Puducherry · info@qubrex.in'
      ].join('\n'),
      htmlBody: html_(record, message),
      attachments: attachments
    });
    return 'Sent to ' + RECIPIENTS.join(', ');
  } catch (err) {
    console.error(err);
    return 'Send failed (' + String(err).slice(0, 80) + ')';
  }
}

function escape_(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function html_(record, message) {
  var font = 'Segoe UI, Roboto, Helvetica, Arial, sans-serif';
  var tel = record.phone.replace(/[^\d+]/g, '');
  var label = 'margin:0 0 10px;font-size:12px;color:#475569;letter-spacing:1px;text-transform:uppercase;font-weight:700;';
  var detail = function (name, valueHtml) {
    return '<tr><td style="padding:14px 20px;border-bottom:1px solid #eef2f7;width:38%;font-size:13px;color:#64748b;vertical-align:top;">' + name +
      '</td><td style="padding:14px 20px;border-bottom:1px solid #eef2f7;font-size:14px;color:#0f172a;font-weight:600;vertical-align:top;">' + valueHtml + '</td></tr>';
  };
  var link = function (href, text) {
    return '<a href="' + escape_(href) + '" style="color:#016FEA;text-decoration:none;">' + escape_(text) + '</a>';
  };

  return '<div style="background:#f1f5f9;padding:32px 12px;font-family:' + font + ';">' +
    '<div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">' +
    '<div style="background:#016FEA;padding:28px 32px;color:#ffffff;">' +
    '<p style="margin:0;font-size:22px;font-weight:800;">Qubrex</p>' +
    '<p style="margin:2px 0 0;font-size:11px;color:#cfe3ff;letter-spacing:1.2px;text-transform:uppercase;">Beyond Learning Into Careers</p>' +
    '<p style="margin:22px 0 0;font-size:24px;font-weight:700;">New Course Enquiry</p>' +
    '<p style="margin:8px 0 0;font-size:13px;color:#e0edff;"><b>' + escape_(record.id) + '</b> &nbsp; ' + escape_(record.submittedAt) + '</p></div>' +
    '<div style="padding:28px 32px;">' +
    '<div style="background:#eef6ff;border:1px solid #cfe3ff;border-radius:12px;padding:18px 20px;">' +
    '<p style="' + label + 'color:#016FEA;">Interested Course</p>' +
    '<p style="margin:0;font-size:18px;color:#0f172a;font-weight:700;">' + escape_(record.course) + '</p>' +
    '<p style="margin:8px 0 0;font-size:14px;color:#64748b;">Program Fee: <b style="color:#016FEA;">' + fee_(record.course) + '</b></p></div>' +
    '<p style="' + label + 'margin-top:24px;">Student Details</p>' +
    '<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;">' +
    detail('Full Name', escape_(record.name)) +
    detail('Email Address', link('mailto:' + record.email, record.email)) +
    detail('Phone Number', link('tel:' + tel, record.phone)) +
    detail('Submitted On', escape_(record.submittedAt)) +
    '</table>' +
    '<p style="' + label + 'margin-top:24px;">Message &amp; Career Goals</p>' +
    '<div style="background:#f8fafc;border-left:4px solid #016FEA;border-radius:8px;padding:16px 18px;font-size:14px;line-height:1.6;color:#334155;white-space:pre-wrap;">' + escape_(message) + '</div>' +
    '<p style="margin:26px 0 0;"><a href="' + escape_('mailto:' + record.email) + '?subject=' + encodeURIComponent('Re: Your Qubrex enquiry for ' + record.course) +
    '" style="display:inline-block;background:#016FEA;color:#ffffff;border-radius:8px;padding:12px 22px;font-size:14px;font-weight:700;text-decoration:none;">Reply to Student</a></p>' +
    '<p style="margin:24px 0 0;padding-top:18px;border-top:1px solid #eef2f7;font-size:12px;color:#94a3b8;">Sent automatically from the Qubrex website enquiry form · Puducherry</p>' +
    '</div></div></div>';
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
