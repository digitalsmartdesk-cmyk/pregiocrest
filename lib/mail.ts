import 'server-only';

/**
 * Transactional email. Uses the Resend HTTP API when RESEND_API_KEY is set; otherwise the
 * message is written to the server log (development). Swap the transport here once the
 * client confirms the form destination (email, CRM or both).
 */
export interface Mail {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

export async function sendMail(mail: Mail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM || 'Pregio Crest <no-reply@localhost>';
  if (!key) {
    console.info(`[mail:dev] to=${mail.to} subject="${mail.subject}"\n${mail.text}\n`);
    return;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, text: mail.text, reply_to: mail.replyTo }),
  });
  if (!res.ok) throw new Error(`Email send failed: ${res.status} ${await res.text()}`);
}

/** Sends without failing the request: the submission is already stored. */
export async function sendMailSafely(mail: Mail): Promise<void> {
  try {
    await sendMail(mail);
  } catch (err) {
    console.error('[mail] failed', err);
  }
}

export async function notifyTeam(subject: string, lines: Record<string, unknown>, replyTo?: string) {
  const to = process.env.TEAM_EMAIL;
  const text = Object.entries(lines)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}: ${String(v)}`)
    .join('\n');
  if (!to) {
    console.info(`[mail:team] TEAM_EMAIL not set. ${subject}\n${text}\n`);
    return;
  }
  await sendMailSafely({ to, subject, text, replyTo });
}

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
}
