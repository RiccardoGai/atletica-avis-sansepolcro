import { prepareMemberSync } from '@/lib/memberSync'
import { client } from '@/lib/sanity'

export const maxDuration = 60

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response(null, { status: 401 })
  }

  const token = process.env.SANITY_API_WRITE_TOKEN
  if (!token) return Response.json({ error: 'Token Sanity non configurato' }, { status: 500 })

  try {
    const sync = await prepareMemberSync(client.withConfig({ token, useCdn: false }))
    await sync.commit()
    return Response.json({
      total: sync.sourceCount,
      added: sync.added.length,
      updated: sync.updated.length,
      deactivated: sync.left.length,
    })
  } catch (error) {
    console.error('Sync FIDAL fallito', error instanceof Error ? error.name : 'Errore sconosciuto')
    return Response.json({ error: 'Sincronizzazione fallita' }, { status: 500 })
  }
}
