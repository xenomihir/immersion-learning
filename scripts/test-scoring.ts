/* Self-check for the deterministic scorers. Run: node scripts/test-scoring.ts */

import assert from 'node:assert/strict';
import { scoreModelSelection, selectionVerdict } from '../src/lib/mm-score.ts';
import { computeBrierScore } from '../src/lib/brier.ts';

const near = (a: number, b: number, why: string) =>
  assert.ok(Math.abs(a - b) < 1e-9, `${why}: expected ${b}, got ${a}`);

/* ── easy case: one correct model ─────────────────────────── */
{
  const s = scoreModelSelection(['inversion'], ['inversion']);
  assert.equal(s.exact, true);
  near(s.accuracy, 1, 'exact single pick scores 1');
  assert.deepEqual(s.missed, []);
}
{
  const s = scoreModelSelection(['leverage'], ['inversion']);
  near(s.accuracy, 0, 'wrong single pick scores 0');
  assert.deepEqual(s.missed, ['inversion']);
  assert.deepEqual(s.falsePositives, ['leverage']);
  assert.equal(selectionVerdict(s), 'No models matched');
}

/* ── shotgunning must not pay ─────────────────────────────── */
{
  const all = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
  const s = scoreModelSelection(all, ['a']);
  near(s.recall, 1, 'picking everything catches the answer');
  near(s.precision, 0.1, 'but precision collapses');
  near(s.accuracy, (2 * 0.1 * 1) / 1.1, 'F1 punishes the shotgun');
  assert.ok(s.accuracy < 0.2, 'shotgun must score far below a clean pick');
}

/* ── medium case: two correct, one caught ─────────────────── */
{
  const s = scoreModelSelection(['incentives'], ['incentives', 'second_order_thinking']);
  near(s.recall, 0.5, 'caught one of two');
  near(s.precision, 1, 'everything picked was right');
  near(s.accuracy, 2 / 3, 'F1 of 0.5 recall and 1.0 precision');
  assert.equal(selectionVerdict(s), 'Partly there — nothing wrong, but incomplete');
}

/* ── hard case: three correct, two caught plus a wrong one ── */
{
  const s = scoreModelSelection(
    ['feedback_loops', 'incentives', 'melody'],
    ['feedback_loops', 'incentives', 'bottlenecks'],
  );
  near(s.recall, 2 / 3, 'caught two of three');
  near(s.precision, 2 / 3, 'two of three picks were right');
  near(s.accuracy, 2 / 3, 'F1 equals both when they match');
  assert.deepEqual(s.missed, ['bottlenecks']);
  assert.deepEqual(s.falsePositives, ['melody']);
}

/* ── degenerate input must not throw or divide by zero ────── */
{
  const s = scoreModelSelection([], ['inversion']);
  near(s.accuracy, 0, 'submitting nothing scores 0');
  assert.equal(s.exact, false);
}
{
  const s = scoreModelSelection(['inversion', 'inversion'], ['inversion']);
  assert.equal(s.exact, true, 'duplicate picks are de-duplicated, not penalised');
  near(s.precision, 1, 'duplicates must not deflate precision');
}

/* ── Brier still behaves (case-studies track) ─────────────── */
{
  near(
    computeBrierScore({ historical: 1, alternative: 0 }, 'historical'),
    0,
    'a perfectly confident correct forecast scores 0',
  );
  near(
    computeBrierScore({ historical: 0, alternative: 1 }, 'historical'),
    1,
    'a perfectly confident wrong forecast scores 1',
  );
  near(
    computeBrierScore({ historical: 0.5, alternative: 0.5 }, 'historical'),
    0.25,
    'a coin flip scores 0.25',
  );
}

console.log('scoring self-check passed');
