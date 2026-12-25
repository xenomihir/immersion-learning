/* ────────────────────────────────────────────────────────────
   Deterministic scoring for the Mental Models track.

   The learner picks some subset of the 10 offered models; the case
   has 1 (easy), 2 (medium) or 3 (hard) correct ones. This is a set
   comparison, so it is scored with precision / recall / F1 rather
   than a plain hit count — otherwise selecting all ten every time
   would score a perfect recall and teach nothing.

   Kept in plain TypeScript on purpose: per the project rules, strict
   maths never goes to the LLM. Gemini only ever grades the prose.
   Self-check:  node scripts/test-scoring.ts
   ──────────────────────────────────────────────────────────── */

export type ModelSelectionScore = {
  correct: string[];
  selected: string[];
  /* correct models the learner picked */
  hits: string[];
  /* correct models the learner did not pick */
  missed: string[];
  /* models the learner picked that are not in the answer key */
  falsePositives: string[];
  /* of the correct models, how many were caught */
  recall: number;
  /* of the learner's picks, how many were right */
  precision: number;
  /* harmonic mean of the two — the headline number */
  accuracy: number;
  /* picked every correct model and nothing else */
  exact: boolean;
};

const unique = (xs: string[]) => Array.from(new Set(xs));

export function scoreModelSelection(
  selected: string[],
  correct: string[],
): ModelSelectionScore {
  const picked = unique(selected);
  const key = unique(correct);

  const hits = key.filter(k => picked.includes(k));
  const missed = key.filter(k => !picked.includes(k));
  const falsePositives = picked.filter(p => !key.includes(p));

  const recall = key.length === 0 ? 0 : hits.length / key.length;
  const precision = picked.length === 0 ? 0 : hits.length / picked.length;
  const accuracy =
    precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);

  return {
    correct: key,
    selected: picked,
    hits,
    missed,
    falsePositives,
    recall,
    precision,
    accuracy,
    exact: missed.length === 0 && falsePositives.length === 0 && key.length > 0,
  };
}

/* A short human verdict for the debrief header. */
export function selectionVerdict(score: ModelSelectionScore): string {
  if (score.exact) return 'Exact match';
  if (score.hits.length === 0) return 'No models matched';
  if (score.missed.length === 0) return 'All correct models found, plus extras';
  if (score.falsePositives.length === 0) return 'Partly there — nothing wrong, but incomplete';
  return 'Partly there — some hits, some misses';
}
