'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Debrief = {
  title: string;
  /* false when the server could not write the attempt to disk */
  saved?: boolean;
  answerKey: {
    summary: string;
    per_model: { key: string; why: string; name: string; categoryLabel: string; source: string | null }[];
    common_mistake: string;
    transfer: string;
  };
  selection: {
    correct: string[];
    selected: string[];
    hits: string[];
    missed: string[];
    falsePositives: string[];
    recall: number;
    precision: number;
    accuracy: number;
    exact: boolean;
    verdict: string;
    names: Record<string, string>;
  };
  scores: { reasoningScore: number; feedback: string };
  rationale: string;
};

export default function MentalModelDebriefPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [debrief, setDebrief] = useState<Debrief | null>(null);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    params.then(p => setId(p.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    /* A freshly submitted answer arrives via sessionStorage; anything
       older is re-read from disk so old debriefs stay openable. */
    (async () => {
      const fresh = sessionStorage.getItem(`debrief_${id}`);
      if (fresh) {
        if (!cancelled) {
          setDebrief(JSON.parse(fresh));
          setLoading(false);
        }
        return;
      }

      try {
        const res = await fetch(`/api/debrief?caseId=${id}`);
        if (!res.ok) throw new Error('not found');
        const data = await res.json();
        if (!cancelled) setDebrief(data.debrief);
      } catch {
        if (!cancelled) router.push(`/mental-models/${id}`);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [id, router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <span className="material-symbols-outlined text-[48px] text-cobalt-accent animate-spin">progress_activity</span>
        <p className="font-ui-label-md text-ui-label-md text-on-surface-variant">Compiling your results…</p>
      </div>
    );
  }

  if (!debrief) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <span className="material-symbols-outlined text-[48px] text-on-surface-variant">info</span>
        <p className="font-ui-label-md text-ui-label-md text-on-surface-variant">
          No debrief found. Answer the case first.
        </p>
      </div>
    );
  }

  const { answerKey, selection, scores } = debrief;
  const pct = (n: number) => `${Math.round(n * 100)}%`;

  return (
    <div className="flex flex-col gap-stack-lg max-w-[760px] mx-auto w-full">
      <div className="flex items-center gap-2 font-ui-label-sm text-ui-label-sm text-on-surface-variant">
        <Link href="/mental-models" className="hover:text-primary transition-colors">Mental Models</Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-primary">{debrief.title}</span>
      </div>

      <div>
        <h2 className="font-display-lg text-display-lg text-primary mb-unit tracking-tight">Case Debrief</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">{selection.verdict}.</p>
        {debrief.saved === false && (
          <p className="font-ui-label-md text-ui-label-md text-on-surface-variant mt-2">
            This online copy can&apos;t keep a history, so this result lasts only until you close the tab.
          </p>
        )}
      </div>

      {/* Scores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md">
        <div className="bg-parchment-surface border border-subtle p-6 rounded-lg card-hover flex flex-col justify-center items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-cobalt-accent text-[20px]">target</span>
            <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant uppercase tracking-wider">Model Accuracy</span>
          </div>
          <span className="font-display-lg text-[48px] text-primary">{pct(selection.accuracy)}</span>
          <span className="font-ui-label-bold text-ui-label-bold text-on-surface-variant mt-1">
            {pct(selection.recall)} recall · {pct(selection.precision)} precision
          </span>
        </div>
        <div className="bg-parchment-surface border border-subtle p-6 rounded-lg card-hover flex flex-col justify-center items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-gold-accent text-[20px]">military_tech</span>
            <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant uppercase tracking-wider">Reasoning</span>
          </div>
          <span className="font-display-lg text-[48px] text-primary">
            {scores.reasoningScore > 0 ? scores.reasoningScore : '—'}
            {scores.reasoningScore > 0 && <span className="text-body-lg text-secondary">/5</span>}
          </span>
          <span className="font-ui-label-bold text-ui-label-bold text-on-surface-variant mt-1">
            {scores.reasoningScore > 0 ? 'On your written analysis' : 'Not graded offline'}
          </span>
        </div>
        <div className="bg-parchment-surface border border-subtle p-6 rounded-lg card-hover flex flex-col justify-center items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-crimson-accent text-[20px]">fact_check</span>
            <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant uppercase tracking-wider">Selection</span>
          </div>
          <span className="font-display-lg text-[48px] text-primary">
            {selection.hits.length}<span className="text-body-lg text-secondary">/{selection.correct.length}</span>
          </span>
          <span className="font-ui-label-bold text-ui-label-bold text-on-surface-variant mt-1">
            {selection.falsePositives.length} spurious
          </span>
        </div>
      </div>

      {/* What you picked */}
      <div className="bg-parchment-surface border border-subtle rounded-lg p-6">
        <h3 className="font-ui-label-sm text-ui-label-sm uppercase tracking-widest text-on-surface-variant mb-4">
          Your selection
        </h3>
        <div className="flex flex-wrap gap-2">
          {selection.hits.map(key => (
            <span key={key} className="px-3 py-1.5 rounded-full bg-green-600 text-white font-ui-label-md text-ui-label-md flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              {selection.names[key] ?? key}
            </span>
          ))}
          {selection.falsePositives.map(key => (
            <span key={key} className="px-3 py-1.5 rounded-full bg-error-container text-on-error-container font-ui-label-md text-ui-label-md flex items-center gap-1.5 line-through decoration-1">
              <span className="material-symbols-outlined text-[16px]">cancel</span>
              {selection.names[key] ?? key}
            </span>
          ))}
          {selection.missed.map(key => (
            <span key={key} className="px-3 py-1.5 rounded-full bg-gold-accent/20 border border-gold-accent/40 text-secondary font-ui-label-md text-ui-label-md flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">visibility_off</span>
              Missed: {selection.names[key] ?? key}
            </span>
          ))}
        </div>
      </div>

      {/* AI feedback on the written answer */}
      <div className="bg-parchment-surface border-l-4 border-cobalt-accent p-6 rounded-r-lg">
        <div className="flex items-center gap-2 mb-3">
          <span className="material-symbols-outlined text-cobalt-accent">psychology</span>
          <h3 className="font-ui-label-bold text-ui-label-bold text-primary">On your written analysis</h3>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed italic">
          &ldquo;{scores.feedback}&rdquo;
        </p>
      </div>

      {/* The answer key */}
      <div className="mt-stack-md pt-stack-lg border-t border-subtle">
        <h2 className="font-headline-md text-headline-md text-primary mb-stack-md">What was actually going on</h2>

        <div className="space-y-4">
          <div className="bg-parchment-surface p-5 border border-subtle rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[18px] text-secondary">summarize</span>
              <h3 className="font-ui-label-sm text-ui-label-sm uppercase tracking-widest text-on-surface-variant">The Read</h3>
            </div>
            <p className="font-body-md text-body-md text-on-surface leading-relaxed">{answerKey.summary}</p>
          </div>

          {answerKey.per_model.map(model => {
            const caught = selection.hits.includes(model.key);
            return (
              <div
                key={model.key}
                className={`p-5 border rounded-lg ${
                  caught ? 'bg-green-50 border-green-200' : 'bg-gold-accent/[0.06] border-gold-accent/30'
                }`}
              >
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span
                    className={`material-symbols-outlined text-[18px] ${caught ? 'text-green-600' : 'text-gold-accent'}`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {caught ? 'check_circle' : 'lightbulb'}
                  </span>
                  <h3 className="font-ui-label-bold text-ui-label-bold text-primary">{model.name}</h3>
                  <span className="font-ui-label-sm text-ui-label-sm text-on-tertiary-container uppercase tracking-wider">
                    {model.categoryLabel}
                  </span>
                  {!caught && (
                    <span className="font-ui-label-sm text-ui-label-sm px-2 py-0.5 rounded bg-gold-accent/20 text-secondary">
                      You missed this one
                    </span>
                  )}
                </div>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">{model.why}</p>
                {model.source && (
                  <a
                    href={model.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 font-ui-label-sm text-ui-label-sm text-cobalt-accent hover:underline"
                  >
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                    Read more on this model
                  </a>
                )}
              </div>
            );
          })}

          <div className="bg-error-container/20 border border-error-container p-5 rounded-lg flex gap-3">
            <span className="material-symbols-outlined text-crimson-accent mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            <div>
              <h3 className="font-ui-label-bold text-ui-label-bold text-primary mb-1">The tempting wrong answer</h3>
              <p className="font-body-md text-body-md text-on-surface leading-relaxed">{answerKey.common_mistake}</p>
            </div>
          </div>

          <div className="bg-secondary-container/20 border border-secondary-container p-5 rounded-lg flex gap-3">
            <span className="material-symbols-outlined text-secondary mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
            <div>
              <h3 className="font-ui-label-bold text-ui-label-bold text-primary mb-1">Where else this shows up</h3>
              <p className="font-body-md text-body-md text-on-surface leading-relaxed">{answerKey.transfer}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Your own words, for comparison */}
      {debrief.rationale && (
        <details className="border border-subtle rounded-lg bg-parchment-surface/60 p-5">
          <summary className="font-ui-label-bold text-ui-label-bold text-primary cursor-pointer">
            What you wrote
          </summary>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-3 whitespace-pre-wrap">
            {debrief.rationale}
          </p>
        </details>
      )}

      <div className="mt-stack-lg flex justify-center gap-4 flex-wrap">
        <button
          onClick={() => router.push('/mental-models')}
          className="bg-parchment-surface text-primary font-ui-label-bold text-ui-label-bold py-3 px-6 rounded border border-subtle hover:bg-surface-variant transition-colors"
        >
          Back to Library
        </button>
        <button
          onClick={() => router.push(`/mental-models/${id}`)}
          className="bg-parchment-surface text-primary font-ui-label-bold text-ui-label-bold py-3 px-6 rounded border border-subtle hover:bg-surface-variant transition-colors"
        >
          Try This Case Again
        </button>
        <button
          onClick={() => router.push('/profile')}
          className="bg-primary text-on-primary font-ui-label-bold text-ui-label-bold py-3 px-6 rounded hover:bg-slate-deep transition-colors"
        >
          View Profile
        </button>
      </div>
    </div>
  );
}
