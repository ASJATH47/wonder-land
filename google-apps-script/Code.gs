/**
 * WONDER LAND - contact form receiver
 *
 * This script runs inside Google Apps Script (script.google.com). It receives the
 * enquiries sent by the website's /api/contact route and appends them as rows
 * to a Google Sheet.
 *
 * SETUP (one time, by the project team's Google account):
 *   1. Create a Google Sheet in the project team's Google account. Copy its ID from the URL:
 *      https://docs.google.com/spreadsheets/d/<THIS_PART_IS_THE_ID>/edit
 *   2. In the Sheet, go to Extensions > Apps Script. Paste this whole file into Code.gs.
 *   3. Project Settings (gear icon) > Script properties > Add property:
 *        SHEET_ID        = the spreadsheet ID from step 1
 *        SHARED_SECRET   = a long random string (e.g. 40+ random characters)
 *      Put the SAME SHARED_SECRET value in the website's .env.local as
 *      GOOGLE_APPS_SCRIPT_SECRET. Never put the secret in this file or in GitHub.
 *   4. Run the function setupSheet() once from the editor (Run button). Approve the permissions.
 *      The "Enquiries" tab gets its headings automatically; setupSheet() just makes it happen early.
 *   5. Deploy > New deployment > type: Web app.
 *        Execute as: Me
 *        Who has access: Anyone
 *      Copy the Web app URL (ends in /exec) into the website's .env.local
 *      as GOOGLE_APPS_SCRIPT_URL.
 *
 * Whenever you change this code, deploy a NEW version (Deploy > Manage deployments > edit > New version),
 * otherwise the website keeps calling the old version.
 *
 * RESPONSES sent back to the website:
 *   { status: "saved", id: "..." }            the row is in the sheet (or was already there)
 *   { status: "rejected", error: "..." }      the data failed a check; nothing was written
 *   { status: "error", error: "..." }         something went wrong; nothing was written
 * The website only shows "thank you" when it gets status "saved" with the same id it sent.
 */

var SHEET_NAME = 'Enquiries';

// Column order. If you change this list, change the row written in doPost() to match.
var HEADERS = [
  'Received at (sheet time zone)',
  'Enquiry ID',
  'Name',
  'Email',
  'Travel interest (English)',
  'Travel interest (selected language)',
  'Message',
  'Website language',
  'Consent given',
  'Source',
  'Submitted at (website clock, ISO)'
];

// Limits. These must match lib/contact-validation.ts on the website.
var LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 120 },
  message: { min: 5, max: 2000 },
  interest: { max: 80 },
  locale: { max: 5 },
  source: { max: 60 },
  submittedAt: { max: 40 },
  id: { max: 64 }
};

var ALLOWED_INTERESTS = [
  'beaches', 'mountains', 'heritage', 'wildlife', 'adventure', 'entertainment', 'not-sure', ''
];
var ALLOWED_LOCALES = ['en', 'ta', 'si'];
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Creates the "Enquiries" tab with headings. Run once (optional, doPost does the same).
 */
function setupSheet() {
  getSheet_();
}

/**
 * Receives a POST from the website and saves one enquiry row.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    var data = parseBody_(e);
    if (!data) {
      return jsonResponse_({ status: 'rejected', error: 'invalid-body' });
    }

    var expectedSecret = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
    if (!expectedSecret || data.secret !== expectedSecret) {
      return jsonResponse_({ status: 'rejected', error: 'unauthorised' });
    }

    var check = checkEnquiry_(data);
    if (check) {
      return jsonResponse_({ status: 'rejected', error: check });
    }

    // Only one write at a time, so two visitors submitting together cannot collide.
    lock.waitLock(20000);
    locked = true;

    var sheet = getSheet_();
    var id = String(data.id);

    // Same enquiry sent twice (for example after a network retry): do not save it again.
    if (idAlreadySaved_(sheet, id)) {
      return jsonResponse_({ status: 'saved', id: id, duplicate: true });
    }

    sheet.appendRow([
      new Date(),
      clean_(id),
      clean_(data.name),
      clean_(data.email),
      clean_(data.interestEnglish),
      clean_(data.interestLocalised),
      clean_(data.message),
      clean_(data.locale),
      data.consent === true ? 'Yes' : 'No',
      clean_(data.source),
      clean_(data.submittedAt)
    ]);
    SpreadsheetApp.flush();

    return jsonResponse_({ status: 'saved', id: id });
  } catch (error) {
    return jsonResponse_({ status: 'error', error: String(error) });
  } finally {
    if (locked) {
      lock.releaseLock();
    }
  }
}

/**
 * Lets you check the web app is running: open the /exec URL in a browser.
 * It does NOT confirm that enquiries are being saved; use a test submission for that.
 */
function doGet() {
  return jsonResponse_({ service: 'WONDER LAND enquiries', status: 'ready' });
}

/**
 * Returns the Enquiries sheet, creating the tab and its headings if they are missing.
 */
function getSheet_() {
  var sheetId = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!sheetId) {
    throw new Error('SHEET_ID script property is not set.');
  }
  var spreadsheet = SpreadsheetApp.openById(sheetId);
  var sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Reads the request body. Returns null when it is not valid JSON.
 */
function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return null;
  }
  try {
    var data = JSON.parse(e.postData.contents);
    return typeof data === 'object' && data !== null ? data : null;
  } catch (error) {
    return null;
  }
}

/**
 * Server-side checks on the field lengths and values. Returns an error code, or null when all is well.
 * The website checks the same rules first; this protects the sheet from other callers.
 */
function checkEnquiry_(data) {
  var name = trimmed_(data.name);
  var email = trimmed_(data.email);
  var message = trimmed_(data.message);

  if (!isText_(data.id, 1, LIMITS.id.max)) return 'id';
  if (name.length < LIMITS.name.min || name.length > LIMITS.name.max) return 'name';
  if (email.length === 0 || email.length > LIMITS.email.max || !EMAIL_PATTERN.test(email)) return 'email';
  if (message.length < LIMITS.message.min || message.length > LIMITS.message.max) return 'message';
  if (ALLOWED_INTERESTS.indexOf(String(data.interest || '')) === -1) return 'interest';
  if (!isText_(data.interestEnglish, 0, LIMITS.interest.max)) return 'interest-label';
  if (!isText_(data.interestLocalised, 0, LIMITS.interest.max)) return 'interest-label';
  if (ALLOWED_LOCALES.indexOf(String(data.locale || '')) === -1) return 'locale';
  if (data.consent !== true) return 'consent';
  if (!isText_(data.source, 0, LIMITS.source.max)) return 'source';
  if (!isText_(data.submittedAt, 0, LIMITS.submittedAt.max)) return 'submittedAt';
  return null;
}

/**
 * True when the enquiry ID is already in the sheet's second column.
 */
function idAlreadySaved_(sheet, id) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return false;
  }
  var ids = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === id) {
      return true;
    }
  }
  return false;
}

function trimmed_(value) {
  return value == null ? '' : String(value).trim();
}

function isText_(value, min, max) {
  var text = value == null ? '' : String(value);
  return text.length >= min && text.length <= max;
}

/**
 * Stops text starting with = + - @ being treated as a formula by Google Sheets.
 * Protects against spreadsheet formula injection from form submissions.
 */
function clean_(value) {
  var text = value == null ? '' : String(value);
  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }
  return text;
}

function jsonResponse_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(
    ContentService.MimeType.JSON
  );
}
