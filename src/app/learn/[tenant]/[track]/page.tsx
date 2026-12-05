import { notFound } from 'next/navigation'
import { trackOf, lessonsOf, VERSION } from '@/lib/training/courses/index'
import { FIRST_LEVEL_HEADING, HIGHER_LEVELS_HEADING, HIGHER_GOOD_AT } from '@/lib/training/courses/outcomes'
import { OPENING_CARDS, NOT_LIVE_YET, trackIsOpen } from '@/lib/training/courses/opening'
import { cookies } from 'next/headers'
import { LEARNER_COOKIE } from '@/lib/public-site/course-door'
import { learnerFrom } from '@/lib/public-site/course-door-read'
import { StartTrack } from '../../_components/start-track'
import { TrackProgress } from '../../_components/track-progress'
import { lookOf } from '@/lib/training/courses/lesson-ui'

/** Who holds a place is read on every visit. */
export const dynamic = 'force-dynamic'

/** A track's own page: what you will be good at, and the first lesson. */
export default async function TrackPage({ params }: { params: Promise<{ tenant: string; track: string }> }) {
  const { tenant, track } = await params
  const card = OPENING_CARDS.find((c) => c.track === track)
  if (!card) notFound()
  const t = trackIsOpen(track) ? trackOf(track) : null
  if (!t) {
    return (
      <section>
        <h1 className="text-2xl mb-2">{card.label}</h1>
        <p style={{ color: '#6B6862' }}>{NOT_LIVE_YET}. This track is not open yet.</p>
        <p className="mt-4"><a className="underline" href={`/learn/${tenant}`}>Back to the question</a></p>
      </section>
    )
  }
  const lessons = lessonsOf(t)
  const first = lessons[0]
  // Starting asks for an email first (decision 158): a browser that holds a place goes straight on.
  const holder = !!(await learnerFrom((await cookies()).get(LEARNER_COOKIE)?.value))
  return (
    <section data-track-page={t.key} data-look={lookOf(t)}>
      <p className="text-sm tabular-nums" style={{ color: '#6B6862' }} data-furniture="version">{VERSION}</p>
      <h1 className="text-3xl mt-1 mb-4" style={{ fontFamily: "'Iowan Old Style', Palatino, Georgia, serif" }}>{t.title}</h1>
      <TrackProgress tenant={tenant} track={t.key} lessonKeys={lessons.map((l) => l.lesson.key)} />
      <h2 className="text-lg font-semibold mt-4 mb-2" data-furniture="good-at">{FIRST_LEVEL_HEADING}</h2>
      <ul className="list-disc pl-5 space-y-1">{t.goodAt.map((g) => <li key={g}>{g}</li>)}</ul>
      <h2 className="text-lg font-semibold mt-4 mb-2" data-higher-levels data-furniture="higher">{HIGHER_LEVELS_HEADING}</h2>
      <ul className="list-disc pl-5 space-y-1 mb-6">{HIGHER_GOOD_AT.map((o) => <li key={o.line}>{o.line}</li>)}</ul>
      {first && (
        <div data-furniture="start">
          <StartTrack tenant={tenant} track={t.key} lessonKeys={lessons.map((l) => l.lesson.key)} holder={holder} kid={t.key === 'kids'} />
        </div>
      )}
    </section>
  )
}
