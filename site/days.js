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
 ${o.roses?roses:''}${lab(o.label)}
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
const PAU = {pau:true,label:'Spanish lover boy'}, HER = {her:true,label:'the linguist'};

const PUZZLES = {};
PUZZLES[16] = {
 wrong:'Not quite. Check your attachments.',
 intro:`Each drawing shows <b>one</b> reading of its sentence. For each, pick the structure that gives that reading. Write the letters of your four picks, in order.`,
 items:[
  {scene:svg(fig(104,{...PAU,roses:true,label:'Spanish lover boy'})+fig(196,HER)+heart(154,26,1.3)),
   s:'The Spanish lover boy surprised the linguist with roses.',
   o:[['G','The Spanish lover boy [VP surprised [DP the linguist [PP with roses]]]'],['K','The Spanish lover boy [VP [VP surprised [DP the linguist]] [PP with roses]]']]},
  {scene:svg([['DUNE','155 min','seen ✓✓',1],['DUNE: PART TWO','166 min','seen ✓✓',1],['DUNE: PART THREE','coming soon','not yet',0]].map(([t,m,w,on],i)=>`<g transform="translate(${8+i*104},22)" opacity="${on?1:.5}"><rect width="96" height="104" rx="8" fill="#d9a566" opacity=".35" stroke="#b07a3a" stroke-dasharray="${on?'0':'5 4'}"/><path d="M0 70 h96" stroke="#b07a3a" stroke-dasharray="3 3"/>
   <text x="48" y="22" text-anchor="middle" font-size="${t.length>5?10:14}" font-weight="700" fill="currentColor">${t}</text><text x="48" y="48" text-anchor="middle" font-size="15" fill="currentColor">${m}</text><text x="48" y="92" text-anchor="middle" font-size="12" fill="currentColor">${w}</text></g>`).join('')+`<text x="160" y="150" text-anchor="middle" font-size="12" fill="currentColor">Our Dune tickets</text>`),
   s:'We have seen the sequel to the film that runs 166 minutes.',
   o:[['A','We have seen [DP the sequel [PP to [DP the film [CP that runs 166 minutes]]]]'],['I','We have seen [DP [DP the sequel [PP to the film]] [CP that runs 166 minutes]]']]},
  {scene:svg(`<g transform="translate(40,18)"><rect width="80" height="96" rx="3" fill="#10201c"/><rect x="0" width="6" height="96" fill="#0a1512"/><path d="M20 30 l12 10 l12-14 l12 18" stroke="#5fe0bf" stroke-width="2" fill="none"/><text x="42" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5fe0bf" letter-spacing=".5">NEUROMANCER</text><text x="42" y="80" text-anchor="middle" font-size="7" fill="#9be9d4">W. Gibson</text><text x="40" y="120" text-anchor="middle" font-size="12" fill="currentColor">cyberpunk novel</text></g>
   <g transform="translate(184,26)"><rect width="104" height="72" rx="8" fill="#2b2b33"/><rect x="7" y="7" width="90" height="52" rx="3" fill="#f3efe6"/><text x="52" y="29" text-anchor="middle" font-size="10" font-weight="700" fill="#222">THE</text><text x="52" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="#222">REHEARSAL</text><path d="M40 72 l-10 14 M64 72 l10 14" stroke="#2b2b33" stroke-width="3"/><text x="52" y="112" text-anchor="middle" font-size="12" fill="currentColor">TV show, not cyberpunk</text></g>`),
   s:'The Spanish lover boy and the linguist finished cyberpunk novels and TV shows.',
   o:[['S','The Spanish lover boy and the linguist finished [DP [DP cyberpunk novels] and [DP TV shows]]'],['E','The Spanish lover boy and the linguist finished [DP cyberpunk [NP novels and TV shows]]']]},
  {scene:svg(`${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>`<rect x="${10+i*44}" y="14" width="40" height="40" rx="6" fill="${i==0?'#7d8cff':i==6?'#ff7a9c':'#bbb'}" opacity="${i==0||i==6?.4:.18}"/><text x="${30+i*44}" y="39" text-anchor="middle" font-size="12" fill="currentColor">${d}</text>`).join('')}
   ${heart(294,62,1.2)}<path d="M14 64 h34 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-20 l-8 8 v-8 h-6 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#7d8cff" opacity=".6"/><text x="20" y="120" font-size="13" fill="currentColor">Monday: the Spanish lover boy says it.</text><text x="20" y="140" font-size="13" fill="currentColor">Sunday: the kiss happens.</text>`),
   s:'The Spanish lover boy said on Sunday he would kiss her.',
   o:[['R','The Spanish lover boy [VP said [PP on Sunday] [CP he would kiss her]]'],['S','The Spanish lover boy said [CP [PP on Sunday] he would kiss her]']]}
 ],
 hints:['Each drawing fixes one reading. Ask what the PP, relative clause or adjective has to be a sister of to mean that.','Four letters. Something you might get today.'],
 enc:{salt:"UxfU0Eg0jy8vt8Gb9DzH3A==",iv:"KGXCee80i1FGpZul",ct:"z+nhHhDHd7wP3nK6rN7GBj96ILSY+i5G5D0UMjmFmxJfYuPtcf/IgDPWgeqD53XMebjKkyOEZGcym8n7ajCK2wGozi/cXvmJreUjkgXNCQQXd8ejImC+OjQnzuD7ZbqsGfdOLOhK9YTiXyvSBjWPvtNG7dy+80BXFwdY2qDMZ0BgSuBNYYM="}
};

// [day, badge, puzzle type]
const DAYS = [
 [16,'','Attachment ambiguity'],[17,'','The Case of the Missing Glasses'],[18,'','Decipherment'],[19,'Weekend','Headlines'],
 [20,'Weekend','Pub quiz'],[21,'Solstice','Ellipsis'],[22,'','Islands'],[23,'','The mobile'],
 [24,'Heiligabend','Syntax tree'],[25,'Christmas','The present'],[26,"St. Stephen's",'Little words'],[27,'Weekend','Sets'],
 [28,'Inocentes','Hard mode'],[29,'','Oscillogram'],[30,'','Merge'],[31,'Silvester','12 grapes']
];
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// Placeholder mock-ups for days not yet written.
const MOCK = {
 23:`<p>A drawing of the flat. One sentence, three clues. Work out the reading, then tap the room where the gift is hidden. Inside: a digital gift.</p><div class="mock"><div class="sent">Every gift is hidden in some room.</div>
<svg viewBox="0 0 320 190" style="width:100%;display:block;margin:8px 0" font-family="Atkinson Hyperlegible, sans-serif"><rect x="4" y="4" width="312" height="182" rx="10" fill="none" stroke="currentColor" stroke-width="3"/>
${[[4,4,120,90,'Kitchen'],[124,4,110,90,'Living room'],[234,4,82,90,'Balcony'],[4,94,90,92,'Bath'],[94,94,110,92,'Hall'],[204,94,112,92,'Bedroom']].map(([x,y,w,h,n])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="color-mix(in srgb,var(--mint) 12%,transparent)" stroke="currentColor" stroke-opacity=".4"/><text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" font-size="12" fill="currentColor">${n}</text>`).join('')}
<g transform="translate(286,104)"><rect width="22" height="18" rx="2" fill="#ff7a9c"/><rect x="9" width="4" height="18" fill="#fbf7fa"/><path d="M11 0 c-6 -8 -12 -2 0 0 c12 -2 6 -8 0 0" fill="none" stroke="#ff7a9c" stroke-width="2"/></g></svg>
${['Clue 1 …','Clue 2 …','Clue 3 …'].map(c=>`<div class="row">${c}</div>`).join('')}</div>`,
 25:`<p>Three Christmas crackers. Pull each one for a one-minute riddle and a terrible joke.</p><div class="mock" style="display:grid;gap:12px">${[['#ff7a9c','Riddle 1: a pun'],['#5fe0bf','Riddle 2: an ambiguity'],['#ffd34d','Riddle 3: a minimal pair']].map(([c,t])=>`<div style="display:flex;align-items:center;gap:12px"><svg viewBox="0 0 140 40" style="width:140px;flex:none"><path d="M0 8 L22 14 V26 L0 32Z M140 8 L118 14 V26 L140 32Z" fill="${c}" opacity=".7"/><rect x="22" y="10" width="96" height="20" rx="4" fill="${c}"/><rect x="62" y="10" width="16" height="20" fill="#fbf7fa" opacity=".7"/></svg><div><b>Pull</b><div style="color:var(--mute);font-size:14px">${t}</div></div></div>`).join('')}</div>`,
 26:`<p>Spanish makes things small and sweet with endings. Work out when it uses <i>-ito</i>, <i>-cito</i> or <i>-ecito</i>, then shrink one more word.</p><div class="mock"><table><tr><th>Word</th><th>Small and sweet</th></tr>${[['beso','besito'],['mano','manita'],['amor','amorcito'],['café','cafecito'],['flor','florecita'],['pan','panecito']].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}<tr><td><b>sol</b></td><td><span class="blank"></span></td></tr></table></div>`,
 27:`<p>Venn of Us. Drag each thing into the right part of the circles so every sentence is true. Whatever ends up in the middle is the answer.</p><div class="mock">
<svg viewBox="0 0 320 230" style="width:100%;display:block" font-family="Atkinson Hyperlegible, sans-serif"><g fill-opacity=".16" stroke-width="2"><circle cx="120" cy="95" r="78" fill="#7d8cff" stroke="#7d8cff"/><circle cx="200" cy="95" r="78" fill="#ff7a9c" stroke="#ff7a9c"/><circle cx="160" cy="160" r="78" fill="#5fe0bf" stroke="#2f9c7f"/></g>
<g font-size="12" font-weight="700" fill="currentColor" text-anchor="middle"><text x="80" y="22">the lover boy loves</text><text x="244" y="22">the linguist loves</text><text x="160" y="226">in Leipzig</text></g><text x="160" y="125" text-anchor="middle" font-size="22" fill="currentColor">?</text></svg>
<div>${['Dune','roses','the digital rose','paella','Neuromancer','The Rehearsal','gospel concert','snow','the linguist'].map(w=>`<span class="chip">${w}</span>`).join('')}</div>
${['Every Dune thing is loved by both of us.','No paella is in Leipzig.','A fake rose is not a rose.','…'].map(c=>`<div class="row">${c}</div>`).join('')}</div>`,
 29:`<p>An oscillogram of his voice saying one short phrase. Count the humps, find the silences and the noise, and pick the phrase that fits. Get it right and you hear it.</p><div class="mock"><svg viewBox="0 0 320 110" style="width:100%;display:block;background:#1c0b18;border-radius:8px"><line x1="0" y1="55" x2="320" y2="55" stroke="#5fe0bf" stroke-opacity=".25"/><path d="${(()=>{let d='M0 55';const seg=[[0,20,.05],[20,60,.85],[60,72,0],[72,76,.6],[76,120,.9],[120,150,.25],[150,190,.8],[190,200,0],[200,204,.5],[204,250,.75],[250,290,.2],[290,320,.02]];for(let x=0;x<320;x+=1.5){const s=seg.find(([a,b])=>x>=a&&x<b)||[0,0,0];const n=s[2]<.3&&s[2]>.1?(Math.sin(x*7.3)*Math.cos(x*3.1)):Math.sin(x*1.9);d+=' L'+x.toFixed(1)+' '+(55-n*s[2]*45).toFixed(1)}return d})()}" fill="none" stroke="#5fe0bf" stroke-width="1.2"/></svg>
<div style="margin-top:8px">${['Te echo de menos','Te quiero, goblin','Feliz año nuevo','Ven a casa'].map(w=>`<span class="chip">${w}</span>`).join('')}</div><p style="margin:8px 0 0;color:var(--mute)">▶ plays after the right pick</p></div>`,
 30:`<p>Merge. Combine items two at a time. Each Merge checks a feature; every <b>u</b>-feature must be checked, and one word has to move. Only one derivation converges, and it builds a question for you.</p><div class="mock">
<div>${[['call','V, uD'],['me','D'],['will','T, uV, uD'],['you','D'],['C','Q, uT*'],['at midnight','adjunct']].map(([w,f])=>`<span class="chip" style="font-family:'Noto Sans Mono',monospace"><b>${w}</b> <span style="color:var(--mute)">[${f}]</span></span>`).join('')}</div>
<p class="mono" style="margin:10px 0 4px">Merge( <span class="blank"></span> , <span class="blank"></span> )</p>
<svg viewBox="0 0 300 110" style="width:100%;max-width:380px;display:block;color:var(--ink)"><g fill="none" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="4 4"><path d="M150 14 L90 50 M150 14 L210 50 M210 50 L170 92 M210 50 L250 92"/></g><g font-size="12" fill="currentColor" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif"><text x="150" y="12">?</text><text x="88" y="64">?</text><text x="212" y="46">?</text><text x="168" y="106">?</text><text x="252" y="106">?</text></g></svg></div>`,
 31:`<p>Twelve grapes, one per chime. Each is a thirty-second callback to an earlier day. After the twelfth, the last words land.</p><div class="mock"><svg viewBox="0 0 240 240" style="width:100%;max-width:300px;display:block;margin:0 auto"><circle cx="120" cy="120" r="56" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="3"/><line x1="120" y1="120" x2="120" y2="76" stroke="currentColor" stroke-width="3"/><line x1="120" y1="120" x2="120" y2="84" stroke="var(--rose)" stroke-width="2" transform="rotate(-8 120 120)"/>${Array.from({length:12},(_,i)=>{const a=(i/12)*Math.PI*2-Math.PI/2,x=120+92*Math.cos(a),y=120+92*Math.sin(a);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="#7fc95a"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c3a12" font-family="Atkinson Hyperlegible, sans-serif">${i+1}</text>`}).join('')}</svg></div>`
};

// Day 17: The Case of the Missing Glasses (binding as detective work).
PUZZLES[17] = {
 wrong:'Not quite. Re-read who each pronoun can refer to.',
 intro:`Dune night. Seven people in the flat, and at the end of the evening the linguist’s glasses are gone. Exactly one person took them. Binding theory is your only witness.`,
 body:`<p style="margin-top:0"><b>Suspects</b></p>
<div>${['Molly','Chani','Lady Jessica','Lady Jessica’s daughter','Paul Atreides','the Spanish lover boy','the linguist'].map(n=>`<span class="chip">${n}</span>`).join('')}</div>
<p><b>The rule.</b> Trust what anyone says about <i>someone else</i>. What anyone says about <i>herself or himself</i> proves nothing.</p>
<p><b>Statements</b></p>
<ol style="padding-left:1.3em;margin:0">
 <li class="sent" style="font-size:18px">Paul Atreides says that Lady Jessica’s daughter filmed <u>herself</u> all evening.</li>
 <li class="sent" style="font-size:18px">From the stairs, Molly heard Lady Jessica talking to <u>herself</u> in the kitchen all evening.</li>
 <li class="sent" style="font-size:18px">Molly says that Chani locked <u>herself</u> on the balcony all evening.</li>
 <li class="sent" style="font-size:18px"><u>She</u> swears that Molly never left the stairs.</li>
 <li class="sent" style="font-size:18px"><u>He</u> swears that the Spanish lover boy was cooking all evening.</li>
 <li class="sent" style="font-size:18px"><u>He</u> swears that Paul Atreides was asleep on the sofa all evening.</li>
 <li class="sent" style="font-size:18px">The linguist insists that <u>she</u> never touched the glasses.</li>
</ol>
<p><b>Exhibit A.</b> The linguist, photographed at the moment she noticed.</p>
${svg(fig(160,{...HER,label:'the linguist'})+'<text x="205" y="58" font-size="34" fill="#ff7a9c" font-family="Young Serif, serif">?</text>')}
<p style="margin-bottom:0"><b>Your verdict</b>, one word, and Condition A applies:<br><span class="sent">The linguist can only blame ______.</span></p>`,
 hints:['Clear one suspect per statement. Statement 4: can “she” be Molly? Statements 5 and 6: there are only two men.','Look closely at Exhibit A.'],
 enc:{salt:"sZ/afVP7NvRroKLLJe+30A==",iv:"ON1Y5dgUBgaXb4B8",ct:"gZyZAeVOIbrwYRsRVSxCqcohVE33ZAC2q5TEgtqDHelOgKU/XBg1OV3Js6e+aSlnV8XDKJDd9e1dhIvNULGnXN9WLIMBp2Kn0xEDgnG6uYaXRxGdq/2u33XsB1u3v8sOfhB3d8UZX3Ue5PS0zRTDsnttD06wBpc="}
};

// Day 18: Decipherment. A Sandish message (our invented desert language) that decodes to an invitation. Key in notes/PLAN.md.
PUZZLES[18] = {
 wrong:'Not quite. Check how numbers and moons work.',
 intro:`Dune: Part Three opens today. In a sietch outside Leipzig, someone found six lines of Sandish with translations, and one more line without. It’s signed <i>habbar</i>.`,
 body:`${svg(`<path d="M0 130 q60-40 120-10 t120 0 t80-10 V160 H0z" fill="#e7c28b"/><path d="M0 145 q80-25 170 0 t150-5 V160 H0z" fill="#d6a865"/><circle cx="270" cy="34" r="16" fill="#fbf7fa"/>`+fig(120,{...PAU,label:'habbar'})+fig(185,{...HER,label:'sarid'}))}
<table style="margin-top:12px">
<tr><th>Sandish</th><th>English</th></tr>
<tr><td class="mono">Chani kissa ra ulnaz.</td><td>Chani watched the story.</td></tr>
<tr><td class="mono">Habbar ramal ra sanaz.</td><td>The lover boy will see the desert.</td></tr>
<tr><td class="mono">Chani dum ramal ra ulnazr.</td><td>You saw the desert with Chani.</td></tr>
<tr><td class="mono">Selm thalin fi, sarid wahm kissa ra ulnaz.</td><td>In the third moon, the word-keeper watched one story.</td></tr>
<tr><td class="mono">Selm isnin fi, thal kissa ra ulnazm.</td><td>In the second moon, I watched three stories.</td></tr>
<tr><td class="mono">Sarid habbar ra sanaz.</td><td>The word-keeper will see the lover boy.</td></tr>
</table>
<p style="margin-bottom:4px"><b>The message</b></p>
<p class="mono" style="font-size:17px;margin-top:0;font-weight:600">Selm wahmin fi, sarid dum kissa thalin ra sanazm.</p>
<p style="margin-bottom:0">Translate it. Then answer: <b>in which month?</b> (one word, in English)</p>`,
 hints:['Sandish puts the verb last. <i>ra</i> follows the object; <i>ul-</i> and <i>sa-</i> are tenses; the ending on the verb says who.','Numbers come before the noun, “-th” numbers after it. A moon is a month.'],
 enc:{salt:"WGI/nIhuhX3h/JsKUGSvmg==",iv:"S2PdtavGNcbm7M3/",ct:"IbKPdO3BV6a1OufI5SrU7jNBvXI688MupqTO6DhT7xjX+hhh7X5oHX6Edm2XAGrTaloIVIL4Fp9ZlctLR4uA2jruPBha3Mr8i/y/LtYYyaGLPzG8SaEEK08Iv0p/xrrNzLqdlNWJcyUKfM5n4GMAPcvnn4oepYS6wWBCkoLWBmexgxq5BMSc5K41V5/cPxPOBJAkUzCH"}
};

// Day 19: The Leipzig Ambiguous Times (garden-path sentences). Key in notes/PLAN.md.
PUZZLES[19] = {
 wrong:'Not quite. Read each one aloud, slowly. Where did you have to start over?',
 intro:`<div style="border-top:4px double var(--ink);border-bottom:4px double var(--ink);padding:10px 0;text-align:center;margin-bottom:6px">
<div style="font-family:'Young Serif',serif;font-size:clamp(26px,7vw,38px);line-height:1.05">The Leipzig Ambiguous Times</div>
<div style="font-size:13px;color:var(--mute);margin-top:4px">Weekend edition · Price: one kiss · All the news that’s fit to reparse</div></div>
<p>Our readers keep tripping over this week’s top stories. For each one, tap the word where <b>you</b> had to stop and read it again. Your five letters spell something she likes.</p>
<div style="border:1px dashed var(--mute);border-radius:12px;padding:10px 14px;margin:10px 0 4px">
<p style="margin:0 0 6px;font-size:13px;color:var(--mute)"><b>Example</b> (from the archive, 1970)</p>
<p class="sent" style="font-size:20px;margin:0 0 6px">The horse raced past the barn <u>fell</u>.</p>
<p style="margin:0;font-size:14px">You read <i>the horse raced past the barn</i> as a whole sentence, and then <i>fell</i> doesn’t fit anywhere. So you’d tap <b>fell</b>. (It means: the horse <i>that was</i> raced past the barn fell.)</p></div>`,
 items:[
  {s:'While the lover boy cooked the paella burned.', o:[['K','cooked'],['Y','paella'],['R','burned']]},
  {s:'The linguist sent the roses blushed.', o:[['Y','sent'],['H','roses'],['O','blushed']]},
  {s:'The lover boy who cooks ducks out of the washing-up.', o:[['Z','cooks'],['H','ducks'],['S','out']]},
  {s:'The Spanish train the Germans to queue.', o:[['W','train'],['E','the Germans'],['P','queue']]},
  {s:'Since the linguist always reads a novel lasts a day.', o:[['J','reads'],['Z','novel'],['S','lasts']]}
 ],
 hints:['The word you want is the one that doesn’t fit your first reading, not the one that caused the trouble.','Five letters. He brings them.'],
 enc:{salt:"WqA6A6u4PH7Pg5j5oOhIPQ==",iv:"7eu0LZFfRzvyoiAx",ct:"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"}
};

// Day 20: Sunday pub quiz, Southampton (her hometown) and York (where she studied). Key in notes/PLAN.md.
PUZZLES[20] = {
 wrong:'Not quite. One of your pints went to the wrong table.',
 intro:`<b>Sunday pub quiz.</b> Round one: your hometown. Round two: York, where you studied. Tap the right answer each time; the eight letters spell something you are.`,
 items:[
  {s:'Saxon Southampton was called <i>Hamwic</i>. Where does the <i>‑wic</i> come from?', o:[['Q','Latin via, road'],['B','Latin vicus, settlement'],['Z','Old Norse vík, bay']]},
  {s:'Why is Hampshire abbreviated <i>Hants</i>?', o:[['O','The Domesday Book wrote it Hantescire'],['X','It’s short for Hampton Saints'],['J','A Saxon tribe called the Hants']]},
  {s:'Which plane was designed in Woolston and first flew from what is now Southampton Airport?', o:[['Z','Concorde'],['V','the Hurricane'],['O','the Spitfire']]},
  {s:'What is odd about the tides in Southampton?', o:[['K','A double high tide'],['Q','No tides at all, thanks to the Isle of Wight'],['X','The highest tides in Europe']]},
  {s:'Old English York was <i>Eoforwic</i>: the same <i>‑wic</i> as Hamwic. And <i>eofor</i> meant…', o:[['J','river'],['Z','king'],['W','wild boar']]},
  {s:'The Vikings heard <i>Eoforwic</i> and made it…', o:[['O','Jórvík'],['V','Valhöll'],['Q','Kattegat']]},
  {s:'In York, what is a <i>gate</i> (Stonegate, Micklegate) and what is a <i>bar</i>?', o:[['X','A gate is a gate, a bar is a pub'],['R','A gate is a street, a bar is a gate'],['J','A gate is a pub, a bar is a street']]},
  {s:'York’s shortest street has the longest name. Which one?', o:[['Z','The Shambles'],['M','Whip-Ma-Whop-Ma-Gate'],['V','Coppergate']]}
 ],
 hints:['Words travel: <i>‑wic</i> came from Latin, <i>gate</i> from Old Norse <i>gata</i>.','Eight letters. You read 24 books this year (or 25, depending on how you count).'],
 enc:{salt:"ioZzCwEXST/Aer367w6PBg==",iv:"RotpACIlT9SmFVNv",ct:"Z1DZp1wesqEv7qUB62C0vhsKfgq8vWd/gHTzuKh7uHzINcamJ2cp1OVW6aQ5KSasUhzsMx88SAW8EejFLwSGuCMC+hvlB9VdtcdU/D5EQ09VweSlmI5y4ijnDWbktrMMTeCuZLi1zlr0G+tucImbiYTDsqemPJRovYSgDlfUKlSV3QNHapkIczrGmfZkpkjmtWs/lt6ff9IHx6j+mynh2yDZwEN24a9s2PVo1CJfYB3NIpl51PQ4f51MrKfdSjQUNCbjtNxNILdm6m8q8NT0F+FD"}
};

// Day 28: Hard mode / El Oráculo (Día de los Santos Inocentes prank). Key in notes/PLAN.md.
// The banner word is base64-encoded so it isn't readable in the source.
PUZZLES[28] = {
 wrong:'The oracle does not accept that. Read the banner.',
 intro:`<b>Expert mode.</b> Today’s puzzle is reserved for professional linguists. Most solvers do not finish.`,
 body:`<div id="orc" style="background:var(--plum);color:var(--snow);border-radius:14px;padding:18px">
<div style="font-family:'Young Serif',serif;font-size:28px;line-height:1.1">El Oráculo de Leipzig</div>
<p style="margin:6px 0 14px;color:#e8d3e1;font-size:15px">Has answered 3,141 linguists. Answer its three trials, and it will reveal what you truly desire.</p>
<div id="orcLog"></div>
<form id="orcF" class="ans" style="margin-top:10px"><input id="orcA" autocomplete="off" aria-label="Your reply to the oracle"><button class="go" style="background:var(--mint);color:var(--plum)">Answer</button></form>
</div>`,
 hints:['The oracle is very wise. Or is it?','Check today’s date in the Spanish calendar.'],
 onShow(v, done){
  const Q=[
   ['Trial one. Rank every Optimality Theory constraint for every Romance language. You have ten seconds.','Impressive. Correct.'],
   ['Trial two. In which year will the Spanish lover boy voluntarily do the washing-up?','Bold. The oracle accepts this.'],
   ['Trial three. Translate the whole of The Great Gatsby into Klingon. Keep the rhythm.','Flawless. You may proceed.'],
   ['Dime lo que quieres de verdad.','']
  ];
  const log=v.querySelector('#orcLog'),f=v.querySelector('#orcF'),inp=v.querySelector('#orcA'),ans=v.querySelector('#ansPanel');
  const line=(t,me)=>{const p=document.createElement('p');p.style.cssText='margin:8px 0;'+(me?'text-align:right;color:var(--mint)':'');p.textContent=t;log.appendChild(p);return p};
  if(done){line('The oracle rests. You already know what it said.');f.style.display='none';return}
  ans.hidden=true;let k=0;line(Q[0][0]);inp.placeholder='Your answer';
  f.onsubmit=e=>{e.preventDefault();const t=inp.value.trim();if(!t)return;inp.value='';line(t,true);
   if(k<3){line(Q[k][1]);k++;setTimeout(()=>{line(Q[k][0]);inp.placeholder=k==3?'What you really want':'Your answer';inp.focus()},500);return}
   f.style.display='none';const th=line('The oracle is thinking…');
   setTimeout(()=>{th.textContent='Te diré lo que quieres de verdad:';const q=line('«'+t+'»');q.style.fontFamily="'Young Serif',serif";q.style.fontSize='22px';
    setTimeout(()=>{const b=document.createElement('div');b.style.cssText="margin-top:14px;text-align:center;font-family:'Young Serif',serif;font-size:clamp(34px,10vw,54px);color:var(--rose)";
     b.textContent=decodeURIComponent(escape(atob('wqFJTk9DRU5URSE=')));log.appendChild(b);
     line('Feliz Día de los Santos Inocentes. The oracle only ever repeats you. To collect today’s word, type the word from the banner into the answer box below.');
     ans.hidden=false;ans.scrollIntoView({behavior:'smooth',block:'center'})},1600)},2200)};
 },
 enc:{salt:"gPRHJwddv1515HMNSXG+9g==",iv:"f1ahkPEniNXfnWny",ct:"NBDvDJtgo2A5RNejnhHNdpsWQb3eT5wfHpvuV8/eyz77Bwpop0FXGuEQ3ITlMt22iDd+uK5A2EJ9+a1o5+OxOy7hJtaWwpE0ds0Pk6nhbekOHLjhgLO3WGOQygIVmR+84lHgPYBX1rPsXVWuAtGzEFPaFJih39OKDg=="}
};

// Day 24: Heiligabend. Decorate the Christmas tree, which is also a syntax tree. Key in notes/PLAN.md.
// The finished arrangement is checked by trying it as the encrypted answer, so no solution is stored here.
PUZZLES[24] = {
 wrong:'This tree doesn’t converge. Two ornaments belong in the box.',
 intro:`Christmas Eve. The tree is up, but it isn’t finished. It’s also a syntax tree. Hang the ornaments so the tree is grammatical. Two of them stay in the box.`,
 body:`<div id="xt"></div>
<p style="margin:10px 0 4px"><b>Ornaments</b> <span style="color:var(--mute);font-size:14px">Tap one, then tap an empty bauble. Tap a hung ornament to take it down.</span></p>
<div id="xtTray" style="display:flex;flex-wrap:wrap;gap:8px"></div>
<p id="xtMsg" class="hint" style="min-height:1.4em"></p>`,
 hints:['<i>will</i> is picky about the form of the verb after it.','Remember Day 2: in <i>I will kiss ___</i>, who can the object be?'],
 onShow(v, done){
  const W=['I','','','','','the',''], fixed=[0,5];
  const N={TP:[180,48],DPi:[110,118],Tb:[235,118],T:[150,188],VP1:[268,188],VP2:[202,258],PP:[302,258],DP2:[322,322]};
  const leafX=[28,78,132,186,236,282,334], LY=404;
  const cat=['D','T','V','D','P','D','N'];
  const E=[['TP','DPi'],['TP','Tb'],['Tb','T'],['Tb','VP1'],['VP1','VP2'],['VP1','PP'],['PP','DP2']];
  const LE=[['DPi',0],['T',1],['VP2',2],['VP2',3],['PP',4],['DP2',5],['DP2',6]];
  const lab={TP:'TP',DPi:'DP',Tb:'T′',T:'T',VP1:'VP',VP2:'VP',PP:'PP',DP2:'DP'};
  let tray=['kissed','you','under','will','me','mistletoe','kiss'];
  let sel=null, slots=W.slice();
  const host=v.querySelector('#xt'), trayEl=v.querySelector('#xtTray'), msg=v.querySelector('#xtMsg');
  try{const s=JSON.parse(localStorage.getItem('ugwy')||'{}')[24];if(done&&s&&s.tree){slots=s.tree.slice();tray=tray.filter(w=>!slots.includes(w))}}catch{}
  const star=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=`${x+rr*Math.cos(a)},${y+rr*Math.sin(a)} `}return `<polygon points="${p}" fill="#ffd34d" stroke="#e0a800" stroke-width="1.5"/>`};
  function draw(){
   const g='#2f7d4f', g2='#3d9a62';
   let s=`<svg viewBox="0 0 360 470" style="width:100%;max-width:440px;display:block;margin:0 auto" role="img" aria-label="A Christmas tree drawn as a syntax tree">`;
   s+=`<rect x="163" y="418" width="34" height="34" rx="3" fill="#7a4a2a"/>`;
   s+=`<path d="M180 30 L262 160 L222 156 L312 280 L262 276 L352 422 L8 422 L98 276 L48 280 L138 156 L98 160 Z" fill="${g}"/>`;
   s+=`<path d="M180 30 L246 140 L180 128 Z M180 150 L290 262 L180 248 Z M180 272 L330 408 L180 392 Z" fill="${g2}" opacity=".55"/>`;
   s+=`<g transform="translate(20,428)"><rect width="44" height="30" rx="3" fill="#ff7a9c"/><rect x="18" width="8" height="30" fill="#fbf7fa"/></g><g transform="translate(298,432)"><rect width="38" height="26" rx="3" fill="#5fe0bf"/><rect x="15" width="8" height="26" fill="#fbf7fa"/></g>`;
   s+=`<g stroke="#f6e7b0" stroke-width="2.2" fill="none" stroke-linecap="round">`;
   E.forEach(([a,b])=>s+=`<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}"/>`);
   LE.forEach(([a,i])=>s+=`<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${leafX[i]}" y2="${LY-30}"/>`);
   s+=`</g>`;
   s+=star(N.TP[0],N.TP[1],24)+`<text x="${N.TP[0]}" y="${N.TP[1]+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#3b0f31" font-family="Atkinson Hyperlegible, sans-serif">TP</text>`;
   Object.keys(N).filter(k=>k!=='TP').forEach(k=>{const[x,y]=N[k];s+=`<rect x="${x-17}" y="${y-11}" width="34" height="20" rx="10" fill="#fbf7fa"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#3b0f31" font-family="Atkinson Hyperlegible, sans-serif">${lab[k]}</text>`});
   slots.forEach((w,i)=>{const x=leafX[i],fx=fixed.includes(i);
    s+=`<text x="${x}" y="${LY-33}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" stroke="#1f5c39" stroke-width="3" paint-order="stroke" font-family="Atkinson Hyperlegible, sans-serif">${cat[i]}</text>`;
    s+=`<g data-slot="${i}" style="cursor:${fx?'default':'pointer'}"><circle cx="${x}" cy="${LY-14}" r="13" fill="${w?(fx?'#ffd34d':'#ff7a9c'):'rgba(255,255,255,.12)'}" stroke="${w?'#fff':'#f6e7b0'}" stroke-width="1.5" ${w?'':'stroke-dasharray="3 3"'}/>`;
    s+=`<rect x="${x-25}" y="${LY+2}" width="50" height="18" rx="9" fill="${w?'#fbf7fa':'transparent'}"/><text x="${x}" y="${LY+15}" text-anchor="middle" font-size="${w&&w.length>7?9:11}" fill="${w?'#3b0f31':'#f6e7b0'}" font-family="Atkinson Hyperlegible, sans-serif">${w||'?'}</text></g>`});
   s+=`</svg>`;host.innerHTML=s;
   host.querySelectorAll('[data-slot]').forEach(el=>el.onclick=()=>tapSlot(+el.dataset.slot));
   trayEl.innerHTML=tray.map((w,i)=>`<button type="button" class="chip" data-t="${i}" style="min-height:44px;cursor:pointer;${sel===i?'background:var(--plum);color:var(--mint);border-color:var(--plum)':''}">${w}</button>`).join('')||'<span style="color:var(--mute)">The box is empty.</span>';
   trayEl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{sel=sel===+b.dataset.t?null:+b.dataset.t;draw()});
  }
  function tapSlot(i){
   if(fixed.includes(i)||done)return;
   if(slots[i]){tray.push(slots[i]);slots[i]='';sel=null;msg.textContent='';draw();return}
   if(sel==null){msg.textContent='Pick an ornament first.';return}
   slots[i]=tray[sel];tray.splice(sel,1);sel=null;msg.textContent='';draw();
   if(slots.every(Boolean)){
    msg.textContent='Checking whether the tree converges…';
    const a=v.querySelector('#a');a.value=slots.join(' ');
    const rv=v.querySelector('#rv');
    new MutationObserver((m,o)=>{if(rv.querySelector('.reveal')){o.disconnect();done=true;msg.textContent='It converges. Frohe Weihnachten.';host.querySelector('svg').classList.add('twinkle');
      try{const st=JSON.parse(localStorage.getItem('ugwy')||'{}');if(st[24]){st[24].tree=slots.slice();localStorage.setItem('ugwy',JSON.stringify(st))}}catch{}}}).observe(rv,{childList:true});
    v.querySelector('#f').requestSubmit();
    setTimeout(()=>{if(!done)msg.textContent='Not yet: this tree doesn’t converge. Two ornaments belong in the box.'},2600);
   }
  }
  draw();
  if(done)host.querySelector('svg').classList.add('twinkle');
 },
 enc:{salt:"kA/xHjzpI3aC6Pn+zyJ5UA==",iv:"lUbbMl1vs2yXGQkk",ct:"w3ET/X8+0MdwZuvaUZuVbSsB07fzCDPcoXugS6QBhG/FA+XczjqbDO9ApaZy0A7Z7NWHtlLli9d+wV+sIPAqVBBieFM+jSf9i17b545rbYqoklXlHrbc5FQOVfbN0PKMNDg8w5a4l+t4bQ4JUyx3xKA7eLgmYJCV8PLNHXburMlVfm/ZZjxTqWnefaTAkSEJIuW0mx5rNEsFV0PbBM+e1MaOf9XkrBUsUik2gp53AsYzZYMLxGw8iUI/+D9EjlXGPmaKcZUwbImicjnnyjDv9pVz6pbfUZEPAD72F6VSm4U="}
};

// Day 21: Solstice. The shortest puzzle: one sentence, strict vs sloppy ellipsis. Key in notes/PLAN.md.
PUZZLES[21] = {
 wrong:'Not that one. Which reading wouldn’t start a duel?',
 intro:`The shortest day of the year gets the shortest puzzle: three one-liners, and each one means two things. One happy, one not.`,
 body:`${svg(`<rect x="0" y="112" width="320" height="48" fill="#4a7bd0" opacity=".28"/><path d="M40 112 a34 34 0 0 1 68 0z" fill="#ffc94d" opacity=".9"/><line x1="0" y1="112" x2="320" y2="112" stroke="currentColor" stroke-opacity=".3"/><rect x="236" y="104" width="84" height="5" fill="currentColor" opacity=".45"/><line x1="282" y1="104" x2="282" y2="78" stroke="currentColor" stroke-opacity=".55" stroke-width="2"/><circle cx="282" cy="76" r="14" fill="#3dff8a" opacity=".18"/><circle cx="282" cy="76" r="4.5" fill="#3dff8a"/><path d="M282 112 l-6 40 h12z" fill="#3dff8a" opacity=".18"/>`+fig(120,PAU)+fig(214,HER))}
<p style="margin:14px 0 4px;color:var(--mute);font-size:14px"><b>Warm-up 1</b></p>
<p class="sent" style="font-size:22px;margin:0 0 8px">The linguist thinks she’s beautiful, and so does the Spanish lover boy.</p>
<details style="margin:0 0 6px"><summary style="cursor:pointer;color:var(--mute)">Found both readings? Check here</summary>
<p style="margin:8px 0 0">😍 <b>Happy:</b> he thinks <i>she</i> is beautiful. (He does. Very much.)<br>🙄 <b>Not so happy:</b> he thinks <i>he</i> is beautiful. A Spanish lover boy who loves himself.</p></details>
<p style="margin:18px 0 4px;color:var(--mute);font-size:14px"><b>Warm-up 2</b></p>
<p class="sent" style="font-size:22px;margin:0 0 8px">The linguist wants to kiss a Spanish guy.</p>
<details style="margin:0 0 6px"><summary style="cursor:pointer;color:var(--mute)">Found both readings? Check here</summary>
<p style="margin:8px 0 0">😍 <b>Happy</b> (<i>de re</i>): there is one particular Spanish guy she wants to kiss. Hi.<br>🙄 <b>Not so happy</b> (<i>de dicto</i>): she wants a Spanish-guy kiss, and any Spanish guy would do.</p></details>
<p style="margin:18px 0 4px;color:var(--mute);font-size:14px"><b>The puzzle</b></p>
<p class="sent" style="font-size:24px;margin:0 0 10px">I love my girl more than Gatsby does.</p>
<p>The sentence has two readings. In one, Gatsby and I are rivals. In the other, everyone is happy.</p>
<p style="margin-bottom:0"><b>In the happy reading, who does Gatsby love?</b> One name.</p>`,
 hints:['What is <i>does</i> standing in for? Spell it out in full, both ways.','Look across the bay: a green light at the end of her dock.'],
 enc:[{salt:"QcLSIm09deo44TUgJ4D/Ng==",iv:"QpeJlGGiMCLuIgRq",ct:"rlqzwtKuhAljf2PrIMoq1F+Rl/bHEtYxqHRYt9D3v1ZjGi57U8HEiF2H8fe0GB3DRuByHmMNIsu6SuLOzUJ70DF/r/ozu73BJ/xu8Yupky2MXD4ftzGcbIRv+lCmEVI96pG5ovOV4+QjDjB/eCbq8tiYAK/sfmjpW2vkSu0cU8uhIvTEWUEHJAC96c5pT4E+oFglhOKP+cEEMinHhX4aj2q7LVOyB2h2lTeoLD7caVXdQyv4rA=="},{salt:"TfgbmHMgmGOEMypviSyMMQ==",iv:"iFwFrESsVVhMXfoD",ct:"/YDIH4r6dqMbnO2/Z3XKYwhMGCTqJmONiUJV973oVNcTg9mHKZXJQgaTrr1dfyw185GbbYn7fc5VcIAsnbFQ9dtAGAspqEHscHYs4/dZHDIl5AkvHzAyHAT4H5sZTCXMMzH5f/tjz2vIVTdLWAtmtkl4GPxC9LNIrP8ScXyJVYlJ1E/LxTMFLYDhNbUZbPltcKoaIXqUazpNMhmQt4ydqkVgO+2HuPcP6B09YD2FcC8Pajuazg=="},{salt:"GWbdlOUKuYNJF1EjqadPug==",iv:"bZYfN0ZKpw5eirV0",ct:"vKOhuPn6w/fkN+ofD6ioHyem6sA6rarkGtDKUBZRCUt/21fN8dm2x9BYIUY8O1LfCE0Qt0ISq+KQSJ10wBYj+AHdjiS4KZXxDAOmtcO6XyELYFuKp1RjH0ByLjI+O+jkZU7IwT4IMRVyjYPPY3obIVtBWU2+7fHzy9LOvloHb1WejdnnWpx2fO2Jjx3NLpTGf2/DLO8kERPmq5OLYnR25mXRhYfuF9N7Y0LL2jiKouAqvvh/6g=="}]
};

// Day 22: Islands. Shipwrecked on syntactic islands; only grammatical questions sail. Key in notes/PLAN.md.
PUZZLES[22] = {
 wrong:'A boat sank. Check which questions pull a word out of an island.',
 intro:`Shipwrecked. You’re stranded on a chain of syntactic islands. From each one, two boats leave, each carrying a question. A grammatical question sails; one that pulls a word out of an island sinks. Pick the boat that makes it, island by island, all the way to the little house on the mainland.
<svg viewBox="0 0 360 200" style="width:100%;display:block;margin-top:12px;border-radius:12px" role="img" aria-label="A map of four islands leading to a little house on the mainland" font-family="Atkinson Hyperlegible, sans-serif">
<rect width="360" height="200" fill="#a8dbe9"/>
<g fill="#fff" opacity=".5"><path d="M20 30 q8 -5 16 0 t16 0" stroke="#fff" fill="none"/><path d="M150 180 q8 -5 16 0 t16 0" stroke="#fff" fill="none"/><path d="M250 105 q8 -5 16 0 t16 0" stroke="#fff" fill="none"/></g>
<path d="M58 140 C 90 110, 100 80, 128 74 S 190 120, 214 134 S 260 70, 288 62 S 330 120, 338 150" fill="none" stroke="#3b0f31" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>
<g fill="#e7c28b" stroke="#c99a5b"><ellipse cx="52" cy="146" rx="34" ry="18"/><ellipse cx="128" cy="76" rx="32" ry="16"/><ellipse cx="214" cy="138" rx="34" ry="17"/><ellipse cx="288" cy="62" rx="30" ry="15"/><path d="M322 200 L322 132 q20 -14 38 -10 V200z"/></g>
<g fill="#3d9a62"><circle cx="44" cy="138" r="6"/><circle cx="134" cy="70" r="5"/><circle cx="222" cy="130" r="6"/><circle cx="282" cy="56" r="5"/></g>
<g font-size="10" font-weight="700" fill="#3b0f31" text-anchor="middle"><text x="52" y="176">1 · Complex NP</text><text x="128" y="104">2 · Adjunct</text><text x="214" y="168">3 · Coordinate</text><text x="288" y="90">4 · Subject</text></g>
<path d="M30 160 l14 0 l-3 6 l-9 0z" fill="#7a4a2a" transform="rotate(-18 37 163)"/>
<g transform="translate(330,118)"><path d="M0 12 L10 2 L20 12 V24 H0z" fill="#fbf7fa" stroke="#3b0f31" stroke-width="1.5"/><path d="M10 15 c-2-3-6-1-4 2 l4 4 l4-4 c2-3-2-5-4-2z" fill="#ff7a9c"/></g>
</svg>`,
 items:[
  {s:'<b>Island 1 · Complex NP.</b> Which boat sails?', o:[['B','What did the linguist believe the claim that the lover boy cooked __?'],['H','What did the linguist claim that the lover boy cooked __?']]},
  {s:'<b>Island 2 · Adjunct.</b> Which boat sails?', o:[['O','Which film did she say he spoiled __?'],['C','Which film did she cry because he spoiled __?']]},
  {s:'<b>Island 3 · Coordinate.</b> Careful with this one.', o:[['Z','What did the lover boy cook paella and __?'],['M','What did the lover boy cook __ and eat __?']]},
  {s:'<b>Island 4 · Subject.</b> Last crossing.', o:[['Q','Who did a picture of __ make her laugh?'],['E','Who did she send a picture of __?']]}
 ],
 hints:['An island is a phrase nothing can be moved out of: a clause inside a noun (<i>the claim that…</i>), a <i>because</i> clause, one half of an <i>and</i>, a subject.','Four letters. Where the boats are going.'],
 enc:{salt:"1M82EIPxVP8V81QTxOhRLQ==",iv:"XK2rjvLGSILN31ZK",ct:"aKLz1utfos3kw9Ki7kWTiGSFkTtFIOTzvqLnPn0vUoLECKjcexELTrb4IoAFlNu94bDkk+G82xQD+RC4ioU7IiD06oMd0PdcVVaNt+48Sj2RKiRrq1KysV4yVoQFKYnBkTT3IIYavgy9TWIQC50XLehVF0d8l/d731S6h8dKhPTsRQ=="}
};

// Quiet answer check for interactive days: same normalisation and key derivation as app.js, no UI.
async function quietCheck(ans, enc){
 try{
  const nm=ans.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  const b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(nm),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b(enc.salt),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  await crypto.subtle.decrypt({name:'AES-GCM',iv:b(enc.iv)},k,b(enc.ct));return true;
 }catch{return false}
}

// Day 23: The Mobile. Merge builds sets without order; she flips rods until it reads as English.
// The tree is stored in its scrambled starting orientation; the solution (which rods to flip) is not stored. Key in notes/PLAN.md.
PUZZLES[23] = {
 wrong:'Not yet: that’s not how anyone would say it.',
 intro:`In Minimalism, Merge builds <b>sets</b>, not sequences: {a, b} has no left and right. Word order only appears when the sentence is spoken. So a sentence is really a mobile, and what we hear is the view from the front.`,
 body:`<div id="mb" style="position:relative;height:400px;border-radius:14px;background:radial-gradient(ellipse at 50% 0%,#5a1d4c,#2a0b23 70%);overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none"></div>
<p style="margin:10px 0 2px"><b>Reads:</b> <span id="mbRead" class="mono"></span></p>
<p style="margin:0;color:var(--mute);font-size:14px">Tap a <b>{ }</b> knob to flip that rod and everything under it. Drag to turn the whole mobile. When it reads as a normal English sentence, it will know.</p>
<p id="mbMsg" class="hint" style="min-height:1.4em"></p>`,
 hints:['Work from the bottom up: inside each little phrase, which word comes first in English?','The mobile says, in English, what the Sandish message said on Dec 18.'],
 onShow(v, done){
  const T=['I',[[['watch',[['story','third'],'the']],['you','with']],'will']];
  const host=v.querySelector('#mb'), readEl=v.querySelector('#mbRead'), msg=v.querySelector('#mbMsg');
  const nodes=[]; let leafI=0; const SP=46, H=46;
  function lay(n,d){const o={n,d,leaf:typeof n==='string',id:nodes.length};nodes.push(o);
   if(o.leaf){o.x=leafI++*SP;o.lo=o.hi=o.x}else{o.k=[lay(n[0],d+1),lay(n[1],d+1)];o.lo=o.k[0].lo;o.hi=o.k[1].hi;o.x=(o.lo+o.hi)/2}return o}
  const R=lay(T,0); const off=-(R.lo+R.hi)/2;
  const flip={}; nodes.forEach(o=>{if(!o.leaf)flip[o.id]=0});
  try{const s=JSON.parse(localStorage.getItem('ugwy')||'{}')[23];if(done&&s&&s.flips)Object.assign(flip,s.flips)}catch{}
  let theta=0, solved=!!done;
  const css=`.mb-n{position:absolute;left:0;top:0;transform-style:preserve-3d;transform-origin:0 0;transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
.mb-str{position:absolute;left:-1px;width:2px;background:#f6e7b0;opacity:.7}
.mb-bar{position:absolute;top:-2px;height:4px;border-radius:2px;background:#ffd34d}
.mb-k{position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;border:0;background:radial-gradient(circle,#5fe0bf 0 14.5px,transparent 15px);color:#3b0f31;font:700 12px 'Noto Sans Mono',monospace;cursor:pointer;padding:0}
.mb-k:focus-visible{outline:3px solid #fff}
.mb-card{position:absolute;left:-22px;top:0;width:44px;height:28px;transform-style:preserve-3d}
.mb-card div{position:absolute;inset:0;display:grid;place-items:center;border-radius:7px;background:#fbf7fa;color:#3b0f31;font:700 12px 'Atkinson Hyperlegible',sans-serif;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 2px 6px rgba(0,0,0,.3)}
.mb-card .b{transform:rotateY(180deg)}
.mb-root{position:absolute;left:50%;top:0;transform-style:preserve-3d;transition:transform 2.4s ease-in-out}
#mb{perspective:900px}
@keyframes mbsway{from{transform:rotateY(-5deg)}to{transform:rotateY(5deg)}}
.mb-sway{position:absolute;inset:0;transform-style:preserve-3d;animation:mbsway 4s ease-in-out infinite alternate}`;
  host.innerHTML=`<style>${css}</style><div class="mb-sway"><div class="mb-root" id="mbRoot"></div></div>`;
  const root=host.querySelector('#mbRoot');
  const els={};
  function mk(o,parentX,isRoot){
   const e=document.createElement('div');e.className='mb-n';els[o.id]=e;
   const relX=isRoot?0:o.x-parentX, relY=isRoot?28:H;
   e.dataset.rx=relX;e.dataset.ry=relY;
   const s=document.createElement('div');s.className='mb-str';s.style.top=(-relY)+'px';s.style.height=relY+'px';e.appendChild(s);
   if(o.leaf){const c=document.createElement('div');c.className='mb-card';c.innerHTML=`<div class="f">${o.n}</div><div class="b">${o.n}</div>`;e.appendChild(c)}
   else{const a=o.k[0].x-o.x,b=o.k[1].x-o.x;const bar=document.createElement('div');bar.className='mb-bar';bar.style.left=a+'px';bar.style.width=(b-a)+'px';e.appendChild(bar);
    o.k.forEach(k=>e.appendChild(mk(k,o.x,false)));
    const kn=document.createElement('button');kn.type='button';kn.className='mb-k';kn.textContent='{ }';kn.setAttribute('aria-label','Flip this rod');
    kn.onclick=ev=>{ev.stopPropagation();if(solved)return;flip[o.id]^=1;place();read();check()};e.appendChild(kn)}
   return e}
  const top=mk(R,0,true); root.appendChild(top);
  function place(){nodes.forEach(o=>{const e=els[o.id];if(!e)return;const f=o.leaf?0:flip[o.id];e.style.transform=`translate3d(${e.dataset.rx}px,${e.dataset.ry}px,0) rotateY(${f*180}deg)`})}
  function lin(o,p){if(o.leaf)return[o.n];const q=p^flip[o.id];const k=q?[o.k[1],o.k[0]]:o.k;return lin(k[0],q).concat(lin(k[1],q))}
  function read(){readEl.textContent=lin(R,0).join(' ')}
  function fit(){const w=host.clientWidth||340;const sc=Math.min(1,(w-48)/((R.hi-R.lo)+SP));root.style.transform=`scale(${sc}) rotateY(${theta}deg)`;root.dataset.sc=sc}
  let tmr=null;
  function check(){clearTimeout(tmr);tmr=setTimeout(async()=>{const s=lin(R,0).join(' ');const ok=await quietCheck(s,PUZZLES[23].enc);if(!ok||solved)return;solved=true;
   msg.textContent='It reads. Now watch it from behind…';const a=v.querySelector('#a');a.value=s;
   const rv=v.querySelector('#rv');new MutationObserver((m,obs)=>{if(rv.querySelector('.reveal')){obs.disconnect();
    try{const st=JSON.parse(localStorage.getItem('ugwy')||'{}');if(st[23]){st[23].flips={...flip};localStorage.setItem('ugwy',JSON.stringify(st))}}catch{}}}).observe(rv,{childList:true});
   v.querySelector('#f').requestSubmit();
   setTimeout(()=>{theta=180;fit();setTimeout(()=>{msg.innerHTML=`From behind, every rod is mirrored: <span class="mono">${lin(R,0).slice().reverse().join(' ')}</span>. That’s Sandish word order from Dec 18 (<i>sarid dum · kissa thalin ra · sanazm</i>). Sandish was English seen from behind all along: same structure, every head on the other side.`},2500)},900)},350)}
  // drag to turn
  let dx0=null,th0=0;
  host.addEventListener('pointerdown',e=>{if(e.target.closest('.mb-k'))return;dx0=e.clientX;th0=theta;root.style.transition='none';host.setPointerCapture(e.pointerId);host.style.cursor='grabbing'});
  host.addEventListener('pointermove',e=>{if(dx0==null)return;theta=th0+(e.clientX-dx0)*.6;fit()});
  const end=()=>{if(dx0==null)return;dx0=null;root.style.transition='';host.style.cursor='grab'};
  host.addEventListener('pointerup',end);host.addEventListener('pointercancel',end);
  addEventListener('resize',fit);
  place();read();fit();
  if(done){msg.textContent='Solved. Drag it round to see the Sandish side.'}
 },
 enc:{salt:"PxuTbMzon490xMtbGL6hTQ==",iv:"VYR4HUAkEQiniTLy",ct:"ofg0MMmcusP5U4rdINyChFOQf8zs5CCbrWxsy8TbYtR7pOTillceL9Hrk/DSWdcfaCHSoozVHmZbaqQ4q4RqHWkbiRds3yxrQa1XDooAA/TpZg6L2ZvaOIfWAHEazCl9gLSdjfZd96yoqv/UpbI6bj23rSLsFiCWvANGyOExkuObn0MBQcn6S+PuYZQQ5BimeErp1CsRqmuVO7+dpAhLxXiCDrWbT5xpmRFu7xp9NeibcXJtIjaLTEFiJKN7Rh0r+pBShYE1BrYtfvuc6qf+1DJLalWgkOM6e5aK6fTDIP5JNn0tkQBZp7dcqYvw0XbWMgroKDlmCEsLUisyJtZ6CWeBMxSKb9jP9kGo/iSYDGyEA36Idhl14qxtwup0shrtPCbKdaveh/vOjHpMXBIrsGMpAHIiBIY6aqKD9VkuaN5BGysYJ4GQsVqSPFBRjc3PWMmP4XpQoBavr5kSWCFSkcxljr8g8d0JbSYlq4NwkpOArpdY5WkjBaJ2nGXn0ZW+tzfjgPVXUnvFDM8YJ4UUcafglcHLa+w9J5qyZgcy85smihEhplbuWtnKRR2S5Cu7nWKkT8GZLvhWEDeHqit/TRkgL6kLxJLbzmzWolBIeIgonMXSkmsWQ6glg7olRICZy7WtirMJzZh1yJxsBJGQNzdKWHUMQ/SJVhLZ9EWjvpaq1T1oQSwtMVhDfUCHYCpChpwWhxLeW9uWeZO/y4MHuzFHhsmTItZ7nVpnzjbErDj+Q0UgC5cT+PARVvTOwnRPUzv/jUT3xxvIMAyY1lC/mIdbnAYvcOUXL3Kifze5RKKgzxxp5dnESiOuyG0gDu9xEWqY9Rsrb8K+22OG088TIdH5rchj+bpbIyQjOVi81vxsc9pyyOf8qyeh39Fwv5dme1Bbkd8M1J23ENCwRE1BdmBNw7Xqbs0ZXVSJArN7nisN/sLzkIEDqO6L2ZC61liUqZeP3lpesV1eUI2zX51skU0SsnMSbHWLcpqhJeXxNKHMPjVvJTULR8HZpUxFEM1ljtKBCap51HTSTVH13/amnTfofs39Sx4Zn5Ln1C7bfqBx3gnsY7rqMIX+DghV+gVcIy9tDVU3jiX981iSq1pyG0RYZQlRLv2FK+9HTNguZx5nHTOL+WXjhfCHwBP/2k89Fog8XzkkInlgVep+VRZxatK4CpbOfryDV7BGBTMMFJy51lh2XLDJldt4dtQ8oqOGGldaW/fFYjfxpnwXyRES4IMX7HcfVlIADlFGjjOHxXYySz4xsx+eqUB+Pa5c5nkVlH8h"}
};

// Day 25: Christmas. The Present: a 3D gift box with one word per side in phonetic transcription (his accent). Key in notes/PLAN.md.
PUZZLES[25] = {
 wrong:'Not quite. Read it the way he’d say it.',
 intro:`Feliz Navidad. There’s a present under the tree. Each side has one word on it, in phonetic transcription, in a certain Spanish lover boy’s accent. Turn it, read all six in order, and type what he’s saying in plain English.`,
 body:`<div id="gx" style="position:relative;height:300px;border-radius:14px;background:radial-gradient(ellipse at 50% 30%,#3d1a37,#1c0b18 75%);perspective:800px;touch-action:none;cursor:grab;user-select:none;overflow:hidden"></div>
<div style="display:flex;gap:8px;justify-content:center;margin-top:10px">${['←','↑','↓','→'].map(a=>`<button type="button" class="chip" data-gx="${a}" style="min-width:44px;min-height:44px;cursor:pointer">${a}</button>`).join('')}</div>
<p id="gxMsg" class="hint" style="min-height:1.4em;text-align:center"></p>`,
 hints:['Brackets mean phonetics. Spanish speakers often say [ʝ] for English y, and their vowels don’t distinguish ship from sheep.','Six words, and he’s away for Christmas.'],
 onShow(v, done){
  const host=v.querySelector('#gx'), msg=v.querySelector('#gxMsg');
  const W=['ai','wis','ai','was','wiθ','ʝu'];
  const S=150, h=S/2;
  const faces=[['f',`translateZ(${h}px)`,0],['r',`rotateY(90deg) translateZ(${h}px)`,1],['bk',`rotateY(180deg) translateZ(${h}px)`,2],['l',`rotateY(-90deg) translateZ(${h}px)`,3],['t',`rotateX(90deg) translateZ(${h}px)`,4],['bo',`rotateX(-90deg) translateZ(${h}px)`,5]];
  const paper='repeating-linear-gradient(45deg,#ff7a9c 0 14px,#f26a8e 14px 28px)';
  host.innerHTML=`<style>
.gx-c{position:absolute;left:50%;top:50%;width:${S}px;height:${S}px;margin:-${h}px 0 0 -${h}px;transform-style:preserve-3d;transition:transform .6s ease}
.gx-f{position:absolute;inset:0;background:${paper};border:2px solid #c94b70;display:grid;place-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.gx-f::before,.gx-f::after{content:'';position:absolute;background:#5fe0bf}
.gx-f::before{left:calc(50% - 9px);top:0;bottom:0;width:18px}.gx-f::after{top:calc(50% - 9px);left:0;right:0;height:18px}
.gx-w{position:relative;z-index:1;background:#fbf7fa;color:#3b0f31;border-radius:12px;padding:8px 14px;font:600 24px 'Noto Sans Mono',monospace;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.gx-n{position:absolute;z-index:1;top:8px;left:8px;width:24px;height:24px;border-radius:50%;background:#ffd34d;color:#3b0f31;font:700 13px 'Atkinson Hyperlegible',sans-serif;display:grid;place-items:center}
.gx-t{transition:transform 1.3s cubic-bezier(.3,1.3,.5,1)}
.gx-h{position:absolute;left:50%;top:50%;width:70px;height:64px;margin:-32px 0 0 -35px;transform:translateY(20px) scale(.2);opacity:0;transition:transform 1.6s cubic-bezier(.2,1.2,.4,1) .5s,opacity .6s .5s}
.gx-open .gx-h{transform:translateY(-105px) scale(1);opacity:1}
</style><div class="gx-c" id="gxC">${faces.map(([c,tr,i])=>`<div class="gx-f ${c==='t'?'gx-t':''}" style="transform:${tr}"><span class="gx-n">${i+1}</span><span class="gx-w">[${W[i]}]</span></div>`).join('')}<svg class="gx-h" viewBox="0 0 70 64"><path d="M35 60 L8 32 C-6 16 10 -6 35 14 C60 -6 76 16 62 32 Z" fill="#ff7a9c" stroke="#fbf7fa" stroke-width="3"/></svg></div>`;
  const cube=host.querySelector('#gxC');let rx=-18,ry=24;
  const set=()=>{cube.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`};set();
  v.querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{const a=b.dataset.gx;if(a==='←')ry-=90;if(a==='→')ry+=90;if(a==='↑')rx+=90;if(a==='↓')rx-=90;set()});
  let p0=null;
  host.addEventListener('pointerdown',e=>{p0=[e.clientX,e.clientY,rx,ry];cube.style.transition='none';host.setPointerCapture(e.pointerId)});
  host.addEventListener('pointermove',e=>{if(!p0)return;ry=p0[3]+(e.clientX-p0[0])*.5;rx=p0[2]-(e.clientY-p0[1])*.5;set()});
  const end=()=>{p0=null;cube.style.transition=''};host.addEventListener('pointerup',end);host.addEventListener('pointercancel',end);
  const open=()=>{rx=-22;ry=20;set();setTimeout(()=>{const lid=cube.querySelector('.gx-t');lid.style.transform=`translateY(-150px) translateZ(-30px) rotateX(70deg) translateZ(${h}px) rotateZ(-14deg)`;cube.classList.add('gx-open');msg.textContent='It’s open. Look inside ↓'},400)};
  if(done){open();return}
  const rv=v.querySelector('#rv');new MutationObserver((m,o)=>{if(rv.querySelector('.reveal')){o.disconnect();open()}}).observe(rv,{childList:true});
 },
 enc:[{salt:"cTYWCGwukxmA7UOzw13i7Q==",iv:"8C1IXrDpIYB+CQpy",ct:"i6MAdTBM8GWL7LYNPj6sj+LiCU+6RMx+GknzACUxAMkqatm3SbvDRwGiW7AQpXOfEhLecUo7Mt9B/+4eQv0yKiKceyNBO46XzOUtR+j+uAlD1D+6sD2lIxogKwk4gPzA2INcE2jK8KY/vvL6r8fQWRbtbXahlJ3lATkOBT9nrXP5ONQnGPIUFs2x7oCXXVrpMMcU3WR3xFKQecjhqcU2KVGKaaUED0vvYjQlYIt6LyavvKpYY8jymie9im4CRqqmgbfzpEbvXNWGOxPo5U56ZGivvKZV5Qb0HrA7aJUYrwe431+2dqYuCdCwPXXIZkDBvJ6x3vPWFet0myMnKBWWKDwqRNFKwQ+qlzoqw5SsTRfFYjYQP41rClhkiKlvyPogefcPmjSNUqkmb7h63iEIfPFWlxqn6/Sy4ixzQkiG6nDcyl9IpFA9wInpxkWm+Unr1VGW7qUzSy2Tc4gA/CRfP7HhomFzAdvfOrVXAuQDihn3AVblXzpK6AUDFRwBcu30Sz9ffnXapioZbMK8SufB+odv+W6AVhdz+VooGIaX7qz1JDblnS0kd4l1Y87P6Cjz13RViHZlqvHnQNfg5u0/VsZegKeRqpXmn9kjZQPJtvM+RWDj2gLwQ3JFrkMkZrCBKIl+NgjwX2hzU6x6FBSBN2czhaLNSDrPij72WU+//VXVG2AenkoiYbRodqSbjIQINr8t/hrJjNnXXd2LNOB3Q0raiFen80c+4QBrt0UFFsNT6rrcnarRX8ATAtHBXYo536vdPSwaFQEFXKnncvwNVAwX5dYG4Z3D0kjKBKvQ/sGnDrbha9+i8FWiNSnbOk2daYB6j4y2CFgkPD/jG/MX/Y97cX/Wju4AoSNhQYsnRf2bdLrtsFuKDWUPBdei+RYfkN7wWjSMTQnIYb/rzG0GPMykinj8ETJP9nxPulQehNF0msy73Y3zcBYR/iRU0ww1ru7+zSnMipyCTL5LVYu2yXVaIu33kM0aQeB8JCRSz2YdyEdNkRgRzWfStJzNiFHpOfbs6KisUJhWLoEEtron6lC4Idvsib0enmvvyz633BOgqEcF8u0PXkdkWP/y5tAln8Q4IatEt2xqailpbJoOvT74cJp1Pjp9vc36YhLUNos8FR0I9ZljYEK1uojp/a+wHK4CymlZ04SQVXNC6MDmYGFb6+IOvAb5cQ=="},{salt:"jSdR9Aibuebe6uphCb/2Pw==",iv:"uA7nBYDjOdlysUTu",ct:"oNXETpIJCU2oEoeG8NrVGOwWuiuLmwy3RZ+AoW88ID7mrBrWpbOTfLR2llenLKcXIQUN0+UAUd5eZByhs+mrsx5rAYKLtEXif4rbg+JpUnwPQLpqb201xGVm9ldWDd6H31MqM9x/iYYgw28fcp/bIQdxhBrI3hz9asKgKnnCyhfn0n+erHoAeNn9CjY+TbaU4AeQkihEkKsehrJhRKKfY4ME/HTtCdW/vt0aQxlJ5W74uMyPDDz4/OFODyEg9AD5zQ5pzfBmItXxLOJJKTYhZHSO7r2LdPkrUwW4l+cSu0knRUNKoOpCk84srLu9GAhKRwfrmGgN48limL3VOZHFmznU1QUV2cXLMs0njV1jI3w1kIMuNbDHp1y2u/FRNfqDkY44pRCP/aKi9QDo73iToL1aiyv7h+fhfov3QUfC6pHSVPyZCAjCtDpTOXY33zv/J/LAn7S4vNOU3gX+hX9tFlIoSduWVLGdyNktY905w+WeOAFu4GXRlxWpuSPvlarCnV8KY1tagnIisxj1x9cOb5bTTYPvjyEGog4f+C8hY7shxbcSAywfGJ4Xa2MqtWTLD3ogp/UdrKJEjBRK778IbWlnrzxLY8bUZalujJu483hJInjhX4NNIb8pRS3FT069zoLfTgfP8kPNCssxiNQxnFu6Z1F4IYgKgon2yT/c7TmMcLPvA7OZ0Cc8VRNoUN9G8o+XEgXxLh8kbIyXBkV1MYXMcFIyKEhXhiYJv+4xA9/33cRmLztDoAmUgWsUBYnt14P4DfDyinijPcq0zlGn5NaWGJtGvMbem98IwYqWmWyDVwSfM3Rp6ZS6mHWbVsYzcd33sejWlwRf9zToxH7QwQnlArO4Wi5AF/66cRWyMHvL4tG5CIMUilkvFkiNT5ZWnQSF4Lp4v6/G/c2Bd7vQ/h2WT+AJYdVHXuMjnArp8L5R5HSTN1IlsXIHYt9JlWNS/gooFR/tzdUS9PzUJ61Y24uw3FazofACyCa7jL87YsYW4qc5iXPFhNUniB1Al0aCyjGIxZFqq4N2th6TW6t1V3+xhG1rF7WnJkB1zj2yUxIfUrdH4/574DAC2ABrtzDLnAJQ8RRnfHbAeUqr/nDpTPsXcX3AnfgU+fIaaizG3aKtG5vJvZCHz++P9iWpI4KHWb4c0f/++tO4kjg88F9omoN/IoI94uCqQQ=="}]
};
