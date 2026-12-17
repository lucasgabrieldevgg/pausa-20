import { CHALLENGE_PT, type Lang } from '@/lib/i18n-dict'

export interface Challenge {
  id: number
  emoji: string
  title: string
  tip: string
}

/**
 * Quick challenges that can be done right away, without leaving your
 * workspace. Based on the 20-20-20 rule and healthy micro-breaks.
 * English is the source language; pt-BR text lives in i18n-dict.ts.
 */
export const CHALLENGES: Challenge[] = [
  {
    id: 1,
    emoji: '👀',
    title: '20-20-20 rule',
    tip: 'Look at something about 6 meters away and keep your focus there for 20 seconds.',
  },
  {
    id: 2,
    emoji: '🪟',
    title: 'Look out the window',
    tip: 'Find the farthest point you can see and relax your gaze on it.',
  },
  {
    id: 3,
    emoji: '😌',
    title: 'Close your eyes',
    tip: 'Close your eyes slowly and take 3 deep, slow breaths.',
  },
  {
    id: 4,
    emoji: '👁️',
    title: 'Blink slowly',
    tip: 'Do 10 very slow blinks to hydrate and relax your eyes.',
  },
  {
    id: 5,
    emoji: '🧘',
    title: 'Stretch your neck',
    tip: 'Tilt your head to each side and forward, holding for a few seconds.',
  },
  {
    id: 6,
    emoji: '🚶',
    title: 'Stand up',
    tip: 'Get on your feet and take a short walk around, even a brief one.',
  },
  {
    id: 7,
    emoji: '💧',
    title: 'Drink water',
    tip: 'Stand up and drink a few sips of water. Hydration is for your eyes too!',
  },
  {
    id: 8,
    emoji: '👐',
    title: 'Stretch arms and shoulders',
    tip: 'Reach your arms up and roll your shoulders back very slowly.',
  },
  {
    id: 9,
    emoji: '🔍',
    title: 'Details in the distance',
    tip: 'Pick a distant object and mentally note 3 details of it.',
  },
  {
    id: 10,
    emoji: '🌿',
    title: 'Look at something natural',
    tip: 'If there is a plant or something green nearby, gaze at it for 20 seconds.',
  },
  {
    id: 11,
    emoji: '🌞',
    title: 'Natural light',
    tip: 'If you can, move near a window and let natural light touch your face.',
  },
  {
    id: 12,
    emoji: '🙌',
    title: 'Shake it out',
    tip: 'Move your fingers, wrists and shoulders for a few seconds to release tension.',
  },
]

/**
 * Returns a random challenge among the enabled ones, avoiding an
 * immediate repeat (when possible) for variety. If all are disabled,
 * falls back to the full list.
 */
export function getRandomChallenge(
  excludeId?: number,
  disabledIds: number[] = []
): Challenge {
  const disabled = new Set(disabledIds)
  let pool = CHALLENGES.filter((c) => !disabled.has(c.id))
  if (pool.length === 0) pool = CHALLENGES
  if (excludeId !== undefined && pool.length > 1) {
    const filtered = pool.filter((c) => c.id !== excludeId)
    if (filtered.length > 0) pool = filtered
  }
  return pool[Math.floor(Math.random() * pool.length)]
}

/** Localized challenge title/tip for the chosen language. */
export function challengeText(
  challenge: Challenge,
  lang: Lang
): { title: string; tip: string } {
  if (lang === 'pt-BR') {
    return CHALLENGE_PT[challenge.id] ?? { title: challenge.title, tip: challenge.tip }
  }
  return { title: challenge.title, tip: challenge.tip }
}
