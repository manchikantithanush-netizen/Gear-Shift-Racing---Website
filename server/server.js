require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const nodemailer = require('nodemailer');
const rateLimit = require('./rateLimiter');
const { validateContact, handleValidationErrors } = require('./validators');

const PORT = process.env.PORT || 5001;
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit);

app.post('/send-email', validateContact, handleValidationErrors, async (req, res) => {
  const { name, email, message } = req.body;

  const sender = process.env.SENDER_EMAIL;
  const pass = process.env.SENDER_PASS;
  if (!sender || !pass) {
    return res.status(500).json({ success: false, error: 'Mail server not configured' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: sender,
      pass: pass
    }
  });

  const html = `
    <div style="font-family: Arial, sans-serif; line-height:1.4; color:#111;">
      <h2>New contact form submission</h2>
      <hr />
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <div style="padding:12px; border:1px solid #eee; background:#fafafa; white-space:pre-wrap;">${escapeHtml(message)}</div>
      <hr />
      <p style="font-size:12px;color:#666;">This email was sent from the Gear Shift contact form.</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: sender,
      to: 'manchikanti.thanush@gmail.com',
      subject: `Contact form: ${name} <${email}>`,
      html
    });
    res.json({ success: true, message: 'Email sent' });
  } catch (err) {
    console.error('Mail error', err);
    res.status(500).json({ success: false, error: 'Failed to send email' });
  }
});

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, error: 'Server error' });
});

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
