'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export type ModelOption = {
  key: string;
  name: string;
  categoryLabel: string;
  description: string;
};

/* The written answer comes first on purpose: committing to your own
   reading before scanning a list of names is the whole exercise. Picking
   from ten labels first would just turn it into multiple choice. */
const MIN_WORDS = 40;

export default function MentalModelForm({
  caseId,
  options,
  expectedCount,
}: {
  caseId: string;
  options: ModelOption[];
  /* how many models the answer key holds — shown as guidance, not enforced */
  expectedCount: number;
}) {
  const router = useRouter();
  const [rationale, setRationale] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const words = rationale.trim() ? rationale.trim().split(/\s+/).length : 0;
  const enoughWritten = words >= MIN_WORDS;
  const canSubmit = enoughWritten && selected.length > 0 && !loading;

  const toggle = (key: string) =>
    setSelected(prev => (prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caseId, rationale, modelsSelected: selected }),
      });
      if (!res.ok) throw new Error(`Scoring failed (${res.status})`);

      const data = await res.json();
      /* Hand the fresh debrief to the next page directly; the API can
         always re-read it from disk if this is lost. */
      sessionStorage.setItem(`debrief_${caseId}`, JSON.stringify(data.debrief));
      router.push(`/mental-models/${caseId}/debrief`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Something went wrong submitting your answer.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-stack-lg">
      {/* Step 1 — the written read */}
      <div className="flex flex-col gap-stack-sm">
        <div className="flex items-baseline justify-between gap-4">
          <label className="font-ui-label-bold text-ui-label-bold text-primary" htmlFor="rationale">
            1. What is actually going on here?
          </label>
          <span
            className={`font-ui-label-sm text-ui-label-sm ${
              enoughWritten ? 'text-on-surface-variant' : 'text-crimson-accent'
            }`}
          >
            {words} / {MIN_WORDS} words
          </span>
        </div>
        <p className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">
          Describe the mechanism in your own words — what drives what, and why the obvious reading is or
          isn&apos;t right. Write this before you look at the options below.
        </p>
        <textarea
          id="rationale"
          required
          rows={9}
          value={rationale}
          onChange={e => setRationale(e.target.value)}
          className="w-full bg-parchment-surface border-0 border-l-2 border-secondary focus:ring-0 focus:outline-none p-4 font-body-md text-body-md text-on-surface resize-y rounded-r"
          placeholder="The thing driving this is…"
        />
      </div>

      {/* Step 2 — the model picker */}
      <div className="flex flex-col gap-stack-sm pt-stack-sm border-t border-subtle">
        <div className="flex items-baseline justify-between gap-4 flex-wrap">
          <label className="font-ui-label-bold text-ui-label-bold text-primary">
            2. Which models explain it?
          </label>
          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">
            {selected.length} selected · {expectedCount} expected
          </span>
        </div>
        <p className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">
          Ten candidates, {expectedCount} of which genuinely apply. Selecting extras costs you — precision
          counts as much as recall.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
          {options.map(option => {
            const isSelected = selected.includes(option.key);
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => toggle(option.key)}
                aria-pressed={isSelected}
                title={option.description}
                className={`text-left px-4 py-3 rounded-lg border transition-all duration-150 ${
                  isSelected
                    ? 'bg-primary text-on-primary border-primary shadow-sm'
                    : 'bg-parchment-surface text-primary border-subtle hover:bg-surface-variant hover:border-outline-variant'
                }`}
              >
                <span className="flex items-start gap-2">
                  <span
                    className="material-symbols-outlined text-[18px] mt-0.5 shrink-0"
                    style={{ fontVariationSettings: isSelected ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                  <span className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-ui-label-bold text-ui-label-bold leading-tight">{option.name}</span>
                    <span
                      className={`font-ui-label-sm text-ui-label-sm ${
                        isSelected ? 'text-inverse-on-surface/70' : 'text-on-tertiary-container'
                      }`}
                    >
                      {option.categoryLabel}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="bg-error-container/30 border border-error-container text-on-error-container rounded-lg p-4 font-ui-label-md text-ui-label-md flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">error</span>
          {error}
        </div>
      )}

      <div className="mt-stack-sm flex justify-between items-center gap-4 flex-wrap">
        <p className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">
          {!enoughWritten
            ? `Write at least ${MIN_WORDS} words before submitting.`
            : selected.length === 0
              ? 'Select at least one model.'
              : 'Ready — the answer key unlocks once you submit.'}
        </p>
        <button
          type="submit"
          disabled={!canSubmit}
          className="bg-primary text-on-primary font-ui-label-bold text-ui-label-bold py-3 px-8 rounded hover:bg-slate-deep transition-colors shadow-[0_12px_24px_rgba(0,0,0,0.04)] hover:shadow-none transform hover:translate-y-px disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? 'Scoring…' : 'Submit & See Answer Key'}
        </button>
      </div>
    </form>
  );
}
