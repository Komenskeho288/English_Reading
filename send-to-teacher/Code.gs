/* =====================================================================
   SEND TO TEACHER: receives students' writing from the reading website
   and saves it in this Google Sheet (one tab per class).
   Paste this whole file into Extensions → Apps Script of your Sheet.
   ===================================================================== */

// YOUR teacher code: the same code as in teachers.js on the website.
// Texts sent with another code are ignored, so you only get your own students' work.
const TEACHER_CODE = "VAN";

// true = you also get an email for every text. false = only the Sheet.
const EMAIL_ME = false;

// true = one tab per class (7.A, 8.B ...). false = everything in one tab.
const ONE_TAB_PER_CLASS = true;

function doPost(e) {
  const p = (e && e.parameter) || {};
  const clean = (s, max) => {
    let t = String(s || "").trim().slice(0, max);
    if (/^[=+\-@]/.test(t)) t = "'" + t; // stops text being read as a formula
    return t;
  };
  const name = clean(p.name, 60), cls = clean(p.cls, 20).toUpperCase();
  const title = clean(p.title, 120), level = clean(p.level, 5), text = clean(p.text, 10000);
  if (String(p.code || "").trim().toUpperCase() !== TEACHER_CODE.toUpperCase())
    return page("Wrong teacher code", "Check the teacher code with your teacher and try again.");
  if (!text) return page("Nothing was sent", "Your text was empty. Go back, write your text and try again.");

  let account = "";
  try { account = Session.getActiveUser().getEmail(); } catch (err) {}

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tabName = ONE_TAB_PER_CLASS && cls ? cls.replace(/[\[\]\*\?\/\\:]/g, "-") : "Writing";
  let sh = ss.getSheetByName(tabName);
  if (!sh) {
    sh = ss.insertSheet(tabName);
    sh.appendRow(["Date", "Name", "Class", "School account", "Text", "Level", "Words", "Student's writing", "Mark / comment"]);
    sh.setFrozenRows(1);
    sh.getRange("A1:I1").setFontWeight("bold");
    sh.setColumnWidth(8, 500);
  }
  const words = (text.match(/[A-Za-zÀ-ž0-9'’-]+/g) || []).length;
  sh.appendRow([new Date(), name, cls, account, title, level, words, text, ""]);
  sh.getRange(sh.getLastRow(), 8).setWrap(true);

  if (EMAIL_ME) {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
      "Writing: " + name + " (" + cls + "), " + title + " " + level,
      name + " (" + cls + ")" + (account ? ", " + account : "") + "\n" + title + " " + level + ", " + words + " words\n\n" + text);
  }
  return page("Thank you, " + (name || "student") + "!", "Your text was sent to your teacher. You can close this tab now.");
}

// Opening the web app address in a browser shows this, so you can test it.
function doGet() {
  return page("It works!", "This is the address students' writing is sent to. Copy it from your browser and paste it into lessons.js.");
}

function page(title, msg) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return HtmlService.createHtmlOutput(
    '<div style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:24px;text-align:center">' +
    '<h1 style="color:#2346c4">' + esc(title) + '</h1><p style="font-size:18px">' + esc(msg) + '</p></div>'
  ).setTitle(title).addMetaTag("viewport", "width=device-width, initial-scale=1");
}
