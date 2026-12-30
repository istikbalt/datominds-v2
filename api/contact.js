import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    name = '',
    email = '',
    company = '',
    service = '',
    selectedServices = [],
    message = '',
    lang = 'en',
  } = req.body || {};

  if (!name.trim() || !email.trim() || !message.trim()) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const servicesList = Array.isArray(selectedServices) && selectedServices.length > 0
    ? selectedServices
    : service
      ? [service]
      : ['General Inquiry'];

  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(email.trim());
  const safeCompany = escapeHtml(company.trim());
  const safeMessage = escapeHtml(message.trim()).replace(/\n/g, '<br/>');
  const safeServicesHtml = servicesList
    .map(
      (s) =>
        `<span style="display:inline-block;padding:4px 10px;margin:0 6px 6px 0;background:#F5F0E8;border:1px solid #DDD5C3;border-radius:4px;font-size:13px;color:#1C3328;">${escapeHtml(s)}</span>`
    )
    .join('');

  try {
    await resend.emails.send({
      from: 'Datominds <info@datominds.com>',
      to: 'info@datominds.com',
      replyTo: email.trim(),
      subject: `[Datominds ${lang.toUpperCase()}] New Project Inquiry — ${name.trim()}`,
      html: `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:620px;margin:0 auto;color:#1A1612;line-height:1.6;">
          <div style="border-bottom:2px solid #1C3328;padding-bottom:12px;margin-bottom:20px;">
            <h2 style="margin:0;color:#1C3328;">New Project Brief — Datominds</h2>
            <p style="margin:4px 0 0;font-size:13px;color:#6B6358;">Language: ${escapeHtml(lang.toUpperCase())}</p>
          </div>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          ${safeCompany ? `<p><strong>Business / Website:</strong> ${safeCompany}</p>` : ''}
          <div style="margin:16px 0;">
            <p style="margin:0 0 8px;"><strong>Selected Scope:</strong></p>
            <div>${safeServicesHtml}</div>
          </div>
          <div style="background:#FAF7F2;border-left:3px solid #C4633A;padding:14px 16px;margin-top:16px;">
            <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#6B6358;">Project Details</p>
            <p style="margin:0;">${safeMessage}</p>
          </div>
        </div>
      `,
    });
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email' });
  }
}
