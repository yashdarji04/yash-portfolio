# Gmail API OAuth 2.0 Setup Guide

This guide explains how to enable real email sending from your portfolio's contact form using the **Gmail API with OAuth 2.0** (no SMTP password, no App Password — the secure, production-ready method).

---

## 📋 Prerequisites

- A Google Account (your Gmail address, e.g. `yash@gmail.com`)
- Node.js installed
- Your portfolio backend running

---

## Step 1 — Create a Google Cloud Project

1. Go to [https://console.cloud.google.com](https://console.cloud.google.com)
2. Click **Select a project** (top bar) → **New Project**
3. Enter **Project Name**: `Yash Portfolio`
4. Click **Create**
5. Wait a few seconds, then select your new project from the top bar.

---

## Step 2 — Enable the Gmail API

1. In your project, go to **APIs & Services → Library** (left sidebar)
2. Search for **Gmail API**
3. Click **Gmail API** in the results
4. Click **Enable**

---

## Step 3 — Configure OAuth Consent Screen

1. Go to **APIs & Services → OAuth consent screen**
2. Select **User Type: External** → Click **Create**
3. Fill in:
   - **App Name**: `Yash Portfolio`
   - **User support email**: your Gmail address
   - **Developer contact information**: your Gmail address
4. Click **Save and Continue**
5. On the **Scopes** screen → click **Add or Remove Scopes**
   - Search for `https://www.googleapis.com/auth/gmail.send`
   - Check it → Click **Update** → **Save and Continue**
6. On **Test Users** → Click **Add Users** → Enter **your own Gmail address** → **Save and Continue**
7. Click **Back to Dashboard**

> ⚠️ **Important:** While the app is in "Testing" mode, only the Test Users you add can authorize it. This is fine for your personal portfolio since only you need to authorize.

---

## Step 4 — Create OAuth 2.0 Credentials

1. Go to **APIs & Services → Credentials**
2. Click **Create Credentials → OAuth client ID**
3. Set **Application type**: `Web application`
4. **Name**: `Portfolio Contact Form`
5. Under **Authorized redirect URIs**, click **Add URI** and enter:
   ```
   https://developers.google.com/oauthplayground
   ```
6. Click **Create**
7. A dialog will show your credentials:
   - **Client ID** → Copy this
   - **Client Secret** → Copy this
8. Click **OK**

---

## Step 5 — Add Credentials to `.env`

Open `backend/.env` and fill in:

```env
GMAIL_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
GMAIL_CLIENT_SECRET=your_client_secret_here
GMAIL_REDIRECT_URI=https://developers.google.com/oauthplayground
GMAIL_USER=your_gmail_address@gmail.com
```

---

## Step 6 — Obtain the Refresh Token

### Option A — Using the helper script (Recommended)

1. Make sure `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, and `GMAIL_REDIRECT_URI` are in `backend/.env`
2. Run:
   ```bash
   cd backend
   node scripts/getGmailToken.js
   ```
3. The script will print an authorization URL — open it in your browser
4. Sign in with **the same Gmail account** you want to send from
5. Click **Allow** to grant send permission
6. Google will redirect you to a URL that looks like:
   ```
   https://developers.google.com/oauthplayground/?code=4/0AXxxxx...
   ```
7. Copy the `code` value from the URL and paste it into the terminal prompt
8. The script will print:
   ```
   GMAIL_REFRESH_TOKEN=1//0eXxxxxxxxxxxxxxxxxxxxx...
   ```
9. Copy that value into your `.env`:
   ```env
   GMAIL_REFRESH_TOKEN=1//0eXxxxxxxxxxxxxxxxxxxxx...
   ```

### Option B — Using OAuth 2.0 Playground Manually

1. Go to [https://developers.google.com/oauthplayground](https://developers.google.com/oauthplayground)
2. Click the **⚙️ gear icon** (top right) → check **Use your own OAuth credentials**
3. Enter your **Client ID** and **Client Secret** → Close
4. In **Step 1**: Find and select `Gmail API v1` → `https://www.googleapis.com/auth/gmail.send` → Click **Authorize APIs**
5. Sign in with your Gmail account → Allow access
6. In **Step 2**: Click **Exchange authorization code for tokens**
7. Copy the **Refresh token** value shown
8. Add it to `.env` as `GMAIL_REFRESH_TOKEN=...`

---

## Step 7 — Final `.env` Check

Your `backend/.env` should now look like:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio_cms
JWT_SECRET=yashdarji_portfolio_super_secret_key_2024
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
NODE_ENV=development

ADMIN_SEED_EMAIL=admin@yash.dev
ADMIN_SEED_PASSWORD=Admin@123

GMAIL_CLIENT_ID=123456789-abcdefghijk.apps.googleusercontent.com
GMAIL_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxxx
GMAIL_REDIRECT_URI=https://developers.google.com/oauthplayground
GMAIL_REFRESH_TOKEN=1//0eXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
GMAIL_USER=yashdarji@gmail.com
```

---

## Step 8 — Start the Backend & Test

1. Start the backend:
   ```bash
   cd backend
   node server.js
   ```
2. Open your portfolio: [http://localhost:3000/#contact](http://localhost:3000/#contact)
3. Fill in the contact form with a **real email address** (e.g., a second Gmail you own)
4. Click **Send Message**
5. Check that inbox — you should receive:

**Subject:** `Thank You for Contacting Me — Yash Darji`

---

## 🔒 Security Notes

| What | Rule |
|:-----|:-----|
| `GMAIL_CLIENT_SECRET` | **Backend only** — never in React |
| `GMAIL_REFRESH_TOKEN` | **Backend only** — never in React |
| `.env` file | **Already in `.gitignore`** — never committed |
| Visitor email | Only used as the **recipient** — never logged publicly |
| Rate limiting | **5 submissions per IP per 15 minutes** — spam protected |

---

## 🛠️ Troubleshooting

| Error | Fix |
|:------|:----|
| `invalid_client` | Double-check `GMAIL_CLIENT_ID` and `GMAIL_CLIENT_SECRET` |
| `invalid_grant` | Refresh token expired or wrong — re-run `getGmailToken.js` |
| `Error: unauthorized` | The Gmail account is not added as a Test User in OAuth consent screen |
| Email not received | Check spam folder; verify `GMAIL_USER` matches the authorized account |
| `GMAIL_USER is not set` | Add `GMAIL_USER=your@gmail.com` to `.env` |

---

## ✅ Summary Flow

```
Visitor fills Contact Form
       │
       ▼
POST /api/contact  (rate-limited: 5/15min)
       │
       ▼
Validate inputs (name, email, subject, message)
       │
       ▼
Save to MongoDB
       │
       ▼
Gmail API (OAuth 2.0) sends Thank-You email
       │
       ▼
Visitor receives:
  Subject: "Thank You for Contacting Me — Yash Darji"
  Body: Professional HTML email with their message summary
```
