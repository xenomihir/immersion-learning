const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Isolate the article body
const start = html.indexOf('The Big Ideas From The Big Disciplines');
const end = html.indexOf('Master the Thinking Tools', start);
const body = html.slice(start, end > 0 ? end : html.length);

const strip = s => s
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&#8217;|&#039;|&rsquo;/g, "'")
  .replace(/&#8216;|&lsquo;/g, "'")
  .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
  .replace(/&#8211;|&ndash;/g, '\u2013')
  .replace(/&#8212;|&mdash;/g, '\u2014')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#\d+;/g, '')
  .replace(/\s+/g, ' ').trim();

// Walk block-level elements in order
const blocks = body.match(/<(h2|p|ul|ol|blockquote)\b[\s\S]*?<\/\1>/gi) || [];

const CATS = {
  'General Thinking Tools': 'general_thinking',
  'The Mental Models of Physics, Chemistry, and Biology': 'physics_chem_bio',
  'The Mental Models of Systems Thinking': 'systems',
  'The Mental Models of Mathematics': 'mathematics',
  'The Mental Models of Economics': 'economics',
  'The Mental Models of Art': 'art',
  'The Mental Models of Military and War': 'military',
  'The Mental Models of Human Nature and Judgment': 'human_nature',
};

const out = [];
let cat = null, cur = null;

for (const b of blocks) {
  const tag = b.match(/^<(\w+)/)[1].toLowerCase();
  const text = strip(b);
  if (!text) continue;

  if (tag === 'h2') {
    if (CATS[text]) { cat = text; cur = null; }
    continue;
  }
  if (!cat) continue;

  // A model heading is a <p> (or first child) whose leading content is a <strong>/<b>
  const sm = b.match(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/i);
  const leadsWithStrong = sm && strip(b.slice(0, b.indexOf(sm[0])).replace(/<[^>]+>/g, '')).length === 0;

  if (tag === 'p' && leadsWithStrong) {
    let name = strip(sm[2]);
    // Human Nature section prefixes names with "1. " / "a. "
    const numbered = name.match(/^(\d+|[a-c])\.\s*(.+)$/);
    const order = numbered ? numbered[1] : null;
    if (numbered) name = numbered[2];
    const linkMatch = b.match(/href="(https:\/\/fs\.blog\/[a-z0-9-]+\/)"/);
    cur = { category: cat, name, order, link: linkMatch ? linkMatch[1] : null, body: strip(b.slice(b.indexOf(sm[0]) + sm[0].length)) };
    out.push(cur);
  } else if (cur) {
    cur.body = (cur.body + ' ' + text).trim();
    if (!cur.link) {
      const lm = b.match(/href="(https:\/\/fs\.blog\/[a-z0-9-]+\/)"/);
      if (lm && !/newsletter|membership|podcast|books|brain-food|blog\/$/.test(lm[1])) cur.link = lm[1];
    }
  }
}

console.log('models parsed:', out.length);
const byCat = {};
for (const o of out) (byCat[o.category] = byCat[o.category] || []).push(o.name);
for (const k of Object.keys(byCat)) console.log(String(byCat[k].length).padStart(3), '|', k);
console.log('with dedicated page:', out.filter(o => o.link).length);
console.log('empty bodies:', out.filter(o => !o.body || o.body.length < 40).map(o => o.name));

fs.writeFileSync('mental-models-index.json', JSON.stringify(out, null, 2));
