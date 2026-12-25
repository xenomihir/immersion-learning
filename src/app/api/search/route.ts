import { NextResponse } from 'next/server';
import { getCases, isMentalModelCase } from '@/lib/db';
import { cleanTitle } from '@/lib/scenario';

/* Search spans both tracks, so every hit carries the track it came from
   and its own href — the two libraries live at different routes. */
export type SearchHit = {
  id: string;
  href: string;
  track: string;
  title: string;
  difficulty: number;
  meta: string;
  tags: string[];
};

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('q')?.trim().toLowerCase() ?? '';
  if (!query) return NextResponse.json([]);

  const hits: SearchHit[] = getCases()
    .filter(c => {
      /* Match the learner-facing title, not the internal code prefix. */
      if (cleanTitle(c.title).toLowerCase().includes(query)) return true;
      return isMentalModelCase(c)
        ? c.domain.toLowerCase().includes(query) || c.setting.toLowerCase().includes(query)
        : c.geography.toLowerCase().includes(query) || c.date.toLowerCase().includes(query);
    })
    .slice(0, 20)
    .map(c =>
      isMentalModelCase(c)
        ? {
            id: c.id,
            href: `/mental-models/${c.id}`,
            track: 'mental-models',
            title: c.title,
            difficulty: c.difficulty,
            meta: `${c.setting} · ${c.level}`,
            tags: [c.domain],
          }
        : {
            id: c.id,
            href: `/scenario/${c.id}`,
            track: 'case-studies',
            title: c.title,
            difficulty: c.difficulty,
            meta: `${c.date} · ${c.mode}`,
            tags: c.domain_tags,
          },
    );

  return NextResponse.json(hits);
}
