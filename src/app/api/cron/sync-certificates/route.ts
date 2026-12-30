import { failureEmail } from '@/lib/certificateEmail'
import { notifyOffice, sendToOffice } from '@/lib/certificateNotices'
import { readCertificates, saveCertificates } from '@/lib/tessonline'

export const maxDuration = 180

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response(null, { status: 401 })
  }

  try {
    const rows = await readCertificates()
    await saveCertificates(rows)
    const notified = await notifyOffice(rows)
    return Response.json({ total: rows.length, notified })
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Errore sconosciuto'
    console.error('Sync certificati fallito', reason)
    // Without this the office would take the silence as "nothing is expiring".
    await sendToOffice(failureEmail(reason)).catch(() => console.error('Avviso alla segreteria non inviato'))
    return Response.json({ error: 'Sincronizzazione fallita' }, { status: 500 })
  }
}
