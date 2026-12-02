/**
 * Netlify Event-Triggered Function: submission-created
 * Runs automatically on every verified Netlify Form submission.
 * Uses Resend (https://api.resend.com/emails) with process.env.RESEND_API_KEY to:
 *   1. Send a bilingual (English + Portuguese PT-PT) confirmation email to the visitor
 *      from "Binox <geral@binoxagency.com>".
 *   2. Send a formatted notification copy to "geral@binoxagency.com" with Reply-To
 *      set to the visitor's email address.
 */

const FROM_ADDRESS = process.env.AUTO_REPLY_FROM || 'Binox <geral@binoxagency.com>';
const AGENCY_EMAIL = 'geral@binoxagency.com';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isValidEmail = (email) =>
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const buildConfirmationEmail = ({ name, message }) => {
  const firstName = (name || '').trim().split(/\s+/)[0] || '';
  const greetingEn = firstName ? `Hi ${escapeHtml(firstName)},` : 'Hi,';
  const greetingPt = firstName ? `Olá ${escapeHtml(firstName)},` : 'Olá,';
  const safeMessage = message ? escapeHtml(message).replace(/\n/g, '<br>') : '';

  const subject = 'We received your message — Binox / Recebemos a sua mensagem';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#F7F7F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0A0A0B;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F7F7F9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E5E7EB;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px;background-color:#0A0A0B;color:#FFFFFF;">
              <div style="font-size:24px;font-weight:700;letter-spacing:-0.03em;line-height:1;">Binox<span style="color:#2F5CFF;">.</span></div>
              <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#A1A1AA;margin-top:8px;">Two perspectives. One vision.</div>
            </td>
          </tr>

          <tr>
            <td style="padding:32px 32px 24px 32px;">
              <div style="display:inline-block;font-size:10px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#2F5CFF;background-color:#DCE3FF;padding:4px 10px;border-radius:100px;margin-bottom:14px;">English</div>
              <p style="margin:0 0 12px 0;font-size:16px;font-weight:600;color:#0A0A0B;">${greetingEn}</p>
              <p style="margin:0 0 12px 0;font-size:15px;line-height:1.65;color:#3F3F46;">
                Thank you for getting in touch with <strong>Binox Agency</strong>. We have received your submission and will get back to you as soon as possible.
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#6B6C70;">
                If you have anything else to add in the meantime, simply reply directly to this email.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:0 32px;">
              <div style="height:1px;background-color:#E5E7EB;"></div>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 32px 28px 32px;">
              <div style="display:inline-block;font-size:10px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#2F5CFF;background-color:#DCE3FF;padding:4px 10px;border-radius:100px;margin-bottom:14px;">Português</div>
              <p style="margin:0 0 12px 0;font-size:16px;font-weight:600;color:#0A0A0B;">${greetingPt}</p>
              <p style="margin:0 0 12px 0;font-size:15px;line-height:1.65;color:#3F3F46;">
                Obrigado por entrar em contacto com a <strong>Binox Agency</strong>. Recebemos a sua mensagem e entraremos em contacto consigo o mais brevemente possível.
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#6B6C70;">
                Se quiser acrescentar alguma informação entretanto, basta responder diretamente a este email.
              </p>
            </td>
          </tr>

          ${safeMessage ? `
          <tr>
            <td style="padding:0 32px 28px 32px;">
              <div style="background-color:#F7F7F9;border:1px solid #E5E7EB;border-radius:12px;padding:16px 20px;">
                <div style="font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#6B6C70;margin-bottom:8px;">Your message / A sua mensagem</div>
                <div style="font-size:13.5px;line-height:1.6;color:#27272A;">${safeMessage}</div>
              </div>
            </td>
          </tr>` : ''}

          <tr>
            <td style="padding:20px 32px;background-color:#F7F7F9;border-top:1px solid #E5E7EB;font-size:12px;color:#6B6C70;line-height:1.6;">
              <strong style="color:#0A0A0B;">Binox Agency</strong> · Porto, Portugal<br>
              <a href="https://binoxagency.com" style="color:#2F5CFF;text-decoration:none;">binoxagency.com</a> ·
              <a href="mailto:geral@binoxagency.com" style="color:#2F5CFF;text-decoration:none;">geral@binoxagency.com</a> ·
              <a href="https://www.instagram.com/binox.agency/" style="color:#2F5CFF;text-decoration:none;">@binox.agency</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    'BINOX AGENCY — Two perspectives. One vision.',
    '===========================================',
    '',
    '[ENGLISH]',
    firstName ? `Hi ${firstName},` : 'Hi,',
    'Thank you for getting in touch with Binox Agency. We have received your submission and will get back to you as soon as possible.',
    'If you have anything else to add in the meantime, simply reply directly to this email.',
    '',
    '-------------------------------------------',
    '',
    '[PORTUGUÊS]',
    firstName ? `Olá ${firstName},` : 'Olá,',
    'Obrigado por entrar em contacto com a Binox Agency. Recebemos a sua mensagem e entraremos em contacto consigo o mais brevemente possível.',
    'Se quiser acrescentar alguma informação entretanto, basta responder diretamente a este email.',
    ...(message ? ['', '---', 'Your message / A sua mensagem:', message] : []),
    '',
    'Binox Agency · Porto, Portugal',
    'https://binoxagency.com | geral@binoxagency.com | @binox.agency'
  ].join('\n');

  return { subject, html, text };
};

const buildAgencyNotificationEmail = ({ name, email, message }) => {
  const safeName = escapeHtml(name || 'Website Visitor');
  const safeEmail = escapeHtml(email || '');
  const safeMessage = escapeHtml(message || '').replace(/\n/g, '<br>');

  const subject = `New Project Inquiry from ${name || email} — Binox Website`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:24px;background-color:#F7F7F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0A0A0B;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="padding:22px 28px;background:#0A0A0B;color:#FFFFFF;">
        <div style="font-size:18px;font-weight:700;">Binox<span style="color:#2F5CFF;">.</span> — New Contact Form Submission</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;font-size:14px;line-height:1.6;">
        <p style="margin:0 0 10px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin:0 0 18px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#2F5CFF;">${safeEmail}</a></p>
        <div style="background:#F7F7F9;border:1px solid #E5E7EB;border-radius:10px;padding:16px;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#6B6C70;margin-bottom:6px;">Message</div>
          <div style="color:#18181B;">${safeMessage}</div>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    'New Contact Form Submission — Binox Website',
    '-------------------------------------------',
    `Name: ${name || 'Website Visitor'}`,
    `Email: ${email}`,
    '',
    'Message:',
    message || ''
  ].join('\n');

  return { subject, html, text };
};

const sendResendEmail = async (apiKey, payload) => {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }

  return res.json().catch(() => ({}));
};

export const handler = async (event) => {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('submission-created: RESEND_API_KEY is not set in Netlify Environment Variables.');
      return { statusCode: 500, body: 'Missing RESEND_API_KEY environment variable.' };
    }

    const parsed = JSON.parse(event.body || '{}');
    const payload = parsed.payload || {};
    const data = payload.data || {};

    const name = (data.name || '').trim();
    const email = (data.email || '').trim();
    const message = (data.message || '').trim();

    if (!isValidEmail(email)) {
      console.log('submission-created: skipping (missing or invalid visitor email).');
      return { statusCode: 200, body: 'Skipped: no valid visitor email.' };
    }

    const confirmation = buildConfirmationEmail({ name, message });
    const notification = buildAgencyNotificationEmail({ name, email, message });

    // 1. Send automated bilingual confirmation email to the visitor
    await sendResendEmail(apiKey, {
      from: FROM_ADDRESS,
      to: [email],
      reply_to: AGENCY_EMAIL,
      subject: confirmation.subject,
      html: confirmation.html,
      text: confirmation.text
    });

    // 2. Send notification copy to geral@binoxagency.com (Reply-To set to visitor)
    await sendResendEmail(apiKey, {
      from: FROM_ADDRESS,
      to: [AGENCY_EMAIL],
      reply_to: email,
      subject: notification.subject,
      html: notification.html,
      text: notification.text
    });

    console.log(`Resend emails sent: confirmation -> ${email}, notification -> ${AGENCY_EMAIL}`);
    return { statusCode: 200, body: 'Confirmation and notification emails sent via Resend.' };
  } catch (err) {
    console.error('submission-created error:', err);
    return { statusCode: 500, body: `Email delivery error: ${err.message}` };
  }
};
