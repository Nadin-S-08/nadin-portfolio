/**
 * NADIN S Portfolio — Secure Gmail Contact Backend (Google Apps Script)
 *
 * DEPLOYMENT:
 * 1. Go to https://script.google.com/ and create a new project.
 * 2. Paste this file into Code.gs.
 * 3. Set RECIPIENT_EMAIL below to your Gmail address.
 * 4. Click Deploy > New deployment > Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL into js/config.js -> gasWebAppUrl.
 */

const RECIPIENT_EMAIL = "REPLACE_WITH_YOUR_GMAIL@gmail.com";

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ status: "error", message: "Empty request body." });
    }

    const payload = JSON.parse(e.postData.contents);
    const name = String(payload.name || "").trim();
    const email = String(payload.email || "").trim();
    const subject = String(payload.subject || "").trim();
    const message = String(payload.message || "").trim();

    if (name.length < 2 || !email.includes("@") || subject.length < 3 || message.length < 10) {
      return jsonResponse({ status: "error", message: "Invalid form fields." });
    }

    if (RECIPIENT_EMAIL === "REPLACE_WITH_YOUR_GMAIL@gmail.com") {
      return jsonResponse({ status: "error", message: "Recipient Gmail is not configured in Code.gs." });
    }

    const emailSubject = `[Portfolio Contact] ${subject}`;
    const emailBody = [
      "New message received from NADIN S Portfolio:",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message
    ].join("\n");

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: emailSubject,
      body: emailBody
    });

    return jsonResponse({ status: "success", message: "Email delivered to Gmail." });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.message || "Server error." });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
