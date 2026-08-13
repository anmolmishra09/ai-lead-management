const { google } = require('googleapis');
require('dotenv').config();

// Google OAuth2 client setup
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  // You can set the redirect URI to whatever you used, but for server-to-server, we use refresh token
  'http://localhost:3000/oauth2callback' // This is not used if we have refresh token
);

// Set credentials
oauth2Client.setCredentials({
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN
});

// Initialize Google Sheets API
const sheets = google.sheets({ version: 'v4', auth: oauth2Client });

// Initialize Gmail API
const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

module.exports = { sheets, gmail, oauth2Client };