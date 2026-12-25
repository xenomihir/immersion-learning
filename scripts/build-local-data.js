/* ────────────────────────────────────────────────────────────────
   build-local-data.js — one-time migration off Supabase.

   Rebuilds the original scenario library entirely from files that
   already live on this drive:
     - history-immersion-library-v1.md  (titles, metadata, answer keys)
     - scripts/briefings.js             (the long-form briefings + modes)
     - reference/fs-blog/               (the mental-model taxonomy)

   Output lands in data/ as plain JSON. Nothing touches the network.
   Run with:  node scripts/build-local-data.js
   ──────────────────────────────────────────────────────────────── */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');

const mkdir = p => fs.mkdirSync(p, { recursive: true });
const write = (p, v) => { mkdir(path.dirname(p)); fs.writeFileSync(p, JSON.stringify(v, null, 2)); };

/* Stable ids: the same title always yields the same id, so responses
   recorded against a case survive a rebuild of the library. */
const stableId = seed =>
  crypto.createHash('sha1').update(seed).digest('hex').slice(0, 32)
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');

const md = fs.readFileSync(path.join(ROOT, 'history-immersion-library-v1.md'), 'utf-8');

/* ── Forces taxonomy ─────────────────────────────────────────── */
const forces = [];
{
  const section = md.split('## Part 2 — The Forces taxonomy')[1].split('## Part 3 — The scenario schema')[0];
  let category = '';
  for (const line of section.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith('**') && t.endsWith('**')) { category = t.replace(/\*\*/g, ''); continue; }
    if (!t.startsWith('- ')) continue;
    const [namePart, descPart] = t.slice(2).split(' — ');
    const name = namePart.trim();
    forces.push({
      id: stableId('force:' + name),
      key: name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''),
      name,
      category,
      description: (descPart || 'No description provided.').trim(),
    });
  }
}

/* ── Original scenarios ──────────────────────────────────────── */
const { BRIEFINGS, IMMERSIVE } = require('./briefings.js');

const scenarios = [];
{
  const section = md.split('## Part 4 — The scenarios')[1].split('## What' + "'" + 's next')[0];
  for (const block of section.split('### ').slice(1)) {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    const title = lines[0];

    let meta = '', forcesStr = '';
    for (const line of lines) {
      if (line.startsWith('`mode:') || line.startsWith('`date:')) meta += line.replace(/`/g, '') + ' | ';
      if (line.startsWith('`forces:')) forcesStr = line.replace(/`/g, '').replace('forces:', '').trim();
    }
    const pick = (re, dflt) => { const m = meta.match(re); return m ? m[1].trim() : dflt; };

    const setupIndex = block.indexOf('**SETUP.**');
    const answerIndex = block.indexOf('**ANSWER KEY.**');
    if (setupIndex === -1 || answerIndex === -1) { console.warn('skipped (no setup/answer):', title); continue; }

    const answerKey = block.slice(answerIndex + '**ANSWER KEY.**'.length).trim();
    const field = re => { const m = answerKey.match(re); return m ? m[1].trim().replace(/\n/g, ' ') : ''; };

    const codeMatch = title.match(/^([EM]\d+)/);
    const code = codeMatch ? codeMatch[1] : '';
    const scenarioForces = forcesStr.split(',').map(f => f.trim()).filter(Boolean);

    scenarios.push({
      id: stableId('scenario:' + title),
      track: 'case-studies',
      code,
      title,
      /* the old enrich step re-tagged the genuinely cross-system scenarios */
      mode: IMMERSIVE.has(code) ? 'Immersive' : pick(/mode:\s*([^|]+)/i, 'Focused'),
      domain_tags: title.startsWith('E') ? ['economics'] : title.startsWith('M') ? ['marketing'] : [],
      forces: scenarioForces,
      difficulty: parseInt(pick(/difficulty:\s*([^|]+)/i, '1'), 10),
      obscurity: parseInt(pick(/obscurity:\s*([^|]+)/i, '1'), 10),
      date: pick(/date:\s*([^|]+)/i, 'Unknown'),
      geography: pick(/geo:\s*([^|]+)/i, 'Unknown'),
      /* the long-form briefing replaces the one-paragraph hook */
      setup: BRIEFINGS[code] || block.slice(setupIndex + '**SETUP.**'.length, answerIndex).trim(),
      answer_causal_chain:
        field(/-\s+\*Causal chain\.\*\s+(.*?)(?=\n-\s+\*|$)/s) ||
        field(/-\s+\*Forces at play\.\*\s+(.*?)(?=\n-\s+\*|$)/s),
      answer_dominant_forces: scenarioForces.join(', '),
      answer_common_mistake: field(/-\s+\*What most people get wrong\.\*\s+(.*?)(?=\n-\s+\*|$)/s),
      answer_nonobvious_force: field(/-\s+\*The non-obvious force\.\*\s+(.*?)(?=\n-\s+\*|$)/s),
      answer_probability_note: field(/-\s+\*Probability note\.\*\s+(.*?)(?=\n-\s+\*|$)/s),
      status: 'live',
    });
  }
}

/* ── Mental-model taxonomy (from the downloaded fs.blog reference) ── */
const CATEGORY_KEYS = {
  'General Thinking Tools': 'general_thinking',
  'The Mental Models of Physics, Chemistry, and Biology': 'physics_chem_bio',
  'The Mental Models of Systems Thinking': 'systems',
  'The Mental Models of Mathematics': 'mathematics',
  'The Mental Models of Economics': 'economics',
  'The Mental Models of Art': 'art',
  'The Mental Models of Military and War': 'military',
  'The Mental Models of Human Nature and Judgment': 'human_nature',
};
const CATEGORY_LABELS = {
  general_thinking: 'General Thinking Tools',
  physics_chem_bio: 'Physics, Chemistry & Biology',
  systems: 'Systems Thinking',
  mathematics: 'Mathematics',
  economics: 'Economics',
  art: 'Art',
  military: 'Military & War',
  human_nature: 'Human Nature & Judgment',
};

const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'reference/fs-blog/mental-models-index.json'), 'utf-8'));
const mentalModels = raw.map(m => {
  const category = CATEGORY_KEYS[m.category];
  if (!category) throw new Error('unmapped fs.blog category: ' + m.category);
  return {
    key: m.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''),
    name: m.name,
    category,
    categoryLabel: CATEGORY_LABELS[category],
    source: m.link,
    description: m.body,
  };
});

const dupes = mentalModels.map(m => m.key).filter((k, i, a) => a.indexOf(k) !== i);
if (dupes.length) throw new Error('duplicate mental-model keys: ' + dupes.join(', '));

/* ── Emit ────────────────────────────────────────────────────── */
write(path.join(DATA, 'forces.json'), forces);
write(path.join(DATA, 'mental-models.json'), mentalModels);
write(path.join(DATA, 'cases/case-studies/historical.json'), scenarios);
mkdir(path.join(DATA, 'cases/mental-models'));
mkdir(path.join(DATA, 'user'));

console.log('forces:         ' + forces.length);
console.log('scenarios:      ' + scenarios.length +
  '  (briefed: ' + scenarios.filter(s => BRIEFINGS[s.code]).length +
  ', immersive: ' + scenarios.filter(s => s.mode === 'Immersive').length + ')');
console.log('mental models:  ' + mentalModels.length +
  '  across ' + new Set(mentalModels.map(m => m.category)).size + ' categories');

const incomplete = scenarios.filter(s => !s.answer_causal_chain || !s.answer_common_mistake);
if (incomplete.length) console.warn('incomplete answer keys: ' + incomplete.map(s => s.code).join(', '));
