# Enquiry Email Delivery Setup (R-05, `/contact`)

Contact enquiries from `/contact` are delivered by email to the Juneeth
Consulting inbox. There is no CRM or form provider for now. Delivery is
server-side only (`apps/web/src/lib/send-enquiry-email.ts`, called from
`apps/web/src/app/api/contact/route.ts`) via SMTP with nodemailer. The
inbox address and SMTP credentials come from environment configuration —
never hard-coded, never exposed to the client, and never committed.

## How it works

1. The visitor submits the enquiry form on `/contact`.
2. `POST /api/contact` validates the enquiry server-side with the shared
   `validateEnquiry()` from `@juneeth/core`. Invalid submissions return
   `400` with field errors; honeypot (spam) submissions are silently dropped.
3. A valid enquiry is emailed to `ENQUIRY_INBOX_EMAIL`:
   - **Subject:** `[Juneeth enquiry] <type>` — plus `— <course title>` when a
     course of interest is selected.
   - **Reply-To:** the enquirer's email address, so replying in your mail
     client answers them directly.
   - **Body:** name, email, organisation (if given), enquiry type, course of
     interest (if given), and the message.
4. If delivery is not configured the API returns `503`; if the SMTP send
   fails it returns `502`. Either way the visitor sees an error and keeps
   their entered text. No personal data is logged.

## Configuration

Copy the example file and fill in real values:

```powershell
Copy-Item apps\web\.env.example apps\web\.env.local
```

Then edit `apps/web/.env.local`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `ENQUIRY_INBOX_EMAIL` | Yes | Inbox that receives contact enquiries |
| `SMTP_HOST` | Yes | SMTP server hostname (from your mail provider) |
| `SMTP_PORT` | No | SMTP port; defaults to `587` (STARTTLS). Use `465` for implicit TLS — the transport switches to secure mode automatically on 465 |
| `SMTP_USER` | Yes | SMTP username (usually the sending mailbox address) |
| `SMTP_PASS` | Yes | SMTP password / app password for that mailbox |
| `SMTP_FROM` | No | Sender address shown on enquiry emails; defaults to `SMTP_USER` |

Notes:

- `.env.local` is git-ignored (`.env*.local` in `.gitignore`). Never commit
  real credentials; `apps/web/.env.example` holds placeholders only.
- Many providers require an **app password** instead of the mailbox password
  when two-factor authentication is on — generate one in the provider's
  account settings and use it as `SMTP_PASS`.
- `SMTP_FROM` should be an address your provider allows you to send from
  (usually the same mailbox as `SMTP_USER`, or an alias of it), otherwise
  messages may be rejected or flagged as spam.
- Restart the dev server after changing `.env.local`; Next.js reads env vars
  at startup.

## Local test

```powershell
pnpm install
pnpm dev:web
```

Open <http://localhost:3000/contact>, submit a test enquiry, and check the
`ENQUIRY_INBOX_EMAIL` inbox (including spam/junk on first delivery). Reply
to the email to confirm the Reply-To reaches the address you entered.

## Production

Set the same variables in the hosting platform's environment settings for the
web app (never in the repo), then redeploy. After deploying, submit one test
enquiry on the live `/contact` page and confirm it arrives before announcing
the page.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| Form shows a delivery error, API returns `503` | One of `ENQUIRY_INBOX_EMAIL`, `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` is missing in the environment |
| Form shows a delivery error, API returns `502` | SMTP send failed — wrong host/port, bad credentials, or provider requires an app password |
| Email arrives in spam | Sender domain lacks SPF/DKIM alignment for `SMTP_FROM`; send from the mailbox's own domain |
| Works locally, fails in production | Env vars set in `.env.local` but not in the hosting platform's settings |
