import Link from 'next/link';
import { getMentalModelCases, getMentalModelMap, getResponses } from '@/lib/db';
import { MM_LEVELS, levelMeta, type MentalModelLevel } from '@/lib/tracks';
import TrackTabs from '@/components/TrackTabs';

export const revalidate = 0;

type SP = { level?: string; category?: string; domain?: string; status?: string };

export default async function MentalModelsLibrary({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const activeLevel = sp.level || 'all';
  const activeCategory = sp.category || 'all';
  const activeDomain = sp.domain || 'all';
  const activeStatus = sp.status || 'all';

  const library = getMentalModelCases();
  const models = getMentalModelMap();
  const responses = getResponses().filter(r => r.track === 'mental-models');

  /* Keep only the most recent attempt per case — the card shows where you
     stand now, not how many times you have been back. */
  const latestByCase = new Map<string, (typeof responses)[number]>();
  for (const r of responses) if (!latestByCase.has(r.case_id)) latestByCase.set(r.case_id, r);

  const attempted = latestByCase.size;
  const accuracies = [...latestByCase.values()]
    .map(r => r.model_accuracy)
    .filter((n): n is number => n != null);
  const avgAccuracy = accuracies.length
    ? accuracies.reduce((a, b) => a + b, 0) / accuracies.length
    : 0;
  const exactCount = [...latestByCase.values()].filter(r => r.model_accuracy === 1).length;

  /* Filter options come from the library itself, so they stay honest as
     cases are added. */
  const categories = Array.from(
    new Set(library.flatMap(c => c.models.map(k => models[k]?.category).filter(Boolean))),
  ).sort() as string[];
  const categoryLabel = (key: string) =>
    Object.values(models).find(m => m.category === key)?.categoryLabel ?? key;
  const domains = Array.from(new Set(library.map(c => c.domain))).sort();

  const cases = library.filter(c => {
    if (activeLevel !== 'all' && c.level !== activeLevel) return false;
    if (activeCategory !== 'all' && !c.models.some(k => models[k]?.category === activeCategory)) return false;
    if (activeDomain !== 'all' && c.domain !== activeDomain) return false;
    if (activeStatus === 'todo' && latestByCase.has(c.id)) return false;
    if (activeStatus === 'done' && !latestByCase.has(c.id)) return false;
    return true;
  });

  const buildHref = (patch: Partial<SP>) => {
    const next = { level: activeLevel, category: activeCategory, domain: activeDomain, status: activeStatus, ...patch };
    const qs = Object.entries(next)
      .filter(([, v]) => v && v !== 'all')
      .map(([k, v]) => `${k}=${encodeURIComponent(v as string)}`)
      .join('&');
    return qs ? `/mental-models?${qs}` : '/mental-models';
  };

  const pill = (active: boolean) =>
    `px-3 py-1 rounded font-ui-label-sm text-ui-label-sm transition-colors border ${
      active
        ? 'bg-primary text-on-primary border-primary'
        : 'bg-parchment-surface text-on-surface border-subtle hover:bg-surface-variant'
    }`;

  const countAt = (level: MentalModelLevel) => library.filter(c => c.level === level).length;

  return (
    <>
      {/* Progress metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-stack-md mb-stack-lg">
        <div className="bg-parchment-surface border border-subtle rounded-lg p-5 card-hover">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-cobalt-accent text-[20px]">target</span>
            <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant uppercase tracking-widest">Model Accuracy</span>
          </div>
          <span className="font-display-lg text-[36px] text-primary block">
            {attempted > 0 ? `${Math.round(avgAccuracy * 100)}%` : '---'}
          </span>
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">Precision and recall combined</span>
        </div>
        <div className="bg-parchment-surface border border-subtle rounded-lg p-5 card-hover">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-gold-accent text-[20px]">check_circle</span>
            <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant uppercase tracking-widest">Exact Reads</span>
          </div>
          <span className="font-display-lg text-[36px] text-primary block">{exactCount}</span>
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">Every model, nothing spurious</span>
        </div>
        <div className="bg-parchment-surface border border-subtle rounded-lg p-5 card-hover">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-crimson-accent text-[20px]">explore</span>
            <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant uppercase tracking-widest">Attempted</span>
          </div>
          <span className="font-display-lg text-[36px] text-primary block">
            {attempted}<span className="text-[20px] text-on-surface-variant">/{library.length}</span>
          </span>
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">Cases in the library</span>
        </div>
        <div className="bg-parchment-surface border border-subtle rounded-lg p-5 card-hover">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-secondary text-[20px]">neurology</span>
            <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant uppercase tracking-widest">Models Met</span>
          </div>
          <span className="font-display-lg text-[36px] text-primary block">
            {new Set(library.flatMap(c => c.models)).size}
          </span>
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">Distinct models covered</span>
        </div>
      </div>

      <TrackTabs active="mental-models" />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-stack-md border-b border-subtle pb-stack-sm">
        <div>
          <h2 className="font-display-lg text-display-lg text-primary tracking-tight">Mental Models</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-2xl">
            Each case is a short read with no labels attached. Write what you think is going on, then name the models.
          </p>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <Link href={buildHref({ status: 'all' })} className={pill(activeStatus === 'all')}>All</Link>
          <Link href={buildHref({ status: 'todo' })} className={pill(activeStatus === 'todo')}>Not yet attempted</Link>
          <Link href={buildHref({ status: 'done' })} className={pill(activeStatus === 'done')}>Attempted</Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 mb-stack-md bg-parchment-surface/60 border border-subtle rounded-lg p-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant w-24 shrink-0 flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">signal_cellular_alt</span>Level
          </span>
          <Link href={buildHref({ level: 'all' })} className={pill(activeLevel === 'all')}>All</Link>
          {MM_LEVELS.map(l => (
            <Link key={l.key} href={buildHref({ level: l.key })} className={pill(activeLevel === l.key)}>
              {l.label} · {l.models} model{l.models > 1 ? 's' : ''} ({countAt(l.key)})
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant w-24 shrink-0 flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">category</span>Discipline
          </span>
          <Link href={buildHref({ category: 'all' })} className={pill(activeCategory === 'all')}>All</Link>
          {categories.map(c => (
            <Link key={c} href={buildHref({ category: c })} className={pill(activeCategory === c)}>{categoryLabel(c)}</Link>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant w-24 shrink-0 flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">work</span>Domain
          </span>
          <Link href={buildHref({ domain: 'all' })} className={pill(activeDomain === 'all')}>All</Link>
          {domains.map(d => (
            <Link key={d} href={buildHref({ domain: d })} className={pill(activeDomain === d)}>{d}</Link>
          ))}
        </div>
      </div>

      {/* Case grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-stack-md">
        {cases.map(c => {
          const attempt = latestByCase.get(c.id);
          const level = levelMeta(c.level);
          return (
            <Link href={`/mental-models/${c.id}`} key={c.id}>
              <article className="group bg-parchment-surface border border-subtle rounded-lg overflow-hidden card-hover flex flex-col h-full cursor-pointer relative p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`difficulty-${c.difficulty} font-ui-label-sm text-ui-label-sm px-2 py-0.5 rounded shadow-sm`}>
                    {level.label}
                  </span>
                  {attempt && (
                    <span
                      className={`font-ui-label-sm text-ui-label-sm px-2 py-0.5 rounded flex items-center gap-1 ${
                        attempt.model_accuracy === 1
                          ? 'bg-green-600 text-white'
                          : 'bg-surface-variant text-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {attempt.model_accuracy === 1 ? 'check_circle' : 'history'}
                      </span>
                      {Math.round((attempt.model_accuracy ?? 0) * 100)}%
                    </span>
                  )}
                </div>

                <h3 className="font-headline-sm text-[19px] font-semibold text-primary mb-2 group-hover:text-cobalt-accent transition-colors leading-tight">
                  {c.title}
                </h3>

                <p className="font-ui-label-sm text-ui-label-sm text-on-tertiary-container uppercase tracking-wider mb-3">
                  {c.setting}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-3 mt-auto">
                  <span className="px-2 py-0.5 bg-cobalt-accent/10 border border-cobalt-accent/20 text-cobalt-accent font-ui-label-sm text-ui-label-sm rounded flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">work</span>
                    {c.domain}
                  </span>
                  <span className="px-2 py-0.5 bg-parchment-base border border-subtle text-secondary font-ui-label-sm text-ui-label-sm rounded flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">neurology</span>
                    {c.models.length} model{c.models.length > 1 ? 's' : ''}
                  </span>
                </div>

                <div className="flex justify-between items-center border-t border-subtle pt-3">
                  <div className="flex items-center gap-1 text-on-tertiary-container font-ui-label-sm text-ui-label-sm">
                    <span className="material-symbols-outlined text-[16px]">schedule</span> {c.readMinutes} min read
                  </div>
                  <span className="text-primary font-ui-label-bold text-ui-label-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </article>
            </Link>
          );
        })}
      </div>

      {cases.length === 0 && (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-[64px] text-outline-variant mb-4">
            {library.length === 0 ? 'hourglass_empty' : 'filter_alt_off'}
          </span>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
            {library.length === 0 ? 'No cases in this library yet' : 'No cases match these filters'}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-4">
            {library.length === 0
              ? 'Add case files under data/cases/mental-models/ and they will appear here.'
              : 'Try widening your selection or clearing the filters.'}
          </p>
          {library.length > 0 && (
            <Link href="/mental-models" className="inline-flex items-center gap-2 bg-primary text-on-primary font-ui-label-bold text-ui-label-bold py-2.5 px-5 rounded hover:bg-slate-deep transition-colors">
              <span className="material-symbols-outlined text-[18px]">restart_alt</span>
              Reset filters
            </Link>
          )}
        </div>
      )}
    </>
  );
}
