const a=[...require('./digestive_q1.js'),...require('./digestive_q2.js'),...require('./digestive_q3.js')];
const topics={role:'תפקיד ותהליכים עיקריים',map:'מבנה וסדר האיברים',mouth:'הפה',eso:'הוושט',stomach:'הקיבה',duo:'תריסריון, כבד, מרה ולבלב',small:'המעי הדק',large:'מעי גס ופי הטבעת',table:'טבלת סיכום והתאמות'};
for (const q of a) if(!topics[q[0]]) throw new Error('topic '+q[0]);
let out=`// Science test prep for Eli: the digestive system (מערכת העיכול), from the 20-slide class presentation.\n// Covers: the role of the system, mechanical vs chemical breakdown, every organ and its structure-function\n// adaptation, the order of the organs, and the summary table (slides 19-20).\n// Each item: [topic, question, correct answer, [wrong answers], explanation].\n// Ordering item: [topic, question, [steps in the right order], null, explanation].\n// Answer options are kept of similar length, so the longest option is not a hint.\nwindow.SUBJECTS = window.SUBJECTS || {};\nwindow.SUBJECTS.digestive = {\n  title: 'מערכת העיכול',\n  emoji: '🍽️',\n  key: 'digestive',\n  kid: 'eli',\n  topics: ${JSON.stringify(topics,null,4).replace(/\n/g,'\n  ')},\n  questions: [\n`;
let cur=null;
for (const q of a){ if(q[0]!==cur){cur=q[0]; out+=`  // ---- ${topics[cur]} ----\n`;} out+='  '+JSON.stringify(q)+',\n'; }
out+='  ]\n};\n';
process.stdout.write(out);
