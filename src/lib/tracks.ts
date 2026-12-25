/* ────────────────────────────────────────────────────────────
   The learning tracks.

   Kept free of any filesystem import so client components can pull
   labels from here — db.ts is server-only and imports the Track type
   from this file rather than the other way around.

   Adding a third track later means adding an entry here plus a
   data/cases/<key>/ folder and a dashboard route.
   ──────────────────────────────────────────────────────────── */

export type Track = 'case-studies' | 'mental-models';

export type TrackMeta = {
  key: Track;
  label: string;
  short: string;
  href: string;
  icon: string;
  blurb: string;
};

export const TRACKS: TrackMeta[] = [
  {
    key: 'case-studies',
    label: 'Historical Case Studies',
    short: 'Case Studies',
    href: '/',
    icon: 'history_edu',
    blurb:
      'Reason forward from a real historical junction: trace the causal chain, name the forces at play, and commit to a probability before you see the record.',
  },
  {
    key: 'mental-models',
    label: 'Mental Models',
    short: 'Mental Models',
    href: '/mental-models',
    icon: 'neurology',
    blurb:
      'Read a situation cold, write out your reading of it, then identify which thinking tools actually explain what happened.',
  },
];

export const trackMeta = (key: Track): TrackMeta =>
  TRACKS.find(t => t.key === key) ?? TRACKS[0];

/* ── Mental Models difficulty ────────────────────────────────
   The level is defined by how many models are in play at once,
   which is also what makes a case hard: spotting one force in a
   clean story is a different skill from untangling three. */

export type MentalModelLevel = 'easy' | 'medium' | 'hard';

export const MM_LEVELS: {
  key: MentalModelLevel;
  label: string;
  models: number;
  difficulty: number;
  description: string;
}[] = [
  { key: 'easy', label: 'Easy', models: 1, difficulty: 1, description: 'One model drives the case' },
  { key: 'medium', label: 'Medium', models: 2, difficulty: 3, description: 'Two models interact' },
  { key: 'hard', label: 'Hard', models: 3, difficulty: 5, description: 'Three models compound' },
];

export const levelMeta = (key: MentalModelLevel) =>
  MM_LEVELS.find(l => l.key === key) ?? MM_LEVELS[0];
