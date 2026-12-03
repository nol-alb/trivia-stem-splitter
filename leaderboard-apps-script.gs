/**
 * Shared leaderboard for Name That Stem!, stored in a Google Sheet.
 * No server or database to run: Google hosts this script for free.
 *
 * Setup (about 5 minutes):
 *  1. Create a new Google Sheet (sheets.new). Name it e.g. "Trivia Leaderboard".
 *  2. Extensions → Apps Script. Delete what's there, paste this whole file, Save.
 *  3. Deploy → New deployment → gear icon → "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy, authorize with your Google account, and copy the
 *     "Web app URL" (ends in /exec).
 *  4. In index.html, paste that URL into:  const LEADERBOARD_URL = "...";
 *     then commit and push.
 *
 * Scores appear as rows in the Sheet, so you can see, edit or delete them there.
 * Note: anyone with the URL could post a fake score. Scores are capped at the
 * game's maximum, but this is a party leaderboard, not a secure one.
 */

const MAX_SCORE = 80;   // 20 songs × 4 points
const MAX_ROWS = 100;   // how many entries to send back to the page

function sheet_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(["id", "user", "score", "correct", "total", "date"]);
  }
  return sh;
}

function list_() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  return rows
    .filter((r) => r[1] !== "")
    .map((r) => ({
      id: String(r[0]),
      user: String(r[1]),
      score: Number(r[2]) || 0,
      correct: Number(r[3]) || 0,
      total: Number(r[4]) || 0,
      date: r[5] instanceof Date ? r[5].toISOString() : String(r[5]),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_ROWS);
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// GET: return the leaderboard.
function doGet() {
  return json_(list_());
}

// POST: add a score, then return the leaderboard.
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const clamp = (n, max) => Math.max(0, Math.min(max, Math.round(Number(n) || 0)));
    sheet_().appendRow([
      String(d.id || "").slice(0, 40),
      String(d.user || "Anonymous").slice(0, 30),
      clamp(d.score, MAX_SCORE),
      clamp(d.correct, 20),
      clamp(d.total, 20),
      new Date(),
    ]);
  } finally {
    lock.releaseLock();
  }
  return json_(list_());
}
