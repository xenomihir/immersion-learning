/* ────────────────────────────────────────────────────────────────
   build-mm-cases.js — expands authored Mental Models cases into the
   runtime JSON the app reads, and refuses to emit anything invalid.

   Authored source lives in content/mental-models/*.js. Each file
   exports an array of compact case definitions; everything mechanical
   (stable id, difficulty, the ten options, read time) is derived here
   so the authored file only ever holds real content.

   Run with:  node scripts/build-mm-cases.js
   ──────────────────────────────────────────────────────────────── */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'content/mental-models');
const OUT_DIR = path.join(ROOT, 'data/cases/mental-models');

const LEVELS = {
  easy: { models: 1, difficulty: 1 },
  medium: { models: 2, difficulty: 3 },
  hard: { models: 3, difficulty: 5 },
};

const OPTION_COUNT = 10;
const WORDS_PER_MINUTE = 200;
/* A genuine 3-5 minute read at 200 wpm — the slower end of adult silent
   reading, which is right for dense analytical prose. Enforced, because
   "3-5 min" is the product promise and drift would quietly break it. */
const MIN_WORDS = 600;
const MAX_WORDS = 1050;

const stableId = seed =>
  crypto.createHash('sha1').update(seed).digest('hex').slice(0, 32)
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');

/* Deterministic shuffle: the same case always presents its ten options
   in the same order, so the answer never moves between visits, but the
   correct ones are not clustered at the top either. */
function seededShuffle(items, seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rand = () => {
    h ^= h << 13; h >>>= 0;
    h ^= h >> 17;
    h ^= h << 5; h >>>= 0;
    return h / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const countWords = md =>
  md.replace(/[#*>`_]/g, ' ').trim().split(/\s+/).filter(Boolean).length;

/* ── Load the taxonomy so every key can be checked ── */
const taxonomy = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/mental-models.json'), 'utf-8'));
const known = new Set(taxonomy.map(m => m.key));

/* ── Load authored sources ── */
if (!fs.existsSync(SRC_DIR)) {
  console.error('No authored cases found at content/mental-models/');
  process.exit(1);
}
const sourceFiles = fs.readdirSync(SRC_DIR).filter(f => f.endsWith('.js')).sort();

const errors = [];
const seenCodes = new Set();
const seenTitles = new Set();
const modelUse = new Map();
const byFile = new Map();

for (const file of sourceFiles) {
  const cases = require(path.join(SRC_DIR, file));
  const built = [];

  for (const c of cases) {
    const where = `${file} :: ${c.code || '(no code)'}`;
    const fail = msg => errors.push(`${where} — ${msg}`);

    const spec = LEVELS[c.level];
    if (!spec) { fail(`unknown level "${c.level}"`); continue; }

    if (seenCodes.has(c.code)) fail('duplicate code');
    seenCodes.add(c.code);

    const titleKey = c.title.trim().toLowerCase();
    if (seenTitles.has(titleKey)) fail('duplicate title');
    seenTitles.add(titleKey);

    /* the answer key */
    if (c.models.length !== spec.models) {
      fail(`level ${c.level} needs ${spec.models} model(s), got ${c.models.length}`);
    }
    for (const key of c.models) {
      if (!known.has(key)) fail(`unknown model key "${key}"`);
      modelUse.set(key, (modelUse.get(key) || 0) + 1);
    }

    /* the distractors */
    for (const key of c.distractors) {
      if (!known.has(key)) fail(`unknown distractor key "${key}"`);
      if (c.models.includes(key)) fail(`"${key}" is both an answer and a distractor`);
    }
    const optionKeys = [...c.models, ...c.distractors];
    if (new Set(optionKeys).size !== optionKeys.length) fail('duplicate keys among the options');
    if (optionKeys.length !== OPTION_COUNT) {
      fail(`needs exactly ${OPTION_COUNT} options, got ${optionKeys.length}`);
    }

    /* every answer model must be explained */
    for (const key of c.models) {
      if (!c.answer.per_model?.[key]) fail(`answer.per_model is missing "${key}"`);
    }
    for (const key of Object.keys(c.answer.per_model || {})) {
      if (!c.models.includes(key)) fail(`answer.per_model explains "${key}", which is not an answer`);
    }
    for (const field of ['summary', 'common_mistake', 'transfer']) {
      if (!c.answer?.[field]?.trim()) fail(`answer.${field} is empty`);
    }

    /* the read itself */
    const words = countWords(c.brief);
    if (words < MIN_WORDS) fail(`brief is only ${words} words (min ${MIN_WORDS})`);
    if (words > MAX_WORDS) fail(`brief is ${words} words (max ${MAX_WORDS})`);

    /* A case that names its own answer in the text gives the game away. */
    for (const key of c.models) {
      const name = taxonomy.find(m => m.key === key).name;
      const bare = name.replace(/\s*\(.*\)$/, '');
      if (new RegExp(`\\b${bare.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(c.brief)) {
        fail(`the brief contains the answer's name "${bare}"`);
      }
    }

    built.push({
      id: stableId('mm:' + c.code),
      track: 'mental-models',
      code: c.code,
      title: c.title,
      level: c.level,
      difficulty: spec.difficulty,
      domain: c.domain,
      setting: c.setting,
      readMinutes: Math.round(words / WORDS_PER_MINUTE),
      models: c.models,
      options: seededShuffle(optionKeys, c.code),
      brief: c.brief.trim(),
      answer: {
        summary: c.answer.summary.trim(),
        per_model: c.models.map(key => ({ key, why: c.answer.per_model[key].trim() })),
        common_mistake: c.answer.common_mistake.trim(),
        transfer: c.answer.transfer.trim(),
      },
      status: 'live',
      words,
    });
  }

  byFile.set(file.replace(/\.js$/, '.json'), built);
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s) — nothing was written:\n`);
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}

/* ── Emit ── */
fs.mkdirSync(OUT_DIR, { recursive: true });
/* Clear stale output so a renamed or deleted source file cannot leave
   an orphaned case behind in the library. */
for (const f of fs.readdirSync(OUT_DIR)) {
  if (f.endsWith('.json')) fs.unlinkSync(path.join(OUT_DIR, f));
}

let total = 0;
const levelCounts = { easy: 0, medium: 0, hard: 0 };
let totalWords = 0;

for (const [name, cases] of byFile) {
  const clean = cases.map(({ words, ...rest }) => { totalWords += words; return rest; });
  fs.writeFileSync(path.join(OUT_DIR, name), JSON.stringify(clean, null, 2));
  for (const c of cases) levelCounts[c.level]++;
  total += cases.length;
}

console.log(`cases:   ${total}  (easy ${levelCounts.easy} / medium ${levelCounts.medium} / hard ${levelCounts.hard})`);
console.log(`words:   ${totalWords.toLocaleString()}  (avg ${Math.round(totalWords / (total || 1))} per case)`);
console.log(`models:  ${modelUse.size} of ${known.size} covered`);

/* A durable checklist on disk, so what remains to be authored never
   has to be reconstructed from memory. */
const remaining = taxonomy.filter(m => !modelUse.has(m.key));
fs.writeFileSync(path.join(ROOT, 'content/mental-models/COVERAGE.md'), [
  '# Model coverage', '',
  'Generated by scripts/build-mm-cases.js. Do not edit by hand.', '',
  `- cases: ${total} (easy ${levelCounts.easy}/100, medium ${levelCounts.medium}/50, hard ${levelCounts.hard}/25)`,
  `- models covered: ${modelUse.size} of ${known.size}`, '',
  '## Not yet used in any case', '',
  ...remaining.map(m => `- [ ] ${m.key}  (${m.categoryLabel})`),
].join('\n') + '\n');

const unused = remaining.map(m => m.name);
if (unused.length) console.log(`unused:  ${unused.length} — ${unused.slice(0, 12).join(', ')}${unused.length > 12 ? '…' : ''}`);
