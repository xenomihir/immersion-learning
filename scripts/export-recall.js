/* Exports the Mental Models library for Sunday Recall, the weekly quiz
   page that serves one of these cases a week.

     npm run data:recall            writes dist/recall/cases/

   Output, all of it generated:
     cases/index.json     model names plus one light row per case
     cases/<level>-N.json briefs and answer keys, 25 to a file, loaded when opened

   Run data:cases first: this reads the validated JSON, not content/. */

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'data', 'cases', 'mental-models');
const OUT = path.join(ROOT, 'dist', 'recall', 'cases');

/* Recall files each question under a note title. Most match our model
   names; these are the ones worded differently there. */
const RECALL_TITLE = {
  evolution_part_one_natural_selection_and_extinction: 'Natural Selection and Extinction',
  evolution_part_two_adaptation_and_the_red_queen_effect: 'Red Queen Effect',
  tendency_to_minimize_energy_output_mental_and_physical: 'Tendency to Minimize Energy Output',
  tendency_to_feel_envy_jealousy: 'Envy and Jealousy',
  tendency_to_distort_due_to_liking_loving_or_disliking_hating: 'Liking and Disliking Distortion',
  social_proof_safety_in_numbers: 'Social Proof',
  tendency_to_overgeneralize_from_small_samples: 'Overgeneralizing from Small Samples',
  relative_satisfaction_misery_tendencies: 'Relative Satisfaction and Misery',
  commitment_consistency_bias: 'Commitment and Consistency Bias',
  tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error: 'Fundamental Attribution Error',
  influence_of_stress_including_breaking_points: 'Influence of Stress',
  tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc: 'Tendency to Want to Do Something',
  falsification_confirmation_bias: 'Confirmation Bias',
};

const models = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'mental-models.json'), 'utf-8'));
const known = new Set(models.map(m => m.key));
const stale = Object.keys(RECALL_TITLE).filter(k => !known.has(k));
if (stale.length) throw new Error(`RECALL_TITLE names unknown models: ${stale.join(', ')}`);

const cases = fs.readdirSync(SRC)
  .filter(f => f.endsWith('.json'))
  .flatMap(f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf-8')))
  .sort((a, b) => a.code.localeCompare(b.code));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const PER_FILE = 25;
const fileOf = c => `${c.level}-${Math.ceil(Number(c.code.slice(-3)) / PER_FILE)}`;

const index = {
  models: Object.fromEntries(models.map(m => [m.key, {
    name: RECALL_TITLE[m.key] ?? m.name,
    category: m.categoryLabel,
    source: m.source,
  }])),
  cases: cases.map(c => ({
    code: c.code,
    file: fileOf(c),
    title: c.title,
    level: c.level,
    domain: c.domain,
    setting: c.setting,
    minutes: c.readMinutes,
    models: c.models,
  })),
};
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));

/* one case per line, so a changed case is a one-line diff */
for (const file of new Set(cases.map(fileOf))) {
  const rows = cases.filter(c => fileOf(c) === file)
    .map(c => JSON.stringify({ code: c.code, brief: c.brief, options: c.options, answer: c.answer }));
  fs.writeFileSync(path.join(OUT, `${file}.json`), `[\n${rows.join(',\n')}\n]\n`);
}

console.log(`${cases.length} cases, ${models.length} models -> ${path.relative(ROOT, OUT)}`);
