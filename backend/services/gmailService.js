'use strict';

const { google } = require('googleapis');
const { escapeHtml, stripCrLf } = require('../utils/security');

/**
 * Creates an authenticated OAuth2 Gmail client using environment variables.
 * Required env vars:
 *   GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REDIRECT_URI, GMAIL_REFRESH_TOKEN
 */
function createGmailClient() {
  const { GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REDIRECT_URI, GMAIL_REFRESH_TOKEN } = process.env;

  if (!GMAIL_CLIENT_ID || !GMAIL_CLIENT_SECRET || !GMAIL_REFRESH_TOKEN) {
    throw new Error(
      'Gmail API credentials are missing. Please set GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REDIRECT_URI, and GMAIL_REFRESH_TOKEN in your .env file.'
    );
  }

  const oAuth2Client = new google.auth.OAuth2(
    GMAIL_CLIENT_ID,
    GMAIL_CLIENT_SECRET,
    GMAIL_REDIRECT_URI || 'https://developers.google.com/oauthplayground'
  );

  oAuth2Client.setCredentials({ refresh_token: GMAIL_REFRESH_TOKEN });

  return google.gmail({ version: 'v1', auth: oAuth2Client });
}

/**
 * Encodes a raw RFC 2822 email string to base64url format for the Gmail API.
 * @param {string} raw - The full raw email string (headers + body).
 * @returns {string} Base64url-encoded email string.
 */
function encodeEmail(raw) {
  return Buffer.from(raw)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Builds the raw email message with HTML and plain-text parts.
 * @param {{ to: string, from: string, subject: string, visitorName: string, visitorSubject: string, visitorMessage: string }} opts
 * @returns {string} Raw RFC 2822 message string.
 */
function buildThankYouEmailRaw({ to, from, subject, visitorName, visitorSubject, visitorMessage }) {
  const boundary = `----=_Part_${Date.now()}`;

  // Plain-text fallback
  const plainText = [
    `Hello ${visitorName},`,
    ``,
    `Thank you for contacting me through my portfolio website.`,
    ``,
    `I have successfully received your message. I really appreciate you taking the time to contact me.`,
    ``,
    `I will review your message and get back to you as soon as possible.`,
    ``,
    `Your Message Details:`,
    `  Subject : ${visitorSubject}`,
    `  Message : ${visitorMessage}`,
    ``,
    `Thank you again for reaching out!`,
    ``,
    `Best Regards,`,
    `Yash Darji`,
    `Java Full Stack Developer`,
  ].join('\r\n');

  // HTML email
  const htmlBody = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Thank You — Yash Darji</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:30px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.07);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#4f46e5 0%,#0284c7 100%);padding:36px 36px 28px;text-align:center;">
              <h1 style="margin:0 0 6px;font-size:26px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">
                Thank You for Reaching Out! 🙌
              </h1>
              <p style="margin:0;color:rgba(255,255,255,0.85);font-size:14px;font-weight:400;">
                Yash Darji — Portfolio Website
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px 36px;color:#334155;font-size:15.5px;line-height:1.75;">
              <p style="margin:0 0 16px;">Hello <strong style="color:#4f46e5;">${escapeHtml(visitorName)}</strong>,</p>

              <p style="margin:0 0 16px;">
                Thank you for contacting me through my portfolio website.
              </p>

              <p style="margin:0 0 16px;">
                I have successfully received your message. I really appreciate you taking the time to contact me.
              </p>

              <p style="margin:0 0 24px;">
                I will review your message and get back to you as soon as possible.
              </p>

              <!-- Message Summary Box -->
              <div style="background:#f8fafd;border-left:4px solid #4f46e5;border-radius:6px;padding:18px 20px;margin-bottom:24px;">
                <p style="margin:0 0 10px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#4f46e5;">Your Message Summary</p>
                <table cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td style="padding:4px 0;font-size:13px;color:#64748b;width:75px;font-weight:600;vertical-align:top;">Subject:</td>
                    <td style="padding:4px 0;font-size:13px;color:#1e293b;font-weight:700;">${escapeHtml(visitorSubject)}</td>
                  </tr>
                  <tr>
                    <td style="padding:4px 0;font-size:13px;color:#64748b;width:75px;font-weight:600;vertical-align:top;">Message:</td>
                    <td style="padding:4px 0;font-size:13px;color:#1e293b;white-space:pre-wrap;">${escapeHtml(visitorMessage)}</td>
                  </tr>
                </table>
              </div>

              <p style="margin:0 0 6px;">Thank you again for reaching out!</p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 36px;">
              <hr style="border:none;border-top:1px solid #e2e8f0;margin:0;" />
            </td>
          </tr>

          <!-- Signature -->
          <tr>
            <td style="padding:24px 36px 32px;">
              <p style="margin:0 0 2px;font-size:15px;font-weight:800;color:#4f46e5;">Yash Darji</p>
              <p style="margin:0 0 8px;font-size:13px;color:#64748b;font-weight:500;">Java Full Stack Developer</p>
              <p style="margin:0;font-size:12px;color:#94a3b8;">This is an automated confirmation email. Please do not reply directly to this message.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

  // Build multipart/alternative MIME message
  const messageParts = [
    `From: "Yash Darji" <${stripCrLf(from)}>`,
    `To: ${stripCrLf(to)}`,
    `Subject: ${stripCrLf(subject)}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset=UTF-8`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    plainText,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset=UTF-8`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    htmlBody,
    ``,
    `--${boundary}--`,
  ];

  return messageParts.join('\r\n');
}

/**
 * Sends a professional Thank-You email to a portfolio visitor using the Gmail API (OAuth 2.0).
 *
 * @param {{ name: string, email: string, subject?: string, message?: string }} opts
 * @returns {Promise<{ success: boolean, messageId?: string, error?: string }>}
 */
async function sendThankYouEmail({ name, email, subject = '', message = '' }) {
  const gmailUser = process.env.GMAIL_USER;
  if (!gmailUser) {
    throw new Error('GMAIL_USER is not set in .env');
  }

  const gmail = createGmailClient();

  const rawMessage = buildThankYouEmailRaw({
    to: email,
    from: gmailUser,
    subject: 'Thank You for Contacting Me — Yash Darji',
    visitorName: name,
    visitorSubject: subject,
    visitorMessage: message,
  });

  const response = await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: encodeEmail(rawMessage),
    },
  });

  return {
    success: true,
    messageId: response.data.id,
  };
}

module.exports = { sendThankYouEmail };
