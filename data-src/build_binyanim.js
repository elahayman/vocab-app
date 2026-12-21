// Generates science/binyanim.js: Hebrew grammar (לשון) practice on the seven binyanim, for Eli's test-prep page.
// Run from the repo root:  node data-src/build_binyanim.js > science/binyanim.js
// Only regular (שלמים) roots, written without niqqud like the rest of the app.
// Output format is the same as science/civics.js: [topic, question, right, [wrong...], explanation].
'use strict';

// ---------- spelling ----------
const SOFIT = { 'כ': 'ך', 'מ': 'ם', 'נ': 'ן', 'פ': 'ף', 'צ': 'ץ' };
const REG = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const fix = (w) => { const a = Array.from(w); return a.map((c, i) => (i === a.length - 1 ? (SOFIT[c] || c) : (REG[c] || c))).join(''); };
const dash = (root) => fix(root.split('').join('')).split('').join('-'); // כ-ת-ב (last letter in final form)

// ---------- the seven binyanim ----------
// Templates: A, B, C = the three root letters. Persons: past/future 1s 2s 3m 3f 1p 3p; present ms fs mp fp.
const B = {
  kal: { name: 'פעל (קל)', short: 'פעל',
    past: { '1s': 'ABCתי', '2s': 'ABCת', '3m': 'ABC', '3f': 'ABCה', '1p': 'ABCנו', '3p': 'ABCו' },
    present: { ms: 'AוBC', fs: 'AוBCת', mp: 'AוBCים', fp: 'AוBCות' },
    future: { '1s': 'אABוC', '2s': 'תABוC', '3m': 'יABוC', '3f': 'תABוC', '1p': 'נABוC', '3p': 'יABCו' },
    pat: { past: 'פעל', present: 'פועל', future: 'יפעול' },
    clue: { past: 'בעבר בבניין פעל אין תחילית: רק שלוש אותיות השורש (ואחריהן סיומת הגוף).',
      present: 'בהווה בבניין פעל יש ו׳ אחרי האות הראשונה של השורש. (זה לא בניין פועל! בבניין פועל יש גם מ׳ בהתחלה.)',
      future: 'בעתיד בבניין פעל יש אות עתיד בהתחלה (א, ת, י, נ) ו׳ לפני האות האחרונה של השורש. בגוף שלישי רבים הו׳ נופלת (יכתבו).' },
    roots: ['כתב', 'שמר', 'שבר', 'זכר', 'גנב', 'חתך', 'סגר', 'רקד', 'קפץ', 'בדק'] },
  nifal: { name: 'נפעל', short: 'נפעל',
    past: { '1s': 'נABCתי', '2s': 'נABCת', '3m': 'נABC', '3f': 'נABCה', '1p': 'נABCנו', '3p': 'נABCו' },
    present: { ms: 'נABC', fs: 'נABCת', mp: 'נABCים', fp: 'נABCות' },
    future: { '1s': 'אABC', '2s': 'תיABC', '3m': 'ייABC', '3f': 'תיABC', '1p': 'ניABC', '3p': 'ייABCו' },
    pat: { past: 'נפעל', present: 'נפעל', future: 'ייפעל' },
    clue: { past: 'בעבר בבניין נפעל יש נ׳ בתחילת המילה.',
      present: 'בהווה בבניין נפעל יש נ׳ בתחילת המילה (בזכר יחיד הצורה זהה לעבר, ולכן מבינים את הזמן מהמשפט).',
      future: 'בעתיד בבניין נפעל יש י׳ אחרי אות העתיד: ייכתב, תיכתב, ניכתב. רק בגוף ראשון יחיד אין י׳: אכתב.' },
    roots: ['כתב', 'שמר', 'שבר', 'סגר', 'גנב', 'חתך', 'בדק'] },
  piel: { name: 'פיעל', short: 'פיעל',
    past: { '1s': 'AיBCתי', '2s': 'AיBCת', '3m': 'AיBC', '3f': 'AיBCה', '1p': 'AיBCנו', '3p': 'AיBCו' },
    present: { ms: 'מABC', fs: 'מABCת', mp: 'מABCים', fp: 'מABCות' },
    future: { '1s': 'אABC', '2s': 'תABC', '3m': 'יABC', '3f': 'תABC', '1p': 'נABC', '3p': 'יABCו' },
    pat: { past: 'פיעל', present: 'מפעל', future: 'יפעל' },
    clue: { past: 'בעבר בבניין פיעל יש י׳ אחרי האות הראשונה של השורש.',
      present: 'בהווה בבניין פיעל יש מ׳ בהתחלה, ובלי ו׳ ובלי י׳ בתוך המילה.',
      future: 'בעתיד בבניין פיעל יש רק אות עתיד ואז שלוש אותיות השורש, בלי ו׳ ובלי י׳ באמצע.' },
    roots: ['דבר', 'סדר', 'שלם', 'כבס', 'קשט', 'בשל', 'לקט'] },
  pual: { name: 'פועל', short: 'פועל', third: true,
    past: { '3m': 'AוBC', '3f': 'AוBCה', '3p': 'AוBCו' },
    present: { ms: 'מAוBC', fs: 'מAוBCת', mp: 'מAוBCים', fp: 'מAוBCות' },
    future: { '3m': 'יAוBC', '3f': 'תAוBC', '3p': 'יAוBCו' },
    pat: { past: 'פועל', present: 'מפועל', future: 'יפועל' },
    clue: { past: 'בעבר בבניין פועל יש ו׳ אחרי האות הראשונה של השורש.',
      present: 'בהווה בבניין פועל יש מ׳ בהתחלה וגם ו׳ אחרי האות הראשונה של השורש.',
      future: 'בעתיד בבניין פועל יש אות עתיד בהתחלה וגם ו׳ אחרי האות הראשונה של השורש.' },
    roots: ['דבר', 'סדר', 'שלם', 'כבס', 'קשט', 'בשל', 'לקט'] },
  hifil: { name: 'הפעיל', short: 'הפעיל',
    past: { '1s': 'הABCתי', '2s': 'הABCת', '3m': 'הABיC', '3f': 'הABיCה', '1p': 'הABCנו', '3p': 'הABיCו' },
    present: { ms: 'מABיC', fs: 'מABיCה', mp: 'מABיCים', fp: 'מABיCות' },
    future: { '1s': 'אABיC', '2s': 'תABיC', '3m': 'יABיC', '3f': 'תABיC', '1p': 'נABיC', '3p': 'יABיCו' },
    pat: { past: 'הפעיל', present: 'מפעיל', future: 'יפעיל' },
    clue: { past: 'בעבר בבניין הפעיל יש ה׳ בהתחלה, ובגוף שלישי יש גם י׳ לפני האות האחרונה של השורש (בגוף ראשון ושני הי׳ נופלת: הדלקתי).',
      present: 'בהווה בבניין הפעיל יש מ׳ בהתחלה וי׳ לפני האות האחרונה של השורש (מדליק, מדליקה).',
      future: 'בעתיד בבניין הפעיל יש אות עתיד בהתחלה וי׳ לפני האות האחרונה של השורש (ידליק).' },
    roots: ['דלק', 'כתב', 'לבש', 'זכר', 'גדל', 'פסק', 'זמן', 'שלם', 'כנס', 'סבר'] },
  hufal: { name: 'הופעל', short: 'הופעל', third: true,
    past: { '3m': 'הוABC', '3f': 'הוABCה', '3p': 'הוABCו' },
    present: { ms: 'מוABC', fs: 'מוABCת', mp: 'מוABCים', fp: 'מוABCות' },
    future: { '3m': 'יוABC', '3f': 'תוABC', '3p': 'יוABCו' },
    pat: { past: 'הופעל', present: 'מופעל', future: 'יופעל' },
    clue: { past: 'בעבר בבניין הופעל יש ה׳ ואחריה ו׳ בתחילת המילה (הוכתב).',
      present: 'בהווה בבניין הופעל יש מ׳ ואחריה ו׳ בתחילת המילה (מוכתב).',
      future: 'בעתיד בבניין הופעל יש אות עתיד ואחריה ו׳ בתחילת המילה (יוכתב).' },
    roots: ['דלק', 'כתב', 'לבש', 'זכר', 'גדל', 'פסק', 'זמן', 'שלם', 'כנס', 'סבר'] },
  hitpael: { name: 'התפעל', short: 'התפעל',
    past: { '1s': 'התABCתי', '2s': 'התABCת', '3m': 'התABC', '3f': 'התABCה', '1p': 'התABCנו', '3p': 'התABCו' },
    present: { ms: 'מתABC', fs: 'מתABCת', mp: 'מתABCים', fp: 'מתABCות' },
    future: { '1s': 'אתABC', '2s': 'תתABC', '3m': 'יתABC', '3f': 'תתABC', '1p': 'נתABC', '3p': 'יתABCו' },
    pat: { past: 'התפעל', present: 'מתפעל', future: 'יתפעל' },
    clue: { past: 'בעבר בבניין התפעל יש "הת" בהתחלה, לפני אותיות השורש.',
      present: 'בהווה בבניין התפעל יש "מת" בהתחלה, לפני אותיות השורש.',
      future: 'בעתיד בבניין התפעל יש אות עתיד ואחריה ת׳, לפני אותיות השורש (יתלבש).' },
    roots: ['לבש', 'רחץ', 'קלח', 'להב', 'נהג', 'רגש', 'קרב', 'גבר', 'כתב'] }
};
const ORDER = ['kal', 'nifal', 'piel', 'pual', 'hifil', 'hufal', 'hitpael'];
const TNAME = { past: 'עבר', present: 'הווה', future: 'עתיד' };
const TENSES = ['past', 'present', 'future'];
const CONFUSE = { kal: ['nifal', 'hifil', 'piel'], nifal: ['kal', 'hitpael', 'hufal'], piel: ['pual', 'hifil', 'hitpael'], pual: ['piel', 'hufal', 'nifal'], hifil: ['hufal', 'piel', 'kal'], hufal: ['hifil', 'pual', 'nifal'], hitpael: ['piel', 'nifal', 'hifil'] };
const PAIR_OF = { kal: 'nifal', nifal: 'kal', piel: 'pual', pual: 'piel', hifil: 'hufal', hufal: 'hifil' };

function form(b, tense, person, root) {
  const t = B[b][tense][person];
  if (!t) return null;
  const r = root.split('');
  return fix(t.replace(/A/g, r[0]).replace(/B/g, r[1]).replace(/C/g, r[2]));
}
const PERSON_LABEL = {
  past: { '1s': 'אני', '2s': 'אתה', '3m': 'הוא', '3f': 'היא', '1p': 'אנחנו', '3p': 'הם' },
  future: { '1s': 'אני', '2s': 'אתה', '3m': 'הוא', '3f': 'היא', '1p': 'אנחנו', '3p': 'הם' },
  present: { ms: 'הוא', fs: 'היא', mp: 'הם', fp: 'הן' }
};
const PERSON_LONG = {
  past: { '1s': 'גוף ראשון יחיד (אני)', '2s': 'גוף שני יחיד (אתה)', '3m': 'גוף שלישי יחיד (הוא)', '3f': 'גוף שלישי יחידה (היא)', '1p': 'גוף ראשון רבים (אנחנו)', '3p': 'גוף שלישי רבים (הם)' },
  future: { '1s': 'גוף ראשון יחיד (אני)', '2s': 'גוף שני יחיד (אתה)', '3m': 'גוף שלישי יחיד (הוא)', '3f': 'גוף שלישי יחידה (היא)', '1p': 'גוף ראשון רבים (אנחנו)', '3p': 'גוף שלישי רבים (הם)' },
  present: { ms: 'זכר יחיד (הוא)', fs: 'נקבה יחידה (היא)', mp: 'זכר רבים (הם)', fp: 'נקבה רבות (הן)' }
};
const withPron = (tense, p, f) => PERSON_LABEL[tense][p] + ' ' + f;
const persons = (b, tense) => Object.keys(B[b][tense]);

// ---------- deterministic pseudo-random ----------
let seed = 20261215;
const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- ambiguity index (same spelling in two binyanim / tenses) ----------
const IDX = {}; // form -> Set("binyan|tense")
for (const b of ORDER) for (const r of B[b].roots) for (const t of TENSES) for (const p of persons(b, t)) {
  const f = form(b, t, p, r); (IDX[f] = IDX[f] || new Set()).add(b + '|' + t);
}
const binsOf = (f) => new Set([...IDX[f]].map((x) => x.split('|')[0]));
const tensesOf = (f) => new Set([...IDX[f]].map((x) => x.split('|')[1]));

// rotate through roots so the same verb does not come back too often
const used = {};
function pickRoot(b, accept) {
  const cands = B[b].roots.filter(accept || (() => true));
  const list = cands.length ? cands : B[b].roots;
  const min = Math.min(...list.map((r) => used[b + r] || 0));
  const r = pick(list.filter((x) => (used[b + x] || 0) === min));
  used[b + r] = (used[b + r] || 0) + 1;
  return r;
}

const Q = [];
const TOPICS = { bin: 'זיהוי בניין', tense: 'זיהוי זמן', conj: 'הטיית שורש', pair: 'פעיל וסביל', sent: 'משפטים', root: 'מציאת שורש', rules: 'כללים והבחנות' };
const add = (topic, text, right, wrong, why, meta) => { Q.push({ q: [topic, text, right, wrong, why], meta }); };

// ---------- 1. which binyan ----------
for (const b of ORDER) for (const t of TENSES) {
  let r, p, f, tries = 0;
  do {
    r = pickRoot(b); p = pick(persons(b, t)); f = form(b, t, p, r); tries++;
  } while (tries < 60 && (binsOf(f).size > 1 || (b === 'nifal' && t !== 'future' && (p === '3m' || p === 'ms'))));
  const others = CONFUSE[b].map((x) => B[x].name);
  const pairNote = PAIR_OF[b] ? (['pual', 'hufal', 'nifal'].includes(b) ? ' הבניין הפעיל המקביל: ' + B[PAIR_OF[b]].short + '.' : ' הבניין הסביל המקביל: ' + B[PAIR_OF[b]].short + '.') : '';
  add('bin', 'באיזה בניין נמצא הפועל «' + f + '»?', B[b].name, others,
    '«' + f + '» הוא ' + TNAME[t] + ' בבניין ' + B[b].name + ' (שורש ' + dash(r) + ', משקל: ' + B[b].pat[t] + '). ' + B[b].clue[t] + pairNote,
    { type: 'bin', b, t });
}

// ---------- 2. which tense ----------
for (const b of ORDER) for (const t of TENSES) {
  let r, p, f, tries = 0;
  do {
    r = pickRoot(b); p = pick(persons(b, t)); f = form(b, t, p, r); tries++;
  } while (tries < 60 && (tensesOf(f).size > 1 || binsOf(f).size > 1));
  const wrong = TENSES.filter((x) => x !== t).map((x) => TNAME[x]);
  add('tense', 'באיזה זמן הפועל «' + withPron(t, p, f) + '»?', TNAME[t], wrong,
    '«' + f + '» הוא בזמן ' + TNAME[t] + '. הוא בבניין ' + B[b].name + ', ושם ' + TNAME[t] + ' נראה כך: ' + B[b].pat[t] + ' (שורש ' + dash(r) + '). ' + B[b].clue[t] + ' (עבר = כבר קרה, הווה = קורה עכשיו, עתיד = יקרה).',
    { type: 'tense', b, t });
}

// ---------- distractor builder for forms ----------
function eqPerson(from, p, to) {
  if (from === 'present' && to !== 'present') return { ms: '3m', fs: '3f', mp: '3p', fp: '3p' }[p];
  if (to === 'present' && from !== 'present') return { '3m': 'ms', '3f': 'fs', '3p': 'mp' }[p] || null;
  return p;
}
function distractors(b, t, p, root, right, n, mode, exclude) {
  const out = []; const seen = new Set([right].concat(exclude || []));
  const push = (f, label) => { if (f && !seen.has(f)) { seen.add(f); out.push({ f, label }); return true; } return false; };
  // A: same tense and person, a different binyan
  const A = shuf(CONFUSE[b].concat(ORDER.filter((x) => x !== b && !CONFUSE[b].includes(x)))).filter((x) => B[x][t][p] && !(x === 'hitpael' && /[שסצזדטת]/.test(root[0])));
  // B: same binyan, a different tense
  const Bt = shuf(TENSES.filter((x) => x !== t)).map((t2) => [t2, eqPerson(t, p, t2)]).filter((z) => z[1] && B[b][z[0]][z[1]]);
  // C: same binyan and tense, a different person
  const C = shuf(persons(b, t).filter((x) => x !== p));
  const order = mode === 'pair' ? ['A', 'B', 'A', 'C'] : ['A', 'B', 'C', 'A', 'B', 'C'];
  let ia = 0, ib = 0, ic = 0;
  for (const k of order) {
    if (out.length >= n) break;
    if (k === 'A' && ia < A.length) { const x = A[ia++]; push(form(x, t, p, root), 'בבניין ' + B[x].name + ' (' + TNAME[t] + ')'); }
    if (k === 'B' && ib < Bt.length) { const z = Bt[ib++]; push(form(b, z[0], z[1], root), 'אותו בניין, אבל בזמן ' + TNAME[z[0]]); }
    if (k === 'C' && ic < C.length) { const x = C[ic++]; push(form(b, t, x, root), 'אותו בניין וזמן, אבל גוף אחר (' + PERSON_LABEL[t][x] + ')'); }
  }
  while (out.length < n && ia < A.length) { const x = A[ia++]; push(form(x, t, p, root), 'בבניין ' + B[x].name + ' (' + TNAME[t] + ')'); }
  while (out.length < n && ic < C.length) { const x = C[ic++]; push(form(b, t, x, root), 'אותו בניין וזמן, אבל גוף אחר (' + PERSON_LABEL[t][x] + ')'); }
  return out.slice(0, n);
}
const notes = (ds) => ' לא מתאימות: ' + ds.map((d) => '«' + d.f + '» ' + d.label).join('; ') + '.';

// ---------- 3. conjugate a root ----------
for (const b of ORDER) for (const t of TENSES) {
  const r = pickRoot(b);
  const ps = persons(b, t).filter((x) => !(b === 'nifal' && t === 'future' && x === '1s'));
  const p = pick(ps);
  const f = form(b, t, p, r);
  const ds = distractors(b, t, p, r, f, 3, 'conj');
  const tdesc = t === 'present' ? 'בהווה, ' + PERSON_LONG[t][p] : 'ב' + TNAME[t] + ', ' + PERSON_LONG[t][p];
  add('conj', 'הטו את השורש ' + dash(r) + ' בבניין ' + B[b].name + ' ' + tdesc + '. מהי הצורה הנכונה?', f, ds.map((d) => d.f),
    'הצורה הנכונה «' + f + '»: בניין ' + B[b].name + ', משקל ' + B[b].pat[t] + '. ' + B[b].clue[t] + notes(ds),
    { type: 'conj', b, t });
}
// a second conjugation question per binyan (different tense each, so the pool is balanced)
ORDER.forEach((b, i) => {
  const t = TENSES[(i + 1) % 3];
  const r = pickRoot(b);
  const ps = persons(b, t).filter((x) => !(b === 'nifal' && t === 'future' && x === '1s'));
  const p = pick(ps);
  const f = form(b, t, p, r);
  const ds = distractors(b, t, p, r, f, 3, 'conj');
  const tdesc = t === 'present' ? 'בהווה, ' + PERSON_LONG[t][p] : 'ב' + TNAME[t] + ', ' + PERSON_LONG[t][p];
  add('conj', 'איזו צורה נכונה? שורש ' + dash(r) + ', בניין ' + B[b].name + ' ' + tdesc + '.', f, ds.map((d) => d.f),
    'הצורה הנכונה «' + f + '»: בניין ' + B[b].name + ', משקל ' + B[b].pat[t] + '. ' + B[b].clue[t] + notes(ds),
    { type: 'conj2', b, t });
});

// ---------- 4. find the root ----------
const ROOT_SPECS = [
  ['hitpael', 'past', '1p', 'לבש'], ['hifil', 'past', '3f', 'דלק'], ['nifal', 'present', 'mp', 'שמר'], ['piel', 'present', 'fs', 'סדר'],
  ['pual', 'future', '3p', 'כבס'], ['hufal', 'past', '3p', 'זמן'], ['kal', 'future', '3p', 'שמר'], ['kal', 'present', 'fp', 'קפץ'],
  ['hitpael', 'present', 'mp', 'רגש'], ['hifil', 'future', '1p', 'זכר']
];
for (const [b, t, p, r] of ROOT_SPECS) {
  const f = form(b, t, p, r);
  const tpl = B[b][t][p];
  const noise = []; for (const c of tpl) if (!'ABC'.includes(c) && !noise.includes(REG[c] || c)) noise.push(REG[c] || c);
  const rr = r.split(''); const cand = [];
  for (let pos = 0; pos < 3; pos++) for (const n of noise) if (n !== rr[pos]) { const x = rr.slice(); x[pos] = n; cand.push(x.join('')); }
  const ds = shuf(Array.from(new Set(cand))).slice(0, 3);
  const nz = noise.map((x) => (x === 'ם' ? 'ם' : x)).join(', ');
  add('root', 'מהו השורש של הפועל «' + f + '»?', dash(r), ds.map(dash),
    'כדי למצוא שורש מורידים את אותיות הבניין, הזמן והגוף (כאן: ' + nz + ') ונשארות שלוש אותיות השורש: ' + dash(r) + '. הפועל «' + f + '» הוא בבניין ' + B[b].name + ' (' + TNAME[t] + '). כדאי לבדוק גם בגוף אחר או בבניין אחר: האותיות של השורש נשארות.',
    { type: 'root', b, t });
}

// ---------- 5. active <-> passive pairs ----------
const PAIR_SPECS = [
  // [active binyan, tense, person (of the active form), root, direction]
  ['kal', 'past', '3p', 'שבר', 'toPassive'], ['kal', 'present', 'fs', 'סגר', 'toPassive'], ['kal', 'future', '3m', 'כתב', 'toPassive'],
  ['piel', 'past', '3m', 'בשל', 'toPassive'], ['piel', 'present', 'mp', 'כבס', 'toPassive'], ['piel', 'future', '3f', 'קשט', 'toPassive'],
  ['hifil', 'past', '3p', 'דלק', 'toPassive'], ['hifil', 'present', 'ms', 'זמן', 'toPassive'], ['hifil', 'future', '3m', 'שלם', 'toPassive'],
  ['kal', 'future', '3p', 'בדק', 'toActive'], ['piel', 'past', '3f', 'סדר', 'toActive'], ['hifil', 'present', 'fp', 'כנס', 'toActive']
];
for (const [ab, t, ap, r, dir] of PAIR_SPECS) {
  const pb = PAIR_OF[ab];
  const af = form(ab, t, ap, r), pf = form(pb, t, ap, r);
  const [fromB, toB, fromF, toF] = dir === 'toPassive' ? [ab, pb, af, pf] : [pb, ab, pf, af];
  const ds = distractors(toB, t, ap, r, toF, 3, 'pair', [fromF]);
  const kind = dir === 'toPassive' ? 'הסביל' : 'הפעיל';
  add('pair', 'הפועל «' + fromF + '» הוא בבניין ' + B[fromB].name + '. מהו הפועל ' + kind + ' המקביל (בניין ' + B[toB].name + ') באותו זמן ובאותו גוף?', toF, ds.map((d) => d.f),
    'זוגות פעיל–סביל: פעל–נפעל, פיעל–פועל, הפעיל–הופעל. ' + B[fromB].name + ' ← ' + B[toB].name + ': «' + fromF + '» ← «' + toF + '» (שורש ' + dash(r) + ', ' + TNAME[t] + '). משקל ' + B[toB].name + ': ' + B[toB].pat[t] + '. ' + B[toB].clue[t] + notes(ds),
    { type: 'pair', b: toB, t });
}

// ---------- 6. sentences (hand written; every wrong option was checked to be wrong in the sentence) ----------
// [binyan, tense, sentence, right, [wrong], explanation]
const SENT = [
  ['kal', 'past', 'אתמול הילד ___ מכתב לסבתא.', 'כתב', ['כותב', 'יכתוב', 'נכתב'],
    'המילה «אתמול» מראה עבר. «כתב» הוא פעל בעבר: בלי תחילית. «נכתב» הוא נפעל (סביל), ולא מתאים כי הילד הוא שכתב.'],
  ['kal', 'present', 'עכשיו הכלב שלנו ___ מעל הגדר.', 'קופץ', ['קפץ', 'יקפוץ', 'קופצים'],
    'המילה «עכשיו» מראה הווה, והכלב הוא יחיד. «קופץ» הוא פעל בהווה (פועל, עם ו׳ אחרי האות הראשונה). «קופצים» הוא רבים, ו«קפץ» הוא עבר.'],
  ['kal', 'future', 'מחר אנחנו ___ את הדלת לפני שנצא.', 'נסגור', ['סגרנו', 'ייסגר', 'יסגרו'],
    'המילה «מחר» מראה עתיד, והנושא «אנחנו». «נסגור» הוא פעל בעתיד, גוף ראשון רבים (נ׳ + ו׳ לפני האות האחרונה). «יסגרו» הוא גוף שלישי, ו«ייסגר» הוא נפעל (הדלת היא שנסגרת).'],
  ['nifal', 'past', 'אתמול הזכוכית ___ בחדר הכושר.', 'נשברה', ['שוברת', 'שברה', 'תישבר'],
    'הזכוכית לא עשתה את הפעולה בעצמה, אלא משהו קרה לה, לכן זה נפעל: «נשברה» (נ׳ בהתחלה, עבר, נקבה). «שברה» היא פעל ומתאימה למי שמבצע את השבירה.'],
  ['nifal', 'present', 'עכשיו הדלת ___ לאט.', 'נסגרת', ['נסגרה', 'תיסגר', 'סוגרת'],
    'המילה «עכשיו» מראה הווה. הדלת נסגרת מעצמה (נפעל), ובנקבה הווה מוסיפים ת׳: «נסגרת». «נסגרה» היא עבר ו«תיסגר» היא עתיד.'],
  ['nifal', 'future', 'מחר המבחנים ___ על ידי המורה.', 'ייבדקו', ['נבדקו', 'בודקים', 'ייבדק'],
    'המילה «מחר» מראה עתיד, והמבחנים הם הנבדקים (סביל). בנפעל בעתיד יש י׳ אחרי אות העתיד, ובגוף שלישי רבים סיומת ו׳: «ייבדקו». «ייבדק» הוא יחיד, והמבחנים רבים.'],
  ['piel', 'past', 'בשבוע שעבר המורה ___ איתנו על ההיסטוריה.', 'דיברה', ['מדברת', 'תדבר', 'דוברה'],
    '«בשבוע שעבר» מראה עבר. «דיברה» היא פיעל בעבר, נקבה (י׳ אחרי האות הראשונה). «דוברה» היא פועל (סביל), ולא מתאימה כי המורה היא שדיברה.'],
  ['piel', 'present', 'עכשיו דנה ___ את הצעצועים בארגז.', 'מסדרת', ['סידרה', 'תסדר', 'מסודרת'],
    'המילה «עכשיו» מראה הווה. «מסדרת» היא פיעל בהווה (מ׳ בהתחלה). «מסודרת» היא פועל (סביל), ולא מתאימה כי דנה עושה את הפעולה.'],
  ['piel', 'future', 'מחר אני ___ את החדר לפני שהאורחים יגיעו.', 'אסדר', ['סידרתי', 'אסודר', 'נסדר'],
    '«מחר» מראה עתיד, והנושא «אני». «אסדר» היא פיעל בעתיד (א׳ ואז שלוש אותיות השורש). «אסודר» היא פועל (סביל), ו«נסדר» היא גוף ראשון רבים.'],
  ['pual', 'past', 'הכביסה ___ אתמול ותלו אותה על החבל.', 'כובסה', ['כיבסה', 'מכובסת', 'תכובס'],
    'הכביסה לא כיבסה את עצמה: מישהו כיבס אותה, ולכן זה פועל (סביל), עם ו׳ אחרי האות הראשונה: «כובסה». «כיבסה» היא פיעל (הפעיל).'],
  ['pual', 'present', 'הספרים ___ כרגע בארון לפי סדר א״ב.', 'מסודרים', ['מסדרים', 'סודרו', 'יסודרו'],
    'הספרים הם אלה שמסדרים אותם (סביל), לכן פועל בהווה: מ׳ בהתחלה וגם ו׳ אחרי האות הראשונה, ובזכר רבים סיומת ים. «מסדרים» היא פיעל, כלומר הספרים היו עושים את הפעולה.'],
  ['pual', 'future', 'מחר התשלום ___ בבנק.', 'ישולם', ['שולם', 'ישלם', 'ישולמו'],
    '«מחר» מראה עתיד. התשלום לא משלם בעצמו, אלא משלמים אותו (סביל). «ישולם» הוא פועל בעתיד: אות עתיד וגם ו׳ אחרי האות הראשונה. «שולם» הוא עבר, «ישלם» הוא פיעל (הפעיל), ו«ישולמו» הוא רבים.'],
  ['hifil', 'past', 'אתמול אמא ___ את הנרות לכבוד שבת.', 'הדליקה', ['הודלקה', 'מדליקה', 'תדליק'],
    '«אתמול» מראה עבר. «הדליקה» היא הפעיל בעבר (ה׳ בהתחלה וי׳ לפני האות האחרונה). «הודלקה» היא הופעל (סביל): הנרות הם שהודלקו, לא אמא.'],
  ['hifil', 'present', 'כרגע המורה ___ לתלמידים את החומר.', 'מסבירה', ['הסבירה', 'מוסברת', 'תסביר'],
    'המילה «כרגע» מראה הווה. «מסבירה» היא הפעיל בהווה, נקבה (מ׳ בהתחלה, י׳ לפני האות האחרונה וסיומת ה). «מוסברת» היא הופעל (סביל), ולא מתאימה כי המורה מסבירה.'],
  ['hifil', 'future', 'מחר אני ___ את החברים שלי לחגיגה.', 'אזמין', ['הזמנתי', 'אוזמן', 'נזמין'],
    '«מחר» מראה עתיד, והנושא «אני». «אזמין» היא הפעיל בעתיד (א׳ בהתחלה וי׳ לפני האות האחרונה). «אוזמן» היא הופעל (סביל), ו«נזמין» היא גוף ראשון רבים.'],
  ['hufal', 'past', 'הצעצועים ___ לארגז אתמול.', 'הוכנסו', ['הכניסו', 'מוכנסים', 'יוכנסו'],
    'הצעצועים הם אלה שהכניסו אותם (סביל), ולכן הופעל בעבר: ה׳ ואחריה ו׳ בהתחלה, וסיומת ו׳ ברבים: «הוכנסו». «הכניסו» היא הפעיל, כלומר הצעצועים היו עושים את הפעולה.'],
  ['hufal', 'present', 'כרגע המשחק ___ בגלל הגשם.', 'מופסק', ['הופסק', 'יופסק', 'מפסיקים'],
    '«כרגע» מראה הווה, והמשחק הוא זה שמפסיקים אותו (סביל). «מופסק» הוא הופעל בהווה: מ׳ ואחריה ו׳ בהתחלה. «הופסק» הוא עבר ו«יופסק» הוא עתיד.'],
  ['hufal', 'future', 'מחר הפרויקט ___ ויועבר למורה.', 'יושלם', ['הושלם', 'ישלים', 'תושלם'],
    '«מחר» מראה עתיד. הפרויקט לא משלים בעצמו, אלא משלימים אותו (סביל). «יושלם» הוא הופעל בעתיד: אות עתיד ואחריה ו׳. «ישלים» הוא הפעיל, «הושלם» הוא עבר, ו«תושלם» היא צורה של נקבה.'],
  ['hitpael', 'past', 'בבוקר הילד ___ מהר ויצא לבית הספר.', 'התלבש', ['הלביש', 'מתלבש', 'יתלבש'],
    '«בבוקר» ו«יצא» מראים עבר. «התלבש» הוא התפעל בעבר (הת בהתחלה), והילד לבש בגדים לעצמו. «הלביש» הוא הפעיל: מלבישים מישהו אחר.'],
  ['hitpael', 'present', 'אחרי האימון כל השחקנים ___ במקלחת.', 'מתקלחים', ['התקלחו', 'יתקלחו', 'מקלחים'],
    'התפעל בהווה: «מת» בהתחלה וסיומת ים בזכר רבים. השחקנים מקלחים את עצמם, לכן התפעל. «מקלחים» היא פיעל, כלומר מקלחים מישהו אחר.'],
  ['hitpael', 'future', 'בשבוע הבא אנחנו ___ מאוד לקראת הטיול.', 'נתרגש', ['התרגשנו', 'יתרגשו', 'אתרגש'],
    '«בשבוע הבא» מראה עתיד, והנושא «אנחנו». «נתרגש» הוא התפעל בעתיד: נ׳ בהתחלה ואחריה ת׳ לפני השורש. «אתרגש» היא גוף ראשון יחיד, «יתרגשו» היא גוף שלישי, ו«התרגשנו» היא עבר.'],
  // active -> passive conversions
  ['nifal', 'past', 'הפועלים סגרו את הדרך. ← הדרך ___ על ידי הפועלים.', 'נסגרה', ['סגרה', 'נסגרו', 'תיסגר'],
    'כשהופכים משפט פעיל לסביל, הנושא הופך למי שמקבל את הפעולה. סגרו (פעל) ← נסגרה (נפעל). הדרך היא יחידה נקבה, ולכן «נסגרה» ולא «נסגרו».'],
  ['pual', 'past', 'המורה סידרה את הכיתה. ← הכיתה ___ על ידי המורה.', 'סודרה', ['סידרה', 'תסודר', 'סודרו'],
    'סידרה (פיעל) ← סודרה (פועל): הי׳ הופכת לו׳. הכיתה היא נקבה יחידה בעבר, לכן «סודרה».'],
  ['hufal', 'past', 'הנהג הדליק את האורות. ← האורות ___ על ידי הנהג.', 'הודלקו', ['הדליקו', 'יודלקו', 'הודלק'],
    'הדליק (הפעיל) ← הודלק (הופעל): במקום י׳ יש ו׳ אחרי ה׳. האורות הם רבים, ולכן «הודלקו».'],
  // same root, different meaning
  ['hifil', 'past', 'הילד ___ את אחותו הקטנה בבגדים חמים.', 'הלביש', ['לבש', 'התלבש', 'הולבש'],
    'הילד לבש בגדים על מישהי אחרת, לכן הפעיל: «הלביש». «התלבש» אומר שהוא לבש בגדים לעצמו. «לבש» (פעל) הוא כשלובשים בגד, ו«הולבש» הוא סביל.']
];
for (const [b, t, s, right, wrong, why] of SENT) add('sent', 'בחרו את הצורה הנכונה: ' + s, right, wrong, why, { type: 'sent', b, t });

// ---------- 7. rules and distinctions ----------
add('rules', 'איזה בניין הוא הבניין הסביל של פיעל?', 'פועל', ['נפעל', 'הופעל', 'התפעל'],
  'שלושה זוגות של פעיל וסביל: פעל–נפעל, פיעל–פועל, הפעיל–הופעל. למשל: סידר (פיעל) ← סודר (פועל).', { type: 'rules' });
add('rules', 'איזה בניין הוא הבניין הסביל של הפעיל?', 'הופעל', ['פועל', 'נפעל', 'התפעל'],
  'הפעיל–הופעל. למשל: הדליק ← הודלק. בשניהם יש ה׳ בהתחלה בעבר, ובסביל יש ו׳ במקום י׳.', { type: 'rules' });
add('rules', 'איזה בניין הוא בדרך כלל הבניין הסביל של פעל (קל)?', 'נפעל', ['פועל', 'הופעל', 'התפעל'],
  'פעל–נפעל: שבר ← נשבר, כתב ← נכתב. (לנפעל יש לפעמים גם משמעות אחרת, כמו נכנס או נפל, אבל בזוג פעיל–סביל הוא הסביל של פעל.)', { type: 'rules' });
add('rules', 'איזה זוג הוא זוג של פעיל וסביל?', 'הפעיל – הופעל', ['פיעל – הפעיל', 'פעל – התפעל', 'נפעל – פועל'],
  'שלושת הזוגות: פעל–נפעל, פיעל–פועל, הפעיל–הופעל. התפעל לא שייך לזוג כזה, והוא מתאר פעולה שהעושה עושה לעצמו (התלבש, התרחץ).', { type: 'rules' });
add('rules', 'אילו שלושה בניינים הם סבילים (משהו קורה לנושא, והוא לא עושה את הפעולה)?', 'נפעל, פועל, הופעל', ['פעל, פיעל, הפעיל', 'פעל, פועל, התפעל', 'נפעל, התפעל, הופעל'],
  'הסבילים: נפעל (נשבר), פועל (סודר), הופעל (הודלק). הפעילים: פעל, פיעל, הפעיל. התפעל הוא בניין נוסף שבו הנושא עושה את הפעולה לעצמו.', { type: 'rules' });
add('rules', 'מה מאפיין את הבניין התפעל?', 'הת בהתחלה בעבר ומת בהתחלה בהווה, ולרוב העושה עושה את הפעולה לעצמו', ['ו׳ אחרי האות הראשונה של השורש בעבר ובהווה', 'י׳ לפני האות האחרונה של השורש בעבר ובהווה', 'נ׳ בהתחלה בעבר ובהווה'],
  'התפעל: התלבש, מתלבש, יתלבש. יש בו ת׳ אחרי ה׳ או מ׳ בתחילת המילה. הרבה פעמים העושה עושה את הפעולה לעצמו (התלבש, התרחץ, התקלח).', { type: 'rules' });
add('rules', 'מה ההבדל בין «למד» לבין «לימד»?', 'למד (פעל): מי שלומד. לימד (פיעל): מי שמלמד אחרים', ['שניהם בבניין פעל ויש להם אותה משמעות', 'למד (פיעל): מי שמלמד. לימד (פעל): מי שלומד', 'למד הוא עבר ולימד הוא הווה'],
  'אותו שורש ל-מ-ד בשני בניינים ושתי משמעויות: התלמיד למד (פעל), והמורה לימד (פיעל). הבניין משנה את המשמעות, ולא רק את הזמן.', { type: 'rules' });
add('rules', 'מה המשותף ל«כתב», «נכתב», «הכתיב», «הוכתב» ו«התכתב»?', 'כולם מהשורש כ-ת-ב, בבניינים שונים', ['כולם באותו בניין, בזמנים שונים', 'כולם בבניין פעל', 'אין להם שורש משותף'],
  'כתב (פעל), נכתב (נפעל), הכתיב (הפעיל), הוכתב (הופעל), התכתב (התפעל): כולם בזמן עבר ומאותו שורש כ-ת-ב, אבל בבניינים שונים, ולכן המשמעות שונה.', { type: 'rules' });

// ---------- output ----------
const lit = (x) => JSON.stringify(x);
let out = '// Hebrew grammar (לשון) test prep for Eli: the seven binyanim, each in past, present and future, including the active/passive pairs.\n';
out += '// Generated by data-src/build_binyanim.js (regular roots only, no niqqud). Each item: [topic, question, correct answer, [wrong answers], explanation].\n';
out += 'window.SUBJECTS = window.SUBJECTS || {};\nwindow.SUBJECTS.binyanim = {\n  title: \'לשון\',\n  emoji: \'📖\',\n  key: \'binyanim\',\n  topics: ' + JSON.stringify(TOPICS, null, 4).replace(/\n/g, '\n  ') + ',\n  questions: [\n';
const rows = Q.map((x) => '  ' + lit(x.q));
out += rows.join(',\n') + '\n  ]\n};\n';

// ---------- self-checks (go to stderr) ----------
const err = [];
const seenQ = new Set();
for (const { q } of Q) {
  const [topic, text, right, wrong] = q;
  if (!TOPICS[topic]) err.push('bad topic ' + text);
  if (seenQ.has(text)) err.push('duplicate question ' + text); seenQ.add(text);
  const all = [right].concat(wrong);
  if (new Set(all).size !== all.length) err.push('duplicate options: ' + text + ' / ' + all.join(' | '));
  if (wrong.length < 2) err.push('too few wrong: ' + text);
  for (const o of all) if (/[ךםןףץ][^\s\-.,;:)«»׳"]/.test(o.replace(/ [^ ]*$/, '')) && !/ /.test(o)) err.push('final letter inside word: ' + o);
}
const cov = {};
for (const { meta } of Q) if (meta && meta.b && meta.t) { const k = meta.b + '|' + meta.t; cov[k] = (cov[k] || 0) + 1; }
for (const b of ORDER) for (const t of TENSES) if (!cov[b + '|' + t]) err.push('no coverage ' + b + ' ' + t);
process.stderr.write('questions: ' + Q.length + '\n');
const byTopic = {}; for (const { q } of Q) byTopic[q[0]] = (byTopic[q[0]] || 0) + 1;
process.stderr.write('by topic: ' + JSON.stringify(byTopic) + '\n');
process.stderr.write('coverage binyan|tense: ' + JSON.stringify(cov) + '\n');
process.stderr.write(err.length ? 'PROBLEMS:\n' + err.join('\n') + '\n' : 'self-checks OK\n');
if (process.env.AUDIT) {
  for (const b of ORDER) for (const r of B[b].roots) {
    process.stderr.write(B[b].name + ' ' + dash(r) + ': ' + TENSES.map((t) => t + ' [' + persons(b, t).map((p) => form(b, t, p, r)).join(' ') + ']').join(' ; ') + '\n');
  }
}
process.stdout.write(out);
