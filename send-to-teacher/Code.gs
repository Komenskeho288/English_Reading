/* =====================================================================
   SEND TO TEACHER: receives students' writing and scores from the
   reading website and saves them in this Google Sheet.
   Writing → one tab per class. Scores → the "Scores" tab, with a
   "Summary" tab that shows each student's totals.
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
  let account = "";
  try { account = Session.getActiveUser().getEmail(); } catch (err) {}
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  if (p.kind === "scores") return saveScores(ss, p, name, cls, title, level, account);

  if (!text) return page("Nothing was sent", "Your text was empty. Go back, write your text and try again.");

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

// Scores: one row per send. "Try" counts how often this student has sent this text and level.
function saveScores(ss, p, name, cls, title, level, account) {
  const part = s => { const m = /^(\d+)\/(\d+)$/.exec(String(s || "").trim()); return m ? [+m[1], +m[2]] : null; };
  const parts = [part(p.quiz), part(p.vocab), part(p.gaps)];
  if (!parts.some(Boolean)) return page("Nothing was sent", "Do at least one task first, then send your results.");
  const got = parts.reduce((a, x) => a + (x ? x[0] : 0), 0), max = parts.reduce((a, x) => a + (x ? x[1] : 0), 0);
  let sh = ss.getSheetByName("Scores");
  if (!sh) {
    sh = ss.insertSheet("Scores", 0);
    sh.appendRow(["Date", "Name", "Class", "School account", "Text", "Level", "Try", "Questions", "Words", "Gaps", "Total", "Total %", "Writing (words)"]);
    sh.setFrozenRows(1); sh.getRange("A1:M1").setFontWeight("bold");
    makeSummary(ss);
  }
  const key = (name + "|" + cls + "|" + title + "|" + level).toLowerCase();
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 5).getValues() : [];
  const tries = rows.filter(r => (r[0] + "|" + r[1] + "|" + r[3] + "|" + r[4]).toLowerCase() === key).length + 1;
  const show = x => x ? x[0] + "/" + x[1] : "";
  sh.appendRow([new Date(), name, cls, account, title, level, tries, show(parts[0]), show(parts[1]), show(parts[2]),
    got + "/" + max, max ? Math.round(got / max * 100) : "", Number(p.writingWords) || ""]);
  return page("Thank you, " + (name || "student") + "!", "Your results (" + got + " of " + max + ") were sent to your teacher. You can close this tab now.");
}

// The Summary tab updates itself: one line per student and class.
function makeSummary(ss) {
  if (ss.getSheetByName("Summary")) return;
  const sum = ss.insertSheet("Summary", 1);
  sum.getRange("A1").setFormula('=QUERY(Scores!B:L, "select C, B, count(E), avg(L), max(L) where B is not null group by C, B order by C, B label C \'Class\', B \'Name\', count(E) \'Results sent\', avg(L) \'Average %\', max(L) \'Best %\'", 1)');
  sum.getRange("A1:E1").setFontWeight("bold"); sum.setFrozenRows(1);
}

// Shown when someone opens the address directly: the teacher testing it, or a student whom
// Google asked to sign in first (after signing in, Google opens this page instead of sending).
function doGet() {
  return page("You're signed in", "Students: go back to the reading page and press Send again. Your work is still there. Teachers: this address works, so you can add it to teachers.js.");
}

function page(title, msg) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return HtmlService.createHtmlOutput(
    '<div style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:24px;text-align:center">' +
    '<h1 style="color:#2346c4">' + esc(title) + '</h1><p style="font-size:18px">' + esc(msg) + '</p></div>'
  ).setTitle(title).addMetaTag("viewport", "width=device-width, initial-scale=1");
}
