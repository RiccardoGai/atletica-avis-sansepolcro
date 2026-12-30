/**
 * Tells the club office by email which medical certificates are about to expire or have expired.
 * Each certificate is reported at most once per type: what was sent is stored with its expiry date,
 * so a renewed certificate (new date) starts again by itself.
 */
import nodemailer from 'nodemailer'
import { noticeEmail, type OfficeEmail } from './certificateEmail.ts'
import { requireEnv, supabaseRequest, TABLE, type CertificateRow } from './tessonline.ts'

const NOTICE_DAYS = 30

export type Notice = { tessera: string; scadenza: string; tipo: 'in_scadenza' | 'scaduto' }
export type PendingNotice = Notice & { row: CertificateRow; days: number }

/** Today in Italy, as yyyy-mm-dd. */
export function todayInItaly(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(now)
}

const noticeKey = (n: Notice) => `${n.tessera}|${n.scadenza}|${n.tipo}`

/** Notices still to send, by expiry date. A certificate is still valid on its expiry day. */
export function pendingNotices(rows: CertificateRow[], sent: Notice[], today: string): PendingNotice[] {
  const done = new Set(sent.map(noticeKey))
  return rows
    .flatMap((row): PendingNotice[] => {
      if (!row.scadenza) return []
      const days = Math.round((Date.parse(row.scadenza) - Date.parse(today)) / 86_400_000)
      if (days > NOTICE_DAYS) return []
      return [{ row, days, tessera: row.tessera, scadenza: row.scadenza, tipo: days < 0 ? 'scaduto' : 'in_scadenza' }]
    })
    .filter((notice) => !done.has(noticeKey(notice)))
    .sort((a, b) => a.scadenza.localeCompare(b.scadenza))
}

export async function sendToOffice(message: OfficeEmail): Promise<void> {
  const user = requireEnv('SMTP_USER')
  const transport = nodemailer.createTransport({
    host: requireEnv('SMTP_HOST'),
    port: 465,
    secure: true,
    auth: { user, pass: requireEnv('SMTP_PASSWORD') },
    connectionTimeout: 15_000,
    socketTimeout: 20_000,
  })
  await transport.sendMail({
    from: { name: 'Atletica Avis Sansepolcro', address: user },
    to: requireEnv('CERTIFICATES_EMAIL_TO'),
    ...message,
  })
}

/** Only for members just read from tessonline: those no longer listed there are not reported. */
export async function findPendingNotices(rows: CertificateRow[]): Promise<PendingNotice[]> {
  const response = await supabaseRequest(`${TABLE}?select=tessera,certificati_notifiche(scadenza,tipo)`)
  const stored: { tessera: string; certificati_notifiche: Omit<Notice, 'tessera'>[] }[] = await response.json()
  const sent = stored.flatMap((s) => s.certificati_notifiche.map((n) => ({ tessera: s.tessera, ...n })))
  return pendingNotices(rows, sent, todayInItaly())
}

/** Sends one email with everything new, then records it: if sending fails, the next run tries again. */
export async function notifyOffice(rows: CertificateRow[]): Promise<number> {
  const notices = await findPendingNotices(rows)
  if (!notices.length) return 0
  await sendToOffice(noticeEmail(notices, rows))
  await supabaseRequest('certificati_notifiche', {
    body: notices.map(({ tessera, scadenza, tipo }) => ({ tessera, scadenza, tipo })),
    prefer: 'resolution=ignore-duplicates,return=minimal',
  })
  return notices.length
}
