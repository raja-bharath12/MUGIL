interface CallbackEmailPayload {
  ownerEmail?: string;
  userEmail?: string;
  name?: string;
  phone?: string;
  purposeLabel?: string;
  message?: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(request: Request): Promise<Response> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) {
    return Response.json({ sent: false, configured: false }, { status: 200 });
  }

  let body: CallbackEmailPayload;
  try {
    body = (await request.json()) as CallbackEmailPayload;
  } catch {
    return Response.json({ sent: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const ownerEmail = (body.ownerEmail ?? '').trim();
  const userEmail = (body.userEmail ?? '').trim();
  const name = (body.name ?? '').trim();
  const phone = (body.phone ?? '').trim();
  const purposeLabel = (body.purposeLabel ?? '').trim() || 'Callback Request';
  const message = (body.message ?? '').trim();

  if (!ownerEmail || !name || !phone || !message) {
    return Response.json({ sent: false, error: 'Missing required fields' }, { status: 400 });
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || 'MUGIL SOUNDS <onboarding@resend.dev>';
  const subject = `MUGIL SOUNDS Callback Request — ${name} (${phone})`;
  const textContent = [
    'New Callback Request from MUGIL SOUNDS Website',
    `Name: ${name}`,
    `Phone / WhatsApp: ${phone}`,
    `Customer Email: ${userEmail || 'N/A'}`,
    `Inquiry Type: ${purposeLabel}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #18181b;">
      <h2 style="margin: 0 0 12px;">New Callback Request — MUGIL SOUNDS</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td style="padding: 6px 10px; font-weight: bold;">Name</td><td style="padding: 6px 10px;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold;">Phone / WhatsApp</td><td style="padding: 6px 10px;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold;">Customer Email</td><td style="padding: 6px 10px;">${escapeHtml(userEmail || 'N/A')}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold;">Inquiry Type</td><td style="padding: 6px 10px;">${escapeHtml(purposeLabel)}</td></tr>
      </table>
      <p style="margin: 14px 0 6px; font-weight: bold;">Message:</p>
      <div style="padding: 10px 12px; background: #f4f4f5; border-radius: 4px; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [ownerEmail],
        reply_to: userEmail || undefined,
        subject,
        text: textContent,
        html: htmlContent,
      }),
    });
    if (!res.ok) {
      return Response.json({ sent: false, configured: true }, { status: 200 });
    }
    return Response.json({ sent: true, configured: true }, { status: 200 });
  } catch {
    return Response.json({ sent: false, configured: true }, { status: 200 });
  }
}
