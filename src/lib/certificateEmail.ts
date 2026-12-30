/**
 * Emails to the club office about medical certificates, as HTML and plain text.
 * Mail programs ignore stylesheets and often block images: only tables, inline styles and site colours.
 */
import type { PendingNotice } from './certificateNotices.ts'
import type { CertificateRow } from './tessonline.ts'

export type OfficeEmail = { subject: string; text: string; html: string }

type Line = { name: string; category: string; date?: string; note?: string }
type Section = { title: string; color: string; lines: Line[] }

const FONT = 'font-family:Poppins,Helvetica,Arial,sans-serif'
const FOOTER =
  'Ogni certificato viene segnalato una volta quando sta per scadere e una volta quando è scaduto. ' +
  'Quando la nuova data è su tessonline non serve fare altro.'

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function layout(title: string, content: string, footer: string): string {
  return `<!DOCTYPE html>
<html lang="it">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:#f6f8fb">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f8fb"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #dce3ec;${FONT};color:#394657">
<tr><td style="background:#00378c;border-bottom:4px solid #e00018;padding:20px 24px;color:#ffffff">
<div style="font-size:13px;color:#d8e6fa">Atletica Avis Sansepolcro</div>
<div style="font-size:22px;line-height:30px;font-weight:bold">${escapeHtml(title)}</div>
</td></tr>
<tr><td style="padding:24px;font-size:15px;line-height:23px">${content}</td></tr>
<tr><td style="padding:16px 24px;background:#f6f8fb;border-top:1px solid #dce3ec;font-size:13px;line-height:20px;color:#4e5d71">${escapeHtml(footer)}</td></tr>
</table>
</td></tr></table>
</body>
</html>`
}

function sectionHtml({ title, color, lines }: Section): string {
  const cell = 'padding:10px 0;border-bottom:1px solid #edf1f6;vertical-align:top'
  const rows = lines.map(
    ({ name, category, date, note }) => `<tr>
<td style="${cell}"><strong style="color:#0b1f4a">${escapeHtml(name)}</strong><br><span style="font-size:13px;color:#4e5d71">${escapeHtml(category)}</span></td>
<td align="right" style="${cell};padding-left:12px;white-space:nowrap">${date ?? ''}${note ? `<br><strong style="font-size:13px;color:${color}">${note}</strong>` : ''}</td>
</tr>`,
  )
  return `<div style="margin:0 0 4px;padding-left:10px;border-left:4px solid ${color};font-size:17px;font-weight:bold;color:#0b1f4a">${title} (${lines.length})</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;font-size:15px;line-height:21px">${rows.join('')}</table>`
}

function sectionText({ title, lines }: Section): string {
  const line = ({ name, category, date, note }: Line) =>
    `- ${name} (${category})${date ? `: ${date}` : ''}${note ? `, ${note}` : ''}`
  return `${title.toUpperCase()} (${lines.length})\n${lines.map(line).join('\n')}`
}

function daysLeft(days: number): string {
  if (days === 0) return 'scade oggi'
  return days === 1 ? 'scade domani' : `tra ${days} giorni`
}

const person = (row: CertificateRow) => ({ name: `${row.cognome} ${row.nome}`, category: row.categoria })
const italianDate = (iso: string) => iso.split('-').reverse().join('/')

export function noticeEmail(notices: PendingNotice[], rows: CertificateRow[]): OfficeEmail {
  const expiring = notices.filter((n) => n.tipo === 'in_scadenza')
  const expired = notices.filter((n) => n.tipo === 'scaduto')
  const sections: Section[] = [
    {
      title: 'In scadenza',
      color: '#9a7200',
      lines: expiring.map((n) => ({ ...person(n.row), date: italianDate(n.scadenza), note: daysLeft(n.days) })),
    },
    {
      title: 'Scaduti',
      color: '#e00018',
      lines: expired.map((n) => ({ ...person(n.row), date: italianDate(n.scadenza) })),
    },
    {
      title: 'Senza data su tessonline, da controllare',
      color: '#6a7a8f',
      lines: rows.filter((row) => !row.scadenza).map(person),
    },
  ].filter((section) => section.lines.length)

  return {
    subject: `Certificati medici: ${expiring.length} in scadenza, ${expired.length} scaduti`,
    text: [...sections.map(sectionText), FOOTER].join('\n\n'),
    html: layout('Certificati medici', sections.map(sectionHtml).join(''), FOOTER),
  }
}

export function failureEmail(reason: string): OfficeEmail {
  const intro = 'Stanotte il controllo dei certificati non è riuscito.'
  const advice = 'Finché non viene risolto, controllate le scadenze su tessonline.'
  return {
    subject: 'Certificati medici: controllo non riuscito',
    text: `${intro}\n\nMotivo: ${reason}\n\n${advice}`,
    html: layout(
      'Controllo non riuscito',
      `<p style="margin:0 0 16px">${intro}</p><p style="margin:0"><strong style="color:#0b1f4a">Motivo:</strong> ${escapeHtml(reason)}</p>`,
      advice,
    ),
  }
}
