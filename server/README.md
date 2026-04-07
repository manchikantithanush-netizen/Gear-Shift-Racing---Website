# Gear Shift Backend

Small Express backend to accept contact form submissions and send an HTML email via Gmail SMTP.

Quick start

1. Change to the `server` folder and install dependencies:

```bash
cd server
npm install
```

2. Copy `.env.example` to `.env` and set `SENDER_EMAIL` and `SENDER_PASS` (Gmail app password):

```bash
cp .env.example .env
# edit .env
```

3. Start the server:

```bash
npm run dev   # or `npm start` for production
```

Endpoint

- `POST /send-email` — accepts JSON or urlencoded body with `name`, `email`, `message`.

Example curl:

```bash
curl -X POST http://localhost:5001/send-email \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","message":"Hello"}'
```

Security & notes

- Uses rate limiting (10 requests / 15 minutes) and basic input validation.
- Do not commit `.env` with real credentials.
