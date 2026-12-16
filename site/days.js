// Puzzle content. Safe to deploy: answers and reveals are only stored encrypted (enc).
const SLOTS = 23; // words in the hidden sentence

// Day 1 data. enc = reveal encrypted with the answer (PBKDF2-SHA256 150k + AES-GCM).
const face = `<circle cx="-5" cy="63" r="1.6" fill="#2a1a12"/><circle cx="5" cy="63" r="1.6" fill="#2a1a12"/><path d="M-4 69 q4 4 8 0" stroke="#a5554c" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
const lab = t => t?`<text x="0" y="148" text-anchor="middle" font-size="12" fill="currentColor" font-family="Atkinson Hyperlegible">${t}</text>`:'';
const roses = `<g transform="translate(16,96)"><path d="M0 0 l-6 22 M0 0 v22 M0 0 l6 22" stroke="#3d7a3a" stroke-width="2"/><circle cx="-5" cy="-2" r="5" fill="#c8102e"/><circle cx="5" cy="-2" r="5" fill="#c8102e"/><circle cx="0" cy="-8" r="5" fill="#e0213f"/></g>`;
// Her: long dark-brown hair, glasses pushed up on her head, silver hoops, grey sweater.
const herFig = (x, o) => `<g transform="translate(${x},0)">
 <path d="M-19 62 q0-28 19-28 q19 0 19 28 v48 q-19 7 -38 0z" fill="#4a2c1d"/>
 <path d="M-21 130 q0-50 21-50 q21 0 21 50z" fill="#55565e"/>
 <path d="M-19 66 v44 q5 5 9 0 v-40z M19 66 v44 q-5 5 -9 0 v-40z" fill="#4a2c1d"/>
 <circle cx="0" cy="62" r="15" fill="#f6d3c2"/>
 <path d="M-16 64 q-2-26 16-26 q17 0 16 24 q-8-13-19-12 q-9 1 -13 14z" fill="#4a2c1d"/>
 <g fill="none" stroke="#1d1d24" stroke-width="2.2"><rect x="-14" y="37" width="12" height="8" rx="3" fill="#fff" fill-opacity=".25"/><rect x="2" y="37" width="12" height="8" rx="3" fill="#fff" fill-opacity=".25"/><path d="M-2 41h4"/></g>
 ${face}
 ${o.roses?roses:''}${lab(o.label)}
</g>`;
// Pau: messy wavy brown hair, short beard, grey-beige polo.
const pauFig = (x, o) => `<g transform="translate(${x},0)">
 <path d="M-20 130 q0-50 20-50 q20 0 20 50z" fill="#b8ada2"/>
 <circle cx="0" cy="62" r="16" fill="#f0c4a8"/>
 <path d="M-15 63 q0 19 15 19 q15 0 15 -19 q-2 8 -6 9 q-4 -5 -9 -2 q-5 -3 -9 2 q-4 -1 -6 -9z" fill="#6b4a32" opacity=".85"/>
 <g fill="#6b4a32"><circle cx="-13" cy="52" r="7"/><circle cx="-7" cy="45" r="8"/><circle cx="2" cy="43" r="8"/><circle cx="11" cy="46" r="8"/><circle cx="15" cy="54" r="6"/><circle cx="-16" cy="59" r="4"/><circle cx="6" cy="38" r="5"/></g>
 <circle cx="-5" cy="63" r="1.6" fill="#2a1a12"/><circle cx="5" cy="63" r="1.6" fill="#2a1a12"/>
 <path d="M-4 72 q4 3 8 0" stroke="#e7a99a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 ${lab(o.label)}
</g>`;
const fig = (x, o={}) => o.her ? herFig(x, o) : o.pau ? pauFig(x, o) : `<g transform="translate(${x},0)">
 <circle cx="0" cy="62" r="16" fill="${o.skin||'#f2c7a5'}"/>
 <path d="M-16 58 q2-20 16-20 q14 0 16 20 q-8-8-16-8 q-8 0-16 8z" fill="${o.hair||'#2a1a12'}"/>
 ${face}
 <path d="M-20 130 q0-50 20-50 q20 0 20 50z" fill="${o.shirt||'#5fe0bf'}"/>
 ${lab(o.label)}
</g>`;
const svg = (inner) => `<svg class="scene" viewBox="0 0 320 160" role="img" font-family="Atkinson Hyperlegible, sans-serif" style="color:var(--ink)">${inner}</svg>`;
const heart = (x,y,s=1,c='#ff7a9c') => `<path transform="translate(${x},${y}) scale(${s})" d="M0 6 C-6 -2 -14 2 -10 9 L0 18 L10 9 C14 2 6 -2 0 6Z" fill="${c}"/>`;
const PAU = {pau:true,label:'Pau'}, HER = {her:true,label:'the linguist'};

const PUZZLES = {};
PUZZLES[16] = {
 wrong:'Not quite. Check your attachments.',
 intro:`Each drawing shows <b>one</b> reading of its sentence. For each, pick the structure that gives that reading. Write the letters of your four picks, in order.`,
 items:[
  {scene:svg(fig(120,PAU)+fig(178,{...HER,roses:true})+heart(150,30,1.3)), s:'Pau kissed the linguist with the glasses.',
   o:[['G','Pau [VP [VP kissed [DP the linguist]] [PP with the glasses]]'],['K','Pau [VP kissed [DP the linguist [PP with the glasses]]]']]},
  {scene:svg(`<rect x="8" y="10" width="140" height="140" rx="10" fill="#7d8cff" opacity=".18"/><text x="78" y="30" text-anchor="middle" font-size="13" fill="currentColor">Leipzig</text>
   <rect x="172" y="10" width="140" height="140" rx="10" fill="#ffc94d" opacity=".28"/><text x="242" y="30" text-anchor="middle" font-size="13" fill="currentColor">Spain</text><circle cx="290" cy="40" r="10" fill="#ffc94d"/>`
   +fig(52,PAU)+fig(104,HER).replace('the linguist','linguist')+fig(242,{label:'the friend',hair:'#222',shirt:'#ff7a9c'})+`<rect x="62" y="95" width="10" height="16" rx="2" fill="#222"/><path d="M80 90 q80-40 140-10" stroke="currentColor" stroke-dasharray="4 4" fill="none"/>`),
   s:'Pau texted the friend of the linguist who lives in Spain.',
   o:[['A','Pau texted [DP the friend [PP of [DP the linguist [CP who lives in Spain]]]]'],['I','Pau texted [DP [DP the friend [PP of the linguist]] [CP who lives in Spain]]']]},
  {scene:svg(`<g transform="translate(40,50)"><rect width="26" height="80" fill="#8b6b4a"/><rect x="28" y="6" width="22" height="74" fill="#6e5238"/><rect x="52" y="2" width="24" height="78" fill="#9a7a55"/><text x="38" y="100" text-anchor="middle" font-size="12" fill="currentColor">old books</text></g>
   <g transform="translate(200,50)"><circle cx="40" cy="40" r="38" fill="#151515"/><circle cx="40" cy="40" r="12" fill="#ff7a9c"/><circle cx="40" cy="40" r="2" fill="#fff"/><path d="M78 0 l6 -10 l4 10 l10 2 l-9 5" fill="#ffc94d"/><text x="40" y="100" text-anchor="middle" font-size="12" fill="currentColor">brand-new record</text></g>`),
   s:'Pau bought old books and records.',
   o:[['S','Pau bought [DP [DP old books] and [DP records]]'],['E','Pau bought [DP old [NP books and records]]']]},
  {scene:svg(`${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>`<rect x="${10+i*44}" y="14" width="40" height="40" rx="6" fill="${i==0?'#7d8cff':i==6?'#ff7a9c':'#bbb'}" opacity="${i==0||i==6?.4:.18}"/><text x="${30+i*44}" y="39" text-anchor="middle" font-size="12" fill="currentColor">${d}</text>`).join('')}
   ${heart(294,62,1.2)}<path d="M14 64 h34 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-20 l-8 8 v-8 h-6 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#7d8cff" opacity=".6"/><text x="20" y="120" font-size="13" fill="currentColor">Monday: Pau says it.</text><text x="20" y="140" font-size="13" fill="currentColor">Sunday: the kiss happens.</text>`),
   s:'Pau said on Sunday he would kiss her.',
   o:[['R','Pau [VP said [PP on Sunday] [CP he would kiss her]]'],['S','Pau said [CP [PP on Sunday] he would kiss her]']]}
 ],
 hints:['Each drawing fixes one reading. Ask what the PP, relative clause or adjective has to be a sister of to mean that.','Four letters. Something you might get today.'],
 enc:{salt:"UxfU0Eg0jy8vt8Gb9DzH3A==",iv:"KGXCee80i1FGpZul",ct:"z+nhHhDHd7wP3nK6rN7GBj96ILSY+i5G5D0UMjmFmxJfYuPtcf/IgDPWgeqD53XMebjKkyOEZGcym8n7ajCK2wGozi/cXvmJreUjkgXNCQQXd8ejImC+OjQnzuD7ZbqsGfdOLOhK9YTiXyvSBjWPvtNG7dy+80BXFwdY2qDMZ0BgSuBNYYM="}
};

// [day, badge, puzzle type]
const DAYS = [
 [16,'','Attachment ambiguity'],[17,'','Binding'],[18,'','Rosetta Stone morphology'],[19,'Weekend','Garden paths'],
 [20,'Weekend','Phonology'],[21,'Solstice','Ellipsis'],[22,'','Islands'],[23,'','Quantifier scope'],
 [24,'Heiligabend','Feature checking'],[25,'Christmas','Reverse tree'],[26,"St. Stephen's",'Reconstruction'],[27,'Weekend','Semantic composition'],
 [28,'Inocentes','Prank puzzle'],[29,'','Spectrogram'],[30,'','Syntax typology'],[31,'Silvester','12 grapes']
];
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// Placeholder mock-ups for days not yet written.
const MOCK = {
 17:`<p>Coindex every pronoun and anaphor. Each index maps to a letter.</p><div class="mock">${['Pau said that <u>she</u><sub>?</sub> loves <u>herself</u><sub>?</sub>.','The linguist thinks Pau admires <u>her</u><sub>?</sub>.','…'].map(s=>`<div class="row">${s}</div>`).join('')}</div>`,
 18:`<p>Eight sentences in the invented language with translations. Translate the ninth.</p><div class="mock"><table><tr><th>Language</th><th>English</th></tr>${[1,2,3,'…'].map(n=>`<tr><td class="mono">sentence ${n}</td><td>translation ${n}</td></tr>`).join('')}<tr><td class="mono">sentence 9</td><td><span class="blank"></span></td></tr></table></div>`,
 19:`<p>Find where each sentence forces reanalysis. The first letter of that word goes in the code.</p><div class="mock">${['The linguist Pau loves loves puzzles.','The old man the boat.','…'].map(s=>`<div class="row">${s}</div>`).join('')}</div>`,
 20:`<p>State the allophonic rule, then apply it to the new form.</p><div class="mock"><table><tr><th>Underlying</th><th>Surface</th><th>Gloss</th></tr><tr><td class="mono">/…/</td><td class="mono">[…]</td><td>…</td></tr><tr><td class="mono">/…/</td><td class="mono">[…]</td><td>…</td></tr><tr><td class="mono">/new/</td><td><span class="blank"></span></td><td>…</td></tr></table></div>`,
 21:`<p>The shortest day gets the shortest sentence. Recover what is missing.</p><div class="mock"><div class="sent">Pau loves his …, and so does she <span class="blank"></span>.</div></div>`,
 22:`<p>Mark each extraction grammatical or not. The grammatical ones' first letters spell the answer.</p><div class="mock">${[1,2,3,4,'…'].map(n=>`<div class="row"><span class="chip">✓</span><span class="chip">*</span>extraction sentence ${n}</div>`).join('')}</div>`,
 23:`<p>Each scope reading points to a room. Only one fits the extra clue.</p><div class="mock"><div class="sent">Every gift is hidden in some room.</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${['Kitchen','Bedroom','Living room','Hall','Bath','Balcony'].map(r=>`<div class="chip" style="text-align:center;padding:16px 4px">${r}</div>`).join('')}</div></div>`,
 24:`<p>Drag the ornament cards into the one order that converges.</p><div class="mock">${['Pau [D, uCase]','kissed [V, uφ]','T [EPP, uφ]','v [uCase]','her [D, uCase]'].map(c=>`<span class="chip" style="border-radius:99px;background:color-mix(in srgb,var(--rose) 18%,transparent)">🎄 ${c}</span>`).join('')}<p class="mono" style="margin:10px 0 0">derivation: <span class="blank"></span> <span class="blank"></span> <span class="blank"></span></p></div>`,
 25:`<p>Fill the leaves. Only one grammatical fill exists.</p><div class="mock"><svg viewBox="0 0 300 150" style="width:100%;max-width:420px;color:var(--ink)"><g fill="none" stroke="currentColor"><path d="M150 18 L80 60 M150 18 L220 60 M220 60 L180 100 M220 60 L260 100"/></g><g font-size="13" text-anchor="middle" fill="currentColor"><text x="150" y="14">TP</text><text x="80" y="72">DP</text><text x="220" y="56">T′</text><text x="180" y="112">T</text><text x="260" y="112">VP</text></g><g fill="none" stroke="currentColor" stroke-dasharray="3 3"><rect x="55" y="82" width="50" height="22"/><rect x="155" y="122" width="50" height="22"/><rect x="235" y="122" width="50" height="22"/></g></svg><div>${['word','word','word','word'].map(w=>`<span class="chip">${w}</span>`).join('')}</div></div>`,
 26:`<p>Reconstruct the proto-forms and the sound changes.</p><div class="mock"><table><tr><th>Lang A</th><th>Lang B</th><th>Lang C</th><th>Proto</th></tr>${[1,2,3].map(()=>`<tr><td class="mono">…</td><td class="mono">…</td><td class="mono">…</td><td class="mono">*<span class="blank"></span></td></tr>`).join('')}</table></div>`,
 27:`<p>Compose the denotations. The result is a date.</p><div class="mock mono">⟦…⟧ = λx. …<br>⟦…⟧ = λf. λx. …<br>⟦S⟧ = <span class="blank"></span></div>`,
 28:`<p>An "impossible" data set. Trust nothing.</p><div class="mock"><table><tr><th>Form</th><th>Gloss</th></tr><tr><td class="mono">…</td><td>…</td></tr><tr><td class="mono">…</td><td>…</td></tr></table></div>`,
 29:`<p>Transcribe the spectrogram.</p><div class="mock"><div style="height:120px;border-radius:8px;background:repeating-linear-gradient(90deg,#1c0b18 0 3px,#3b0f31 3px 6px),linear-gradient(#5fe0bf,#3b0f31)"></div><p style="margin:8px 0 0">[ <span class="blank" style="min-width:160px"></span> ]</p></div>`,
 30:`<p>Derive the word orders, then translate the final question.</p><div class="mock mono">${['word word word','gloss-ERG gloss gloss-ABS','"translation"'].map(l=>`<div>${l}</div>`).join('')}<div style="margin-top:10px">final question: <span class="blank" style="min-width:160px"></span></div></div>`,
 31:`<p>Twelve micro-puzzles, one per chime. Together they reveal the last words.</p><div class="mock" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px">${Array.from({length:12},(_,i)=>`<div style="aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d7ffb0,#6fbf4a);display:grid;place-items:center;color:#1c3a12;font-weight:700">${i+1}</div>`).join('')}</div>`
};

