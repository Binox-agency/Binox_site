/**
 * Netlify Event-Triggered Function: submission-created
 * Runs automatically on every verified Netlify Form submission.
 * Uses Resend (https://api.resend.com/emails) with process.env.RESEND_API_KEY to:
 *   1. Send a confirmation email to the visitor in the exact language they viewed
 *      the site in (English or Português PT-PT), featuring the Binox logo.
 *   2. Send a formatted notification copy to geral@binoxagency.com (Reply-To set
 *      to the visitor's email, showing which language they submitted in).
 */

const FROM_ADDRESS = process.env.AUTO_REPLY_FROM || 'Binox <geral@binoxagency.com>';
const AGENCY_EMAIL = 'geral@binoxagency.com';
const LOGO_URL = 'https://binoxagency.com/assets/email-logo-white.png';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isValidEmail = (email) =>
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const buildConfirmationEmail = ({ name, message, isPt }) => {
  const firstName = (name || '').trim().split(/\s+/)[0] || '';
  const safeMessage = message ? escapeHtml(message).replace(/\n/g, '<br>') : '';

  const copy = isPt
    ? {
        htmlLang: 'pt-PT',
        subject: 'Recebemos a sua mensagem — Binox Agency',
        tagline: 'Duas perspetivas. Uma visão.',
        greeting: firstName ? `Olá ${escapeHtml(firstName)},` : 'Olá,',
        greetingPlain: firstName ? `Olá ${firstName},` : 'Olá,',
        leadHtml:
          'Obrigado por entrar em contacto com a <strong>Binox Agency</strong>. Recebemos a sua mensagem e entraremos em contacto consigo o mais brevemente possível.',
        leadPlain:
          'Obrigado por entrar em contacto com a Binox Agency. Recebemos a sua mensagem e entraremos em contacto consigo o mais brevemente possível.',
        followUp:
          'Se quiser acrescentar alguma informação entretanto, basta responder diretamente a este email.',
        msgLabel: 'A sua mensagem',
        signOff: 'Com os melhores cumprimentos,',
        team: 'Equipa Binox'
      }
    : {
        htmlLang: 'en',
        subject: 'We received your message — Binox Agency',
        tagline: 'Two perspectives. One vision.',
        greeting: firstName ? `Hi ${escapeHtml(firstName)},` : 'Hi,',
        greetingPlain: firstName ? `Hi ${firstName},` : 'Hi,',
        leadHtml:
          'Thank you for getting in touch with <strong>Binox Agency</strong>. We have received your submission and will get back to you as soon as possible.',
        leadPlain:
          'Thank you for getting in touch with Binox Agency. We have received your submission and will get back to you as soon as possible.',
        followUp:
          'If you have anything else to add in the meantime, simply reply directly to this email.',
        msgLabel: 'Your message',
        signOff: 'Best regards,',
        team: 'Binox Team'
      };

  const html = `<!DOCTYPE html>
<html lang="${copy.htmlLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#F7F7F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0A0A0B;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F7F7F9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E5E7EB;border-radius:16px;overflow:hidden;">
          <!-- Header with Binox Logo -->
          <tr>
            <td style="padding:28px 32px;background-color:#0A0A0B;color:#FFFFFF;" align="left">
              <a href="https://binoxagency.com" style="text-decoration:none;display:inline-block;">
                <img src="${LOGO_URL}" alt="Binox" width="84" style="display:block;width:84px;height:auto;border:0;outline:none;" />
              </a>
              <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#A1A1AA;margin-top:14px;">${copy.tagline}</div>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:32px 32px 24px 32px;">
              <p style="margin:0 0 14px 0;font-size:16px;font-weight:600;color:#0A0A0B;">${copy.greeting}</p>
              <p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#3F3F46;">
                ${copy.leadHtml}
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#6B6C70;">
                ${copy.followUp}
              </p>
            </td>
          </tr>

          ${safeMessage ? `
          <!-- Submitted Message Summary -->
          <tr>
            <td style="padding:0 32px 24px 32px;">
              <div style="background-color:#F7F7F9;border:1px solid #E5E7EB;border-left:3px solid #2F5CFF;border-radius:10px;padding:16px 20px;">
                <div style="font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#6B6C70;margin-bottom:8px;">${copy.msgLabel}</div>
                <div style="font-size:13.5px;line-height:1.6;color:#27272A;">${safeMessage}</div>
              </div>
            </td>
          </tr>` : ''}

          <!-- Sign-off -->
          <tr>
            <td style="padding:0 32px 28px 32px;">
              <p style="margin:0 0 4px 0;font-size:14px;color:#6B6C70;">${copy.signOff}</p>
              <p style="margin:0;font-size:15px;font-weight:600;color:#0A0A0B;">${copy.team}</p>
            </td>
          </tr>

          <!-- Footer -->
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
    `BINOX AGENCY — ${copy.tagline}`,
    '===========================================',
    '',
    copy.greetingPlain,
    copy.leadPlain,
    copy.followUp,
    ...(message ? ['', '---', `${copy.msgLabel}:`, message] : []),
    '',
    copy.signOff,
    copy.team,
    '',
    'Binox Agency · Porto, Portugal',
    'https://binoxagency.com | geral@binoxagency.com | @binox.agency'
  ].join('\n');

  return { subject: copy.subject, html, text };
};

const buildAgencyNotificationEmail = ({ name, email, message, isPt }) => {
  const safeName = escapeHtml(name || 'Website Visitor');
  const safeEmail = escapeHtml(email || '');
  const safeMessage = escapeHtml(message || '').replace(/\n/g, '<br>');
  const langLabel = isPt ? 'Português (PT)' : 'English (EN)';

  const subject = `New Project Inquiry from ${name || email} — Binox Website`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:24px;background-color:#F7F7F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0A0A0B;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="padding:22px 28px;background:#0A0A0B;color:#FFFFFF;">
        <img src="${LOGO_URL}" alt="Binox" width="68" style="display:block;width:68px;height:auto;border:0;margin-bottom:10px;" />
        <div style="font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#A1A1AA;">New Contact Form Submission</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;font-size:14px;line-height:1.6;">
        <p style="margin:0 0 8px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin:0 0 8px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#2F5CFF;">${safeEmail}</a></p>
        <p style="margin:0 0 18px 0;"><strong>Site Language:</strong> ${langLabel}</p>
        <div style="background:#F7F7F9;border:1px solid #E5E7EB;border-left:3px solid #2F5CFF;border-radius:10px;padding:16px;">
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
    `Site Language: ${langLabel}`,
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
    const lang = (data.lang || 'en').toLowerCase().trim();
    const isPt = lang.startsWith('pt');

    if (!isValidEmail(email)) {
      console.log('submission-created: skipping (missing or invalid visitor email).');
      return { statusCode: 200, body: 'Skipped: no valid visitor email.' };
    }

    const confirmation = buildConfirmationEmail({ name, message, isPt });
    const notification = buildAgencyNotificationEmail({ name, email, message, isPt });

    // 1. Send automated confirmation email to the visitor in their selected language
    await sendResendEmail(apiKey, {
      from: FROM_ADDRESS,
      to: [email],
      reply_to: AGENCY_EMAIL,
      subject: confirmation.subject,
      html: confirmation.html,
      text: confirmation.text
    });

    // Brief pause to stay comfortably under Resend's 2 req/sec rate limit
    await sleep(650);

    // 2. Send notification copy to geral@binoxagency.com (Reply-To set to visitor)
    try {
      await sendResendEmail(apiKey, {
        from: FROM_ADDRESS,
        to: [AGENCY_EMAIL],
        reply_to: email,
        subject: notification.subject,
        html: notification.html,
        text: notification.text
      });
    } catch (notifyErr) {
      console.error('Agency notification copy failed:', notifyErr);
    }

    console.log(`Resend emails sent (${isPt ? 'PT' : 'EN'}): confirmation -> ${email}, notification -> ${AGENCY_EMAIL}`);
    return { statusCode: 200, body: 'Confirmation and notification emails sent via Resend.' };
  } catch (err) {
    console.error('submission-created error:', err);
    return { statusCode: 500, body: `Email delivery error: ${err.message}` };
  }
};
