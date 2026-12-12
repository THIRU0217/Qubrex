/**
 * Qubrex Career Connect: 1-on-1 consultation booking backend (Google Apps Script).
 *
 * This is a SEPARATE Apps Script project from the enquiry script in ../Code.gs, so the
 * enquiry form is never touched. It keeps everything in one Google Sheet:
 *
 *   Bookings      every booking. Change the Status column to approve or cancel, or edit
 *                 Date / Time Slot to reschedule; the student is emailed automatically.
 *   Availability  mentor availability per weekday (open or closed, and the time slots).
 *   Blocked Dates days you are away (holidays, travel). No slots are offered on them.
 *
 * Setup steps: see apps-script/booking/README.md. Run `setup` once, then deploy as a web app.
 */

var RECIPIENTS = ['qubrexedu@gmail.com', 'info@qubrex.in'];
var SITE_URL = 'https://qubrex.in';
var BOOK_URL = SITE_URL + '/book-consultation';
var TZ = 'Asia/Kolkata';
var SHEET_TITLE = 'Qubrex Consultations';
var FIRST_ID = 1001;
var WINDOW_DAYS = 21;          // how far ahead students can book
var MIN_NOTICE_HOURS = 3;      // a slot closes this long before it starts
var MAX_ACTIVE_PER_PERSON = 2; // open bookings allowed per email or mobile number

var STATUSES = ['Pending', 'Approved', 'Cancelled', 'Completed', 'No-show'];
var ACTIVE = ['Pending', 'Approved'];
var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var DEFAULT_SLOTS = '10:00 AM, 11:00 AM, 12:00 PM, 3:00 PM, 4:00 PM, 5:00 PM, 6:00 PM';

var BOOKINGS = 'Bookings';
var AVAILABILITY = 'Availability';
var BLOCKED = 'Blocked Dates';
var HEADERS = [
  'Booking ID', 'Created (IST)', 'Status', 'Date', 'Time Slot', 'Mode', 'Name', 'Mobile', 'Email',
  'Current Status', 'Qualification', 'Interested Technology', 'Career Goals',
  'Meeting Link / Venue', 'Admin Notes', 'Source', 'Manage Token', 'Email Log'
];
var COL = {
  id: 1, created: 2, status: 3, date: 4, slot: 5, mode: 6, name: 7, phone: 8, email: 9,
  current: 10, qualification: 11, tech: 12, goals: 13, venue: 14, notes: 15, source: 16, token: 17, log: 18
};

var MODES = ['Online', 'In-person'];
var CURRENT_STATUS = [
  'School student', 'College student', 'Recent graduate', 'Working professional',
  'Switching careers', 'Other'
];
var QUALIFICATIONS = [
  'Class 12 / HSC', 'Diploma', 'B.E / B.Tech', 'B.Sc / BCA', 'B.Com / BBA / BA',
  'M.E / M.Tech / MCA / M.Sc', 'MBA / Other postgraduate', 'Other'
];

/* -------------------------------------------------------------------------- */
/* Setup                                                                       */
/* -------------------------------------------------------------------------- */

/** Run once from the editor: grants permissions, creates the sheet and the edit trigger. */
function setup() {
  var book = getBook_();
  var has = ScriptApp.getProjectTriggers().some(function (t) {
    return t.getHandlerFunction() === 'onSheetEdit';
  });
  if (!has) {
    ScriptApp.newTrigger('onSheetEdit').forSpreadsheet(book).onEdit().create();
  }
  Logger.log('Consultation sheet: %s', book.getUrl());
  Logger.log('Emails remaining today: %s', MailApp.getRemainingDailyQuota());
}

function getBook_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);

  var book = SpreadsheetApp.create(SHEET_TITLE);
  book.setSpreadsheetTimeZone(TZ);

  var bookings = book.getSheets()[0];
  bookings.setName(BOOKINGS);
  bookings.appendRow(HEADERS);
  styleHeader_(bookings, HEADERS.length);
  bookings.setFrozenRows(1);
  bookings.setColumnWidths(1, HEADERS.length, 150);
  bookings.setColumnWidth(COL.goals, 320);
  bookings.setColumnWidth(COL.venue, 260);
  bookings.setColumnWidth(COL.log, 320);
  // Dates, slots and phone numbers stay as plain text so Sheets never reformats them.
  [COL.id, COL.date, COL.slot, COL.phone, COL.token].forEach(function (c) {
    bookings.getRange(2, c, 1000, 1).setNumberFormat('@');
  });
  bookings.getRange(2, COL.status, 1000, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build()
  );
  bookings.hideColumns(COL.token);

  var avail = book.insertSheet(AVAILABILITY);
  avail.appendRow(['Day', 'Open? (YES / NO)', 'Time slots (comma separated, e.g. 10:00 AM, 4:00 PM)']);
  styleHeader_(avail, 3);
  DAY_NAMES.forEach(function (day, i) {
    avail.appendRow([day, i === 0 ? 'NO' : 'YES', i === 0 ? '' : DEFAULT_SLOTS]);
  });
  avail.getRange(2, 3, 7, 1).setNumberFormat('@');
  avail.setColumnWidths(1, 2, 150);
  avail.setColumnWidth(3, 520);
  avail.setFrozenRows(1);

  var blocked = book.insertSheet(BLOCKED);
  blocked.appendRow(['Date (YYYY-MM-DD)', 'Reason (optional)']);
  styleHeader_(blocked, 2);
  blocked.getRange(2, 1, 500, 1).setNumberFormat('@');
  blocked.setColumnWidths(1, 2, 220);
  blocked.setFrozenRows(1);

  props.setProperty('SHEET_ID', book.getId());
  return book;
}

function styleHeader_(sheet, width) {
  sheet.getRange(1, 1, 1, width).setFontWeight('bold').setFontColor('#FFFFFF').setBackground('#016FEA');
}

/* -------------------------------------------------------------------------- */
/* Web app endpoints                                                           */
/* -------------------------------------------------------------------------- */

function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    var action = p.action || 'slots';
    if (action === 'slots') {
      return json_({ ok: true, days: getDays_(null), generatedAt: new Date().toISOString() });
    }
    if (action === 'booking') {
      var found = findBooking_(String(p.id || ''), String(p.t || ''));
      if (!found) return json_({ ok: false, error: 'We could not find that booking. Please use the link in your email.' });
      return json_({ ok: true, booking: publicBooking_(found.values), days: getDays_(found.values[COL.id - 1]) });
    }
    return json_({ ok: true, service: 'qubrex-consultations' });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Something went wrong. Please try again.' });
  }
}

function doPost(e) {
  try {
    var input = JSON.parse(e.postData.contents);
    var action = input && input.action;
    if (action === 'book') return book_(input);
    if (action === 'reschedule') return reschedule_(input);
    if (action === 'cancel') return cancel_(input);
    return json_({ ok: false, error: 'Unknown request.' });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Unable to complete your request right now. Please try again.' });
  }
}

/* -------------------------------------------------------------------------- */
/* Booking actions                                                             */
/* -------------------------------------------------------------------------- */

function book_(input) {
  // Hidden field only bots fill in: pretend it worked and save nothing.
  if (text_(input.website)) return json_({ ok: true, booking: { id: 'QBC-0000' } });

  var checked = validate_(input);
  if (!checked.valid) {
    return json_({ ok: false, error: 'Please check the highlighted fields and try again.', errors: checked.errors });
  }
  var d = checked.data;

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  var record;
  var sheet;
  try {
    var book = getBook_();
    sheet = book.getSheetByName(BOOKINGS);
    var rows = readBookings_(sheet);

    if (!isSlotOpen_(d.date, d.slot, null, rows)) {
      return json_({
        ok: false,
        code: 'slot_unavailable',
        error: 'Sorry, that slot has just been taken or is no longer open. Please pick another time.',
        days: getDays_(null, rows)
      });
    }
    if (countActiveFor_(rows, d.email, d.phone) >= MAX_ACTIVE_PER_PERSON) {
      return json_({
        ok: false,
        error: 'You already have ' + MAX_ACTIVE_PER_PERSON + ' upcoming bookings with these details. ' +
          'Please use the link in your email to change one, or call 9150232601.'
      });
    }

    var props = PropertiesService.getScriptProperties();
    var number = Number(props.getProperty('NEXT_ID') || FIRST_ID);
    props.setProperty('NEXT_ID', String(number + 1));
    record = d;
    record.id = 'QBC-' + number;
    record.token = Utilities.getUuid().replace(/-/g, '').slice(0, 24);
    record.createdAt = Utilities.formatDate(new Date(), TZ, 'dd MMM yyyy, hh:mm a') + ' IST';

    var row = new Array(HEADERS.length).fill('');
    row[COL.id - 1] = record.id;
    row[COL.created - 1] = record.createdAt;
    row[COL.status - 1] = 'Pending';
    row[COL.date - 1] = d.date;
    row[COL.slot - 1] = d.slot;
    row[COL.mode - 1] = d.mode;
    row[COL.name - 1] = cell_(d.name);
    row[COL.phone - 1] = d.phone; // digits, spaces and + only (validated above), so it cannot be a formula
    row[COL.email - 1] = cell_(d.email);
    row[COL.current - 1] = d.currentStatus;
    row[COL.qualification - 1] = d.qualification;
    row[COL.tech - 1] = cell_(d.technology);
    row[COL.goals - 1] = cell_(d.goals || '—');
    row[COL.source - 1] = cell_(d.source || 'direct');
    row[COL.token - 1] = record.token;
    sheet.appendRow(row);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  var log = [
    'Student: ' + safeSend_(function () { sendStudentReceived_(record); }),
    'Admin: ' + safeSend_(function () { sendAdminNew_(record, sheet.getParent().getUrl()); })
  ].join(' | ');
  setLog_(sheet, record.id, log);

  return json_({
    ok: true,
    booking: { id: record.id, name: record.name, date: record.date, slot: record.slot, mode: record.mode, status: 'Pending' },
    message: 'Your request is in. We have emailed the details to ' + record.email + '.'
  });
}

function reschedule_(input) {
  var date = text_(input.date);
  var slot = normalizeSlot_(text_(input.slot));
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  var values;
  var oldWhen;
  var sheet;
  try {
    var book = getBook_();
    sheet = book.getSheetByName(BOOKINGS);
    var found = findBooking_(String(input.id || ''), String(input.token || ''), sheet);
    if (!found) return json_({ ok: false, error: 'We could not find that booking.' });
    values = found.values;
    if (ACTIVE.indexOf(values[COL.status - 1]) === -1) {
      return json_({ ok: false, error: 'This booking is ' + String(values[COL.status - 1]).toLowerCase() + ' and cannot be changed.' });
    }
    var rows = readBookings_(sheet);
    if (!slot || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !isSlotOpen_(date, slot, values[COL.id - 1], rows)) {
      return json_({
        ok: false,
        code: 'slot_unavailable',
        error: 'Sorry, that slot is no longer open. Please pick another time.',
        days: getDays_(values[COL.id - 1], rows)
      });
    }
    oldWhen = whenText_(values[COL.date - 1], values[COL.slot - 1]);
    sheet.getRange(found.row, COL.date).setValue(date);
    sheet.getRange(found.row, COL.slot).setValue(slot);
    sheet.getRange(found.row, COL.status).setValue('Pending');
    SpreadsheetApp.flush();
    values[COL.date - 1] = date;
    values[COL.slot - 1] = slot;
    values[COL.status - 1] = 'Pending';
  } finally {
    lock.releaseLock();
  }

  var record = recordFromRow_(values);
  var log = [
    'Student: ' + safeSend_(function () { sendStudentRescheduled_(record, oldWhen, true); }),
    'Admin: ' + safeSend_(function () { sendAdminChange_(record, 'Rescheduled by the student (was ' + oldWhen + ')', sheet.getParent().getUrl()); })
  ].join(' | ');
  setLog_(sheet, record.id, 'Rescheduled by student. ' + log);

  return json_({ ok: true, booking: publicBooking_(values), message: 'Your session has been moved. We will confirm the new time by email.' });
}

function cancel_(input) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  var values;
  var sheet;
  try {
    var book = getBook_();
    sheet = book.getSheetByName(BOOKINGS);
    var found = findBooking_(String(input.id || ''), String(input.token || ''), sheet);
    if (!found) return json_({ ok: false, error: 'We could not find that booking.' });
    values = found.values;
    if (ACTIVE.indexOf(values[COL.status - 1]) === -1) {
      return json_({ ok: false, error: 'This booking is already ' + String(values[COL.status - 1]).toLowerCase() + '.' });
    }
    sheet.getRange(found.row, COL.status).setValue('Cancelled');
    SpreadsheetApp.flush();
    values[COL.status - 1] = 'Cancelled';
  } finally {
    lock.releaseLock();
  }

  var record = recordFromRow_(values);
  var log = [
    'Student: ' + safeSend_(function () { sendStudentCancelled_(record); }),
    'Admin: ' + safeSend_(function () { sendAdminChange_(record, 'Cancelled by the student', sheet.getParent().getUrl()); })
  ].join(' | ');
  setLog_(sheet, record.id, 'Cancelled by student. ' + log);

  return json_({ ok: true, booking: publicBooking_(values), message: 'Your booking has been cancelled.' });
}

/* -------------------------------------------------------------------------- */
/* Admin edits in the sheet                                                    */
/* -------------------------------------------------------------------------- */

/** Installable edit trigger: emails the student when you approve, cancel or move a booking. */
function onSheetEdit(e) {
  try {
    if (!e || !e.range) return;
    var sheet = e.range.getSheet();
    if (sheet.getName() !== BOOKINGS || e.range.getRow() < 2) return;
    if (e.range.getNumRows() !== 1 || e.range.getNumColumns() !== 1) return;
    var row = e.range.getRow();
    var col = e.range.getColumn();

    if (col === COL.status) {
      var status = String(e.value || '');
      var before = String(e.oldValue || '');
      if (status === before) return;
      var values = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];
      var record = recordFromRow_(values);
      if (!record.id) return;
      var result = '';
      if (status === 'Approved') result = safeSend_(function () { sendStudentApproved_(record); });
      else if (status === 'Cancelled') result = safeSend_(function () { sendStudentCancelled_(record); });
      else return;
      setLog_(sheet, record.id, 'Status set to ' + status + ' by admin. Student: ' + result);
      return;
    }

    if (col === COL.date || col === COL.slot) {
      var lock = LockService.getScriptLock();
      lock.waitLock(30000);
      var vals;
      var oldWhen;
      try {
        vals = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];
        var oldDate = col === COL.date ? String(e.oldValue || '') : String(vals[COL.date - 1]);
        var oldSlot = col === COL.slot ? String(e.oldValue || '') : String(vals[COL.slot - 1]);
        var newDate = String(vals[COL.date - 1]).trim();
        var newSlot = normalizeSlot_(String(vals[COL.slot - 1]));
        if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate) || !newSlot) {
          revert_(sheet, row, col, e.oldValue, 'Use a date like 2026-12-20 and a time like 4:00 PM.');
          return;
        }
        var rows = readBookings_(sheet);
        var editedIsActive = ACTIVE.indexOf(String(vals[COL.status - 1])) !== -1;
        var clash = editedIsActive && rows.some(function (r) {
          return r.row !== row && ACTIVE.indexOf(r.values[COL.status - 1]) !== -1 &&
            String(r.values[COL.date - 1]) === newDate && normalizeSlot_(String(r.values[COL.slot - 1])) === newSlot;
        });
        if (clash) {
          revert_(sheet, row, col, e.oldValue, 'That slot is already booked by someone else.');
          return;
        }
        if (newSlot !== String(vals[COL.slot - 1])) sheet.getRange(row, COL.slot).setValue(newSlot);
        vals[COL.slot - 1] = newSlot;
        oldWhen = whenText_(oldDate, oldSlot);
      } finally {
        lock.releaseLock();
      }
      var rec = recordFromRow_(vals);
      if (!rec.id || ACTIVE.indexOf(String(vals[COL.status - 1])) === -1) return;
      var sent = safeSend_(function () { sendStudentRescheduled_(rec, oldWhen, false); });
      setLog_(sheet, rec.id, 'Moved by admin from ' + oldWhen + '. Student: ' + sent);
    }
  } catch (err) {
    console.error(err);
  }
}

function revert_(sheet, row, col, oldValue, message) {
  sheet.getRange(row, col).setValue(oldValue === undefined || oldValue === null ? '' : oldValue);
  SpreadsheetApp.getActiveSpreadsheet().toast(message, 'Change undone', 8);
}

/* -------------------------------------------------------------------------- */
/* Availability                                                                */
/* -------------------------------------------------------------------------- */

/** Next WINDOW_DAYS days, each with its slots and whether each slot is still free. */
function getDays_(excludeId, preloadedRows) {
  var book = getBook_();
  var rows = preloadedRows || readBookings_(book.getSheetByName(BOOKINGS));
  var weekly = readWeekly_(book);
  var blocked = readBlocked_(book);
  var taken = takenMap_(rows, excludeId);

  var today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd').split('-').map(Number);
  var days = [];
  for (var i = 0; i <= WINDOW_DAYS; i++) {
    var utc = new Date(Date.UTC(today[0], today[1] - 1, today[2] + i));
    var date = Utilities.formatDate(utc, 'UTC', 'yyyy-MM-dd');
    if (blocked[date]) continue;
    var slots = weekly[utc.getUTCDay()] || [];
    var list = [];
    slots.forEach(function (slot) {
      if (slotStartMs_(date, slot) < Date.now() + MIN_NOTICE_HOURS * 3600000) return;
      list.push({ time: slot, available: !taken[date + '|' + slot] });
    });
    if (list.length) days.push({ date: date, slots: list });
  }
  return days;
}

function isSlotOpen_(date, slot, excludeId, rows) {
  var book = getBook_();
  var weekly = readWeekly_(book);
  var blocked = readBlocked_(book);
  if (blocked[date]) return false;
  var p = date.split('-').map(Number);
  var utc = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
  if (isNaN(utc.getTime())) return false;
  var offered = weekly[utc.getUTCDay()] || [];
  if (offered.indexOf(slot) === -1) return false;
  var ms = slotStartMs_(date, slot);
  var latest = Date.now() + WINDOW_DAYS * 86400000 + 86400000;
  if (ms < Date.now() + MIN_NOTICE_HOURS * 3600000 || ms > latest) return false;
  return !takenMap_(rows, excludeId)[date + '|' + slot];
}

function readWeekly_(book) {
  var sheet = book.getSheetByName(AVAILABILITY);
  var weekly = {};
  sheet.getRange(2, 1, 7, 3).getValues().forEach(function (r) {
    var idx = DAY_NAMES.indexOf(String(r[0]).trim());
    if (idx === -1 || String(r[1]).trim().toUpperCase() !== 'YES') return;
    var seen = {};
    weekly[idx] = String(r[2]).split(',').map(normalizeSlot_).filter(function (s) {
      if (!s || seen[s]) return false;
      seen[s] = true;
      return true;
    }).sort(function (a, b) { return slotMinutes_(a) - slotMinutes_(b); });
  });
  return weekly;
}

function readBlocked_(book) {
  var sheet = book.getSheetByName(BLOCKED);
  var map = {};
  var last = sheet.getLastRow();
  if (last < 2) return map;
  sheet.getRange(2, 1, last - 1, 1).getValues().forEach(function (r) {
    var v = r[0];
    if (v instanceof Date) v = Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
    v = String(v).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) map[v] = true;
  });
  return map;
}

function readBookings_(sheet) {
  var last = sheet.getLastRow();
  if (last < 2) return [];
  return sheet.getRange(2, 1, last - 1, HEADERS.length).getValues().map(function (values, i) {
    return { row: i + 2, values: values };
  });
}

function takenMap_(rows, excludeId) {
  var map = {};
  (rows || []).forEach(function (r) {
    var v = r.values;
    if (ACTIVE.indexOf(String(v[COL.status - 1])) === -1) return;
    if (excludeId && String(v[COL.id - 1]) === String(excludeId)) return;
    map[String(v[COL.date - 1]).trim() + '|' + normalizeSlot_(String(v[COL.slot - 1]))] = true;
  });
  return map;
}

function countActiveFor_(rows, email, phone) {
  var e = email.toLowerCase();
  var p = phone.replace(/\D/g, '').slice(-10);
  var now = Date.now();
  return rows.filter(function (r) {
    var v = r.values;
    if (ACTIVE.indexOf(String(v[COL.status - 1])) === -1) return false;
    var ms = slotStartMs_(String(v[COL.date - 1]), normalizeSlot_(String(v[COL.slot - 1])));
    if (!isNaN(ms) && ms < now) return false; // past sessions no longer count
    return String(v[COL.email - 1]).toLowerCase() === e || String(v[COL.phone - 1]).replace(/\D/g, '').slice(-10) === p;
  }).length;
}

/** "10 am", "10:00AM" or "15:00" all become "10:00 AM" / "3:00 PM". Returns '' when unreadable. */
function normalizeSlot_(raw) {
  var m = String(raw).trim().toUpperCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/);
  if (!m) return '';
  var h = Number(m[1]);
  var min = Number(m[2] || 0);
  var mer = m[3];
  if (min > 59) return '';
  if (!mer) {
    if (h > 23) return '';
    mer = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
  } else if (h < 1 || h > 12) {
    return '';
  }
  return h + ':' + (min < 10 ? '0' : '') + min + ' ' + mer;
}

function slotMinutes_(slot) {
  var m = slot.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
  if (!m) return NaN;
  return ((Number(m[1]) % 12) + (m[3] === 'PM' ? 12 : 0)) * 60 + Number(m[2]);
}

/** Start of the slot as epoch milliseconds, treating the date and time as India time. */
function slotStartMs_(date, slot) {
  var p = String(date).split('-').map(Number);
  var minutes = slotMinutes_(slot);
  if (p.length !== 3 || isNaN(minutes)) return NaN;
  return Date.UTC(p[0], p[1] - 1, p[2], 0, minutes) - 330 * 60000;
}

/* -------------------------------------------------------------------------- */
/* Validation and helpers                                                      */
/* -------------------------------------------------------------------------- */

function text_(v) {
  return typeof v === 'string' ? v.trim() : '';
}

function validate_(input) {
  var d = {
    name: text_(input.name),
    phone: text_(input.phone),
    email: text_(input.email),
    currentStatus: text_(input.currentStatus),
    qualification: text_(input.qualification),
    technology: text_(input.technology),
    goals: text_(input.goals),
    date: text_(input.date),
    slot: normalizeSlot_(text_(input.slot)),
    mode: text_(input.mode),
    source: text_(input.source).slice(0, 120),
    consent: input.consent === true
  };
  var errors = {};
  if (d.name.length < 2 || d.name.length > 120) errors.name = 'Please enter your full name.';
  var digits = d.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15 || d.phone.length > 40 || !/^[+\d\s()-]+$/.test(d.phone)) errors.phone = 'Please enter a valid mobile number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || d.email.length > 160) errors.email = 'Please enter a valid email address.';
  if (CURRENT_STATUS.indexOf(d.currentStatus) === -1) errors.currentStatus = 'Please choose your current status.';
  if (QUALIFICATIONS.indexOf(d.qualification) === -1) errors.qualification = 'Please choose your qualification.';
  if (!d.technology || d.technology.length > 200) errors.technology = 'Please choose a technology.';
  if (d.goals.length > 1500) errors.goals = 'Please keep this under 1,500 characters.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) errors.date = 'Please choose a date.';
  if (!d.slot) errors.slot = 'Please choose a time slot.';
  if (MODES.indexOf(d.mode) === -1) errors.mode = 'Please choose online or in-person.';
  if (!d.consent) errors.consent = 'Please tick the box so we can contact you about this booking.';
  return { valid: Object.keys(errors).length === 0, errors: errors, data: d };
}

function findBooking_(id, token, sheetArg) {
  if (!/^QBC-\d+$/.test(id) || !token) return null;
  var sheet = sheetArg || getBook_().getSheetByName(BOOKINGS);
  var rows = readBookings_(sheet);
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i].values[COL.id - 1]) === id) {
      return String(rows[i].values[COL.token - 1]) === token ? rows[i] : null;
    }
  }
  return null;
}

/** What a student may see about their own booking. No phone, email or goals. */
function publicBooking_(v) {
  return {
    id: String(v[COL.id - 1]),
    name: String(v[COL.name - 1]),
    date: String(v[COL.date - 1]),
    slot: normalizeSlot_(String(v[COL.slot - 1])),
    mode: String(v[COL.mode - 1]),
    status: String(v[COL.status - 1])
  };
}

function recordFromRow_(v) {
  return {
    id: String(v[COL.id - 1]),
    createdAt: String(v[COL.created - 1]),
    status: String(v[COL.status - 1]),
    date: String(v[COL.date - 1]),
    slot: normalizeSlot_(String(v[COL.slot - 1])) || String(v[COL.slot - 1]),
    mode: String(v[COL.mode - 1]),
    name: String(v[COL.name - 1]),
    phone: String(v[COL.phone - 1]),
    email: String(v[COL.email - 1]),
    currentStatus: String(v[COL.current - 1]),
    qualification: String(v[COL.qualification - 1]),
    technology: String(v[COL.tech - 1]),
    goals: String(v[COL.goals - 1]),
    venue: String(v[COL.venue - 1]),
    source: String(v[COL.source - 1]),
    token: String(v[COL.token - 1])
  };
}

function setLog_(sheet, id, message) {
  try {
    var rows = readBookings_(sheet);
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i].values[COL.id - 1]) === id) {
        sheet.getRange(rows[i].row, COL.log).setValue(
          Utilities.formatDate(new Date(), TZ, 'dd MMM, hh:mm a') + ' · ' + message
        );
        return;
      }
    }
  } catch (err) {
    console.error(err);
  }
}

/** Stops visitor text from being run as a spreadsheet formula. */
function cell_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function safeSend_(fn) {
  try {
    fn();
    return 'sent';
  } catch (err) {
    console.error(err);
    return 'failed (' + String(err).slice(0, 70) + ')';
  }
}

/* -------------------------------------------------------------------------- */
/* Emails                                                                      */
/* -------------------------------------------------------------------------- */

function prettyDate_(date) {
  var p = String(date).split('-').map(Number);
  if (p.length !== 3 || isNaN(p[0])) return String(date);
  return Utilities.formatDate(new Date(Date.UTC(p[0], p[1] - 1, p[2], 12)), 'UTC', 'EEEE, d MMMM yyyy');
}

function whenText_(date, slot) {
  return prettyDate_(date) + ' at ' + (normalizeSlot_(String(slot)) || slot) + ' IST';
}

function manageUrl_(r) {
  return BOOK_URL + '?manage=' + encodeURIComponent(r.id) + '&t=' + encodeURIComponent(r.token);
}

function escape_(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function shell_(heading, intro, bodyHtml) {
  var font = 'Segoe UI, Roboto, Helvetica, Arial, sans-serif';
  return '<div style="background:#f1f5f9;padding:32px 12px;font-family:' + font + ';">' +
    '<div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">' +
    '<div style="background:#016FEA;padding:28px 32px;color:#ffffff;">' +
    '<p style="margin:0;font-size:22px;font-weight:800;">Qubrex Career Connect</p>' +
    '<p style="margin:2px 0 0;font-size:11px;color:#cfe3ff;letter-spacing:1.2px;text-transform:uppercase;">Beyond Learning Into Careers</p>' +
    '<p style="margin:22px 0 0;font-size:24px;font-weight:700;">' + escape_(heading) + '</p>' +
    (intro ? '<p style="margin:8px 0 0;font-size:14px;color:#e0edff;line-height:1.5;">' + escape_(intro) + '</p>' : '') +
    '</div><div style="padding:28px 32px;">' + bodyHtml +
    '<p style="margin:24px 0 0;padding-top:18px;border-top:1px solid #eef2f7;font-size:12px;color:#94a3b8;">' +
    'Qubrex · Puducherry · info@qubrex.in · 9150232601</p></div></div></div>';
}

function rowHtml_(name, valueHtml) {
  return '<tr><td style="padding:12px 18px;border-bottom:1px solid #eef2f7;width:36%;font-size:13px;color:#64748b;vertical-align:top;">' + name +
    '</td><td style="padding:12px 18px;border-bottom:1px solid #eef2f7;font-size:14px;color:#0f172a;font-weight:600;vertical-align:top;">' + valueHtml + '</td></tr>';
}

function button_(href, label) {
  return '<a href="' + escape_(href) + '" style="display:inline-block;background:#016FEA;color:#ffffff;border-radius:8px;padding:12px 22px;font-size:14px;font-weight:700;text-decoration:none;">' + escape_(label) + '</a>';
}

function sessionTable_(r) {
  var venue = r.venue
    ? rowHtml_(r.mode === 'Online' ? 'Meeting link' : 'Venue', escape_(r.venue))
    : '';
  return '<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;">' +
    rowHtml_('Reference', escape_(r.id)) +
    rowHtml_('Date', escape_(prettyDate_(r.date))) +
    rowHtml_('Time', escape_(r.slot) + ' IST') +
    rowHtml_('Mode', escape_(r.mode === 'Online' ? 'Online' : 'In person at Qubrex, Puducherry')) +
    venue + '</table>';
}

function send_(to, subject, plain, html, replyTo) {
  var options = { to: to, name: 'Qubrex Career Connect', subject: subject, body: plain, htmlBody: html };
  if (replyTo) options.replyTo = replyTo;
  MailApp.sendEmail(options);
}

function sendStudentReceived_(r) {
  var body = '<p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.6;">Hi ' + escape_(r.name) +
    ', thank you for booking a one-to-one career consultation. We have reserved this slot for you. ' +
    'The Qubrex team will review your request and email you as soon as it is confirmed.</p>' +
    sessionTable_(r) +
    '<p style="margin:20px 0 6px;font-size:14px;color:#334155;line-height:1.6;">Plans changed? You can move or cancel the session yourself:</p>' +
    '<p style="margin:0;">' + button_(manageUrl_(r), 'Reschedule or cancel') + '</p>';
  var plain = 'Hi ' + r.name + ',\n\nWe have received your career consultation request and reserved this slot:\n' +
    whenText_(r.date, r.slot) + '\nMode: ' + r.mode + '\nReference: ' + r.id +
    '\n\nWe will email you when the team confirms it.\nReschedule or cancel: ' + manageUrl_(r) + '\n\nQubrex Puducherry';
  send_(r.email, 'We have received your booking (' + r.id + ') | Qubrex Career Connect', plain,
    shell_('Booking request received', 'Your slot is reserved while we confirm it.', body));
}

function sendStudentApproved_(r) {
  var joining = r.venue
    ? ''
    : '<p style="margin:16px 0 0;font-size:14px;color:#334155;line-height:1.6;">' +
      (r.mode === 'Online'
        ? 'We will send the meeting link before the session.'
        : 'We will share the exact address before the session.') + '</p>';
  var body = '<p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.6;">Hi ' + escape_(r.name) +
    ', your career consultation is <b>confirmed</b>. Please be ready a few minutes early, and bring any questions about courses, projects or career paths.</p>' +
    sessionTable_(r) + joining +
    '<p style="margin:20px 0 0;">' + button_(manageUrl_(r), 'Reschedule or cancel') + '</p>';
  var plain = 'Hi ' + r.name + ',\n\nYour career consultation is confirmed:\n' + whenText_(r.date, r.slot) +
    '\nMode: ' + r.mode + (r.venue ? '\n' + (r.mode === 'Online' ? 'Meeting link: ' : 'Venue: ') + r.venue : '') +
    '\nReference: ' + r.id + '\n\nReschedule or cancel: ' + manageUrl_(r) + '\n\nQubrex Puducherry';
  send_(r.email, 'Confirmed: your career consultation on ' + prettyDate_(r.date), plain,
    shell_('Your consultation is confirmed', 'We look forward to speaking with you.', body));
}

function sendStudentRescheduled_(r, oldWhen, byStudent) {
  var intro = byStudent
    ? 'You moved your session. We will confirm the new time by email.'
    : 'The Qubrex team has moved your session to a new time.';
  var body = '<p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.6;">Hi ' + escape_(r.name) + ', ' +
    escape_(intro.charAt(0).toLowerCase() + intro.slice(1)) + ' It was earlier on ' + escape_(oldWhen) + '.</p>' +
    sessionTable_(r) +
    '<p style="margin:20px 0 0;">' + button_(manageUrl_(r), 'Need a different time?') + '</p>';
  var plain = 'Hi ' + r.name + ',\n\nYour session is now on ' + whenText_(r.date, r.slot) + ' (earlier: ' + oldWhen +
    ').\nReference: ' + r.id + '\nChange it again: ' + manageUrl_(r) + '\n\nQubrex Puducherry';
  send_(r.email, 'Your consultation has moved (' + r.id + ')', plain, shell_('Your session has moved', intro, body));
}

function sendStudentCancelled_(r) {
  var body = '<p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.6;">Hi ' + escape_(r.name) +
    ', your consultation (' + escape_(r.id) + ') on ' + escape_(whenText_(r.date, r.slot)) +
    ' has been cancelled. You are welcome to book a new time whenever you are ready.</p>' +
    '<p style="margin:0;">' + button_(BOOK_URL, 'Book a new slot') + '</p>';
  var plain = 'Hi ' + r.name + ',\n\nYour consultation ' + r.id + ' on ' + whenText_(r.date, r.slot) +
    ' has been cancelled.\nBook a new slot: ' + BOOK_URL + '\n\nQubrex Puducherry';
  send_(r.email, 'Your consultation has been cancelled (' + r.id + ')', plain, shell_('Booking cancelled', '', body));
}

function adminDetails_(r) {
  var tel = r.phone.replace(/[^\d+]/g, '');
  return '<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;">' +
    rowHtml_('Reference', escape_(r.id)) +
    rowHtml_('When', escape_(whenText_(r.date, r.slot))) +
    rowHtml_('Mode', escape_(r.mode)) +
    rowHtml_('Name', escape_(r.name)) +
    rowHtml_('Mobile', '<a href="tel:' + escape_(tel) + '" style="color:#016FEA;text-decoration:none;">' + escape_(r.phone) + '</a>') +
    rowHtml_('Email', '<a href="mailto:' + escape_(r.email) + '" style="color:#016FEA;text-decoration:none;">' + escape_(r.email) + '</a>') +
    rowHtml_('Current status', escape_(r.currentStatus)) +
    rowHtml_('Qualification', escape_(r.qualification)) +
    rowHtml_('Interested in', escape_(r.technology)) +
    rowHtml_('Source', escape_(r.source || 'direct')) +
    '</table>' +
    '<p style="margin:20px 0 6px;font-size:12px;color:#475569;letter-spacing:1px;text-transform:uppercase;font-weight:700;">Career goals</p>' +
    '<div style="background:#f8fafc;border-left:4px solid #016FEA;border-radius:8px;padding:16px 18px;font-size:14px;line-height:1.6;color:#334155;white-space:pre-wrap;">' +
    escape_(r.goals || '—') + '</div>';
}

function sendAdminNew_(r, sheetUrl) {
  var body = adminDetails_(r) +
    '<p style="margin:22px 0 0;font-size:14px;color:#334155;line-height:1.6;">To confirm, open the sheet and set <b>Status</b> to <b>Approved</b>. ' +
    'Add the meeting link or venue in the <b>Meeting Link / Venue</b> column first, and the student gets it in the email.</p>' +
    '<p style="margin:16px 0 0;">' + button_(sheetUrl, 'Open the bookings sheet') + '</p>';
  var plain = 'New consultation booking ' + r.id + '\n' + whenText_(r.date, r.slot) + ' · ' + r.mode + '\n' +
    r.name + ' · ' + r.phone + ' · ' + r.email + '\nInterested in: ' + r.technology + '\nGoals: ' + (r.goals || '-') +
    '\n\nApprove in the sheet: ' + sheetUrl;
  send_(RECIPIENTS.join(','), '[Consultation ' + r.id + '] ' + r.name + ' · ' + whenText_(r.date, r.slot), plain,
    shell_('New consultation booking', whenText_(r.date, r.slot), body), r.email);
}

function sendAdminChange_(r, what, sheetUrl) {
  var body = '<p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.6;">' + escape_(what) + '.</p>' +
    adminDetails_(r) + '<p style="margin:20px 0 0;">' + button_(sheetUrl, 'Open the bookings sheet') + '</p>';
  var plain = what + '\n' + r.id + ' · ' + r.name + ' · ' + whenText_(r.date, r.slot) + '\n' + sheetUrl;
  send_(RECIPIENTS.join(','), '[Consultation ' + r.id + '] ' + what, plain, shell_('Booking update', what, body), r.email);
}
