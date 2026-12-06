/**
 * Sign-in for a LearnAI lesson (decision 168): the lesson sends her to sign
 * in, and she comes back to that lesson. Only a path on this site under
 * /learn/ is taken back to, never another address.
 */
export function learnReturnPath(raw: string | null): string | null {
  if (!raw) return null
  if (!/^\/learn\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/i.test(raw)) return null
  return raw
}

/** Where a sign-in lands: back to the lesson she asked for, else setup. */
export function afterSignInHref(next: string | null): string {
  return learnReturnPath(next) ?? '/setup'
}

/** The sign-in address for a lesson, coming back to it after. */
export function lessonSignInHref(path: string): string {
  return `/login?next=${encodeURIComponent(path)}`
}
