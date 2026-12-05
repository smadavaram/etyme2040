/**
 * The course door's two reads of the record (decision 158, item 2).
 *
 *  - `learnerFrom`: the lead a browser's signed cookie names, if that
 *    lead is on file. A returning learner is known by her own browser,
 *    never by an address typed into a box.
 */
import { prisma } from '@/lib/db'
import { LEDGER, leadIdFromToken } from './course-door'

/** True when this lead has started a track before: she holds a place already. */
export async function hasStarted(leadId: string): Promise<boolean> {
  const rows = await prisma.automationLog.findMany({ where: { action: LEDGER.lead }, select: { payload: true } })
  return rows.some((r) => {
    const p = r.payload as { leadId?: string; startedTrack?: string } | null
    return p?.leadId === leadId && !!p.startedTrack
  })
}

/** The lead id a cookie names, when it was signed here and the lead is still on file. */
export async function learnerFrom(token: string | null | undefined): Promise<string | null> {
  const leadId = leadIdFromToken(token, process.env.NEXTAUTH_SECRET ?? '')
  if (!leadId) return null
  const row = await prisma.marketingLead.findUnique({ where: { id: leadId }, select: { id: true } })
  return row?.id ?? null
}
