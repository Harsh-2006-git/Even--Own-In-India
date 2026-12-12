import type { InterestPayload } from "./submitInterest";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMessageHtml(message: string): string {
  return escapeHtml(message).replace(/\r?\n/g, "<br />");
}

function wrapEmailShell({
  preheader,
  eyebrow,
  title,
  bodyHtml,
  footerNote,
}: {
  preheader: string;
  eyebrow: string;
  title: string;
  bodyHtml: string;
  footerNote: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${escapeHtml(title)}</title>
  <style>
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; }
      .email-pad { padding: 24px 18px !important; }
      .hero-pad { padding: 26px 18px !important; }
      .stack-col { display: block !important; width: 100% !important; padding-bottom: 10px !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#F8F7F2; font-family:Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#172720; -webkit-font-smoothing:antialiased;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0; color:transparent;">
    ${escapeHtml(preheader)}
  </div>

  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#F8F7F2; padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" class="email-container" style="max-width:600px; width:100%; background-color:#FFFFFF; border:1px solid #E6E4DA; border-radius:18px; overflow:hidden; box-shadow:0 8px 24px rgba(16,61,40,0.06);">
          
          <!-- Tricolour Top Accent Bar -->
          <tr>
            <td>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td width="33.33%" height="5" style="background-color:#F26B21; font-size:0; line-height:0;">&nbsp;</td>
                  <td width="33.33%" height="5" style="background-color:#FFFFFF; font-size:0; line-height:0;">&nbsp;</td>
                  <td width="33.34%" height="5" style="background-color:#21834E; font-size:0; line-height:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Deep Forest Green Masthead -->
          <tr>
            <td class="hero-pad" style="background-color:#103D28; padding:28px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td>
                    <span style="display:inline-block; font-size:11px; font-weight:700; letter-spacing:1.6px; text-transform:uppercase; color:#FFAE75; margin-bottom:8px;">
                      ${escapeHtml(eyebrow)}
                    </span>
                    <div style="font-size:24px; font-weight:900; letter-spacing:-0.4px; color:#FFFFFF; line-height:1.15;">
                      OWN IT INDIA
                    </div>
                    <div style="font-size:12px; color:#CFE0D4; margin-top:4px; font-weight:500;">
                      The India we want begins with us.
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content Body -->
          <tr>
            <td class="email-pad" style="padding:30px 32px; background-color:#FFFFFF;">
              <h1 style="margin:0 0 14px 0; font-size:21px; font-weight:800; color:#103D28; line-height:1.3;">
                ${escapeHtml(title)}
              </h1>
              ${bodyHtml}
            </td>
          </tr>

          <!-- Sage Green Footer Callout -->
          <tr>
            <td style="background-color:#E7F0E8; border-top:1px solid #CFE0D4; padding:18px 32px;" class="email-pad">
              <p style="margin:0; font-size:13px; font-weight:700; color:#103D28; line-height:1.5;">
                Viksit Bharat begins with <span style="color:#F26B21;">Viksit Nagrik</span>.
              </p>
              <p style="margin:4px 0 0 0; font-size:12px; color:#3F4D45; line-height:1.5;">
                ${escapeHtml(footerNote)}
              </p>
            </td>
          </tr>

          <!-- Legal Footer -->
          <tr>
            <td style="background-color:#0B2119; padding:16px 32px; text-align:center;">
              <p style="margin:0; font-size:11.5px; color:#A4B0AA; line-height:1.5;">
                &copy; Own It India &bull; Independent Citizen-Led Movement
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildUserConfirmationEmail(payload: InterestPayload) {
  const safeName = escapeHtml(payload.fullName);
  const safeCity = escapeHtml(payload.city);
  const safeInterest = escapeHtml(payload.interest);
  const safeMessage = formatMessageHtml(payload.message);

  const subject = `Thank you for stepping forward — Own It India (${payload.interest})`;

  const html = wrapEmailShell({
    preheader: `We have received your ${payload.interest} expression of interest for Own It India.`,
    eyebrow: "GET INVOLVED // CONFIRMATION",
    title: `Thank you for reaching out, ${payload.fullName}.`,
    bodyHtml: `
      <p style="margin:0 0 16px 0; font-size:15px; line-height:1.65; color:#3F4943;">
        We have received your expression of interest to <strong style="color:#103D28;">${safeInterest}</strong> with Own It India. Every meaningful change begins with someone willing to take the first step—thank you for lending your voice, time, and agency.
      </p>

      <!-- Summary Box -->
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#F8F7F2; border:1px solid #E6E4DA; border-radius:12px; margin:20px 0;">
        <tr>
          <td style="padding:18px 20px;">
            <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:1.2px; color:#F26B21; margin-bottom:10px;">
              Your Submission Summary
            </div>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="font-size:13.5px; color:#172720;">
              <tr>
                <td class="stack-col" width="34%" style="padding:5px 0; font-weight:700; color:#59615C; vertical-align:top;">Pathway</td>
                <td class="stack-col" style="padding:5px 0; font-weight:700; color:#103D28;">${safeInterest}</td>
              </tr>
              <tr>
                <td class="stack-col" width="34%" style="padding:5px 0; font-weight:700; color:#59615C; vertical-align:top;">City</td>
                <td class="stack-col" style="padding:5px 0;">${safeCity}</td>
              </tr>
              <tr>
                <td class="stack-col" width="34%" style="padding:5px 0; font-weight:700; color:#59615C; vertical-align:top;">Message</td>
                <td class="stack-col" style="padding:5px 0; line-height:1.55; color:#3F4943;">${safeMessage}</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <p style="margin:0; font-size:14px; line-height:1.6; color:#59615C;">
        Our team reviews every note thoughtfully and will connect with you shortly. In the meantime, start with one small action in your neighbourhood and bring others along.
      </p>
    `,
    footerNote:
      "An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change.",
  });

  const text = [
    `OWN IT INDIA — Expression of Interest Confirmation`,
    ``,
    `Thank you for reaching out, ${payload.fullName}.`,
    `We have received your expression of interest (${payload.interest}) from ${payload.city}.`,
    ``,
    `Your message:`,
    payload.message,
    ``,
    `Viksit Bharat begins with Viksit Nagrik.`,
  ].join("\n");

  return { subject, html, text };
}

export function buildAdminNotificationEmail(
  payload: InterestPayload,
  receivedAtIso: string
) {
  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safeCity = escapeHtml(payload.city);
  const safeInterest = escapeHtml(payload.interest);
  const safeMessage = formatMessageHtml(payload.message);

  const formattedTime = new Date(receivedAtIso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const subject = `[Own It India] New ${payload.interest} Interest — ${payload.fullName} (${payload.city})`;

  const html = wrapEmailShell({
    preheader: `New ${payload.interest} submission from ${payload.fullName} (${payload.city}).`,
    eyebrow: "NEW SUBMISSION // GET INVOLVED",
    title: `${payload.fullName} wants to ${payload.interest}`,
    bodyHtml: `
      <p style="margin:0 0 16px 0; font-size:14.5px; line-height:1.6; color:#3F4943;">
        A new Expression of Interest was submitted through the Own It India website. Reply directly to this email to respond to <strong>${safeName}</strong>.
      </p>

      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#F8F7F2; border:1px solid #E6E4DA; border-radius:12px; margin:18px 0;">
        <tr>
          <td style="padding:18px 20px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="font-size:13.5px; color:#172720;">
              <tr>
                <td class="stack-col" width="32%" style="padding:6px 0; font-weight:700; color:#59615C; vertical-align:top;">Pathway</td>
                <td class="stack-col" style="padding:6px 0;">
                  <span style="display:inline-block; background-color:#F26B21; color:#FFFFFF; font-size:11.5px; font-weight:700; padding:3px 10px; border-radius:999px;">
                    ${safeInterest}
                  </span>
                </td>
              </tr>
              <tr>
                <td class="stack-col" width="32%" style="padding:6px 0; font-weight:700; color:#59615C; vertical-align:top;">Full Name</td>
                <td class="stack-col" style="padding:6px 0; font-weight:700;">${safeName}</td>
              </tr>
              <tr>
                <td class="stack-col" width="32%" style="padding:6px 0; font-weight:700; color:#59615C; vertical-align:top;">Email</td>
                <td class="stack-col" style="padding:6px 0;">
                  <a href="mailto:${safeEmail}" style="color:#F26B21; font-weight:600; text-decoration:none;">${safeEmail}</a>
                </td>
              </tr>
              <tr>
                <td class="stack-col" width="32%" style="padding:6px 0; font-weight:700; color:#59615C; vertical-align:top;">City</td>
                <td class="stack-col" style="padding:6px 0;">${safeCity}</td>
              </tr>
              <tr>
                <td class="stack-col" width="32%" style="padding:6px 0; font-weight:700; color:#59615C; vertical-align:top;">Submitted</td>
                <td class="stack-col" style="padding:6px 0; color:#59615C;">${escapeHtml(formattedTime)} IST</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <div style="background-color:#FFFFFF; border-left:4px solid #103D28; border-top:1px solid #E6E4DA; border-right:1px solid #E6E4DA; border-bottom:1px solid #E6E4DA; border-radius:0 10px 10px 0; padding:16px 18px; margin-top:14px;">
        <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:1.1px; color:#21834E; margin-bottom:6px;">
          Message
        </div>
        <p style="margin:0; font-size:14px; line-height:1.65; color:#172720;">
          ${safeMessage}
        </p>
      </div>
    `,
    footerNote: "Automated notification from the Own It India Get Involved form.",
  });

  const text = [
    `NEW EXPRESSION OF INTEREST — OWN IT INDIA`,
    ``,
    `Pathway: ${payload.interest}`,
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `City: ${payload.city}`,
    `Submitted: ${formattedTime} IST`,
    ``,
    `Message:`,
    payload.message,
  ].join("\n");

  return { subject, html, text };
}
