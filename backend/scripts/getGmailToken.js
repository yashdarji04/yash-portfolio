'use strict';

const { google } = require('googleapis');

/**
 * One-time helper script to obtain a Gmail OAuth 2.0 refresh token.
 *
 * Usage:
 *   1. Fill in your GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, and GMAIL_REDIRECT_URI below
 *      (or set them in .env and run with: node getGmailToken.js)
 *   2. node scripts/getGmailToken.js
 *   3. Visit the URL printed in the terminal.
 *   4. Authorise with your Gmail account.
 *   5. Google redirects you to the redirect URI with a `code` parameter in the URL.
 *   6. Paste that code when prompted.
 *   7. Copy the printed refresh_token into your .env as GMAIL_REFRESH_TOKEN.
 */

require('dotenv').config({ path: '../.env' });

const readline = require('readline');

const CLIENT_ID     = process.env.GMAIL_CLIENT_ID;
const CLIENT_SECRET = process.env.GMAIL_CLIENT_SECRET;
const REDIRECT_URI  = process.env.GMAIL_REDIRECT_URI || 'https://developers.google.com/oauthplayground';

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error('\n❌  Please set GMAIL_CLIENT_ID and GMAIL_CLIENT_SECRET in backend/.env first.\n');
  process.exit(1);
}

const oAuth2Client = new google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);

const SCOPES = ['https://www.googleapis.com/auth/gmail.send'];

const authUrl = oAuth2Client.generateAuthUrl({
  access_type: 'offline',
  prompt: 'consent',
  scope: SCOPES,
});

console.log('\n─────────────────────────────────────────────────────────');
console.log('📌  STEP 1: Open this URL in your browser and authorise:');
console.log('─────────────────────────────────────────────────────────');
console.log('\n' + authUrl + '\n');
console.log('─────────────────────────────────────────────────────────\n');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('📌  STEP 2: Paste the authorization code from the redirect URL: ', async (code) => {
  rl.close();
  try {
    const { tokens } = await oAuth2Client.getToken(code.trim());
    console.log('\n✅  SUCCESS! Add these values to your backend/.env file:\n');
    console.log(`GMAIL_REFRESH_TOKEN=${tokens.refresh_token}`);
    if (tokens.access_token) {
      console.log(`# (access token is auto-refreshed — you only need the refresh_token)`);
    }
    console.log('\n─────────────────────────────────────────────────────────\n');
  } catch (err) {
    console.error('\n❌  Failed to exchange code for tokens:', err.message);
    console.error('    Make sure the code is correct and was not already used.\n');
  }
});
