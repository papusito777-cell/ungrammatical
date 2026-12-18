// App engine: calendar, date gating (Europe/Berlin), answer check, progress. Content lives in days.js.
{
// Preview for Pau only: open the page with #preview-pau to see every day and the Encrypt tool (lasts for that tab).
const PREVIEW = (()=>{try{if(location.hash==='#preview-pau')sessionStorage.setItem('pv','1');return sessionStorage.getItem('pv')==='1'}catch{return false}})();
const $=s=>document.querySelector(s);
const store={get(){try{return JSON.parse(localStorage.getItem('ugwy')||'{}')}catch{return{}}},set(v){try{localStorage.setItem('ugwy',JSON.stringify(v))}catch{}}};
let solved=store.get();
// Dec 18 spelling fix (Ahmad → Ahmed) for anyone who solved it before the fix.
if(solved[18]&&typeof solved[18].line==='string'&&solved[18].line.includes('Ahmad')){solved[18].line=solved[18].line.replace('Ahmad','Ahmed');store.set(solved)}
const berlin=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
// Read the date every time, so a tab left open past midnight unlocks the new day.
const isOpen=d=>PREVIEW||berlin()>=`2026-12-${String(d).padStart(2,'0')}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// A reveal fills one slot (slot: n) or several (slots: [n, m], word: "two words").
const slotsOf=r=>r.slots||(r.slot!=null?[r.slot]:[]);
function words(){
 const w=Array(SLOTS).fill('');
 Object.values(solved).forEach(r=>{if(!r)return;const ws=r.slots?String(r.word).split(' '):[r.word];slotsOf(r).forEach((x,i)=>w[x]=ws[i]||'')});
 return w;
}
let fresh=[]; // slots filled by the last solve: they glow in the header when she goes back to the calendar
function bar(glow=[]){
 $('#bar').innerHTML=words().map((x,i)=>`<span class="slot ${x?'on':''} ${glow.includes(i)?'pop':''}">${x?esc(x):'&nbsp;'}</span>`).join('');
}
function grid(){
 $('#grid').innerHTML=DAYS.map(([d,b,k])=>{
  const dt=new Date(2026,11,d),open=isOpen(d),iso=`2026-12-${d}`;
  return `<button class="tile ${open?'':'locked'} ${solved[d]?'done':''} ${iso===berlin()?'today':''}" data-d="${d}" ${open?'':'aria-disabled="true"'}>
  <span class="w">${WD[dt.getDay()]} Dec</span><span class="d">${d}</span>${b?`<span class="b">${b}</span>`:''}<span class="t">${open?k:'Locked'}</span></button>`}).join('');
}

const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ub64=a=>btoa(String.fromCharCode(...new Uint8Array(a)));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
async function key(ans,salt){
 const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(ans)),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function tryOpen(ans,enc){
 try{const k=await key(ans,b64(enc.salt));const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(enc.iv)},k,b64(enc.ct));return JSON.parse(new TextDecoder().decode(pt))}catch{return null}
}

// r.art: optional drawing (authored html/svg, stored encrypted with the reveal).
// The reveal shows the line, an optional drawing, and the hidden sentence so far with this day's word(s) lit up.
function revealHTML(r,isNew){
 const mine=slotsOf(r),n=Object.values(solved).filter(Boolean).length;
 const mini=words().map((x,i)=>`<span class="${x?'on':''}${mine.includes(i)?' me':''}${isNew&&mine.includes(i)?' drop':''}">${x?esc(x):''}</span>`).join('');
 return `<div class="reveal"><div class="big">${esc(r.line)}</div>${r.art||''}<div class="mini" aria-label="The hidden sentence so far">${mini}</div><p style="margin:10px 0 0">New for the sentence: <b style="color:var(--mint)">${esc(r.word)}</b> <span style="opacity:.75">· ${n} of ${DAYS.length} days solved</span></p></div>`;
}
const YAY=['✓ Correct!','✓ Grammatical!','✓ Well-formed!','✓ Correct!'];

// Renders one day. A day with an entry in PUZZLES is playable; otherwise its MOCK placeholder shows.
// Puzzle fields: intro (html), items? [{scene, s, o:[[letter, text]]}], body? (html), hints [..], hintHours? [6,12], wrong? (msg), enc {salt,iv,ct}
function show(d){
 const meta=DAYS.find(x=>x[0]==d);
 if(!meta||!isOpen(d)){location.hash='';return}
 $('#home').hidden=true;const v=$('#view');v.hidden=false;
 const head=`<button class="back" id="back">← All days</button><h2>December ${d}${meta[1]?` · ${meta[1]}`:''}</h2><p class="kind">${meta[2]}</p>`;
 const Z=PUZZLES[d];
 if(!Z){v.innerHTML=head+`<div class="panel">${MOCK[d]||''}<p style="margin-bottom:0"><span class="ph">placeholder</span> Layout preview. Puzzle data comes later.</p></div>`;bind();scrollTo(0,0);return}
 const items=Z.items||[], n=items.length;
 v.innerHTML=head+`<p>${Z.intro||''}</p>`
 +items.map((it,i)=>`<div class="panel"><div style="font-weight:700;color:var(--mute)">${i+1} of ${n}</div>${it.scene||''}<div class="sent">${it.s}</div><div class="opts">${it.o.map(([l,t])=>`<button class="opt" aria-pressed="false" data-i="${i}" data-l="${l}"><span class="l">${l}</span><code>${t}</code></button>`).join('')}</div></div>`).join('')
 +(Z.body?`<div class="panel">${Z.body}</div>`:'')
 +`<div class="panel" id="ansPanel"><b>Your answer</b>${n?`<p class="mono" id="picked" style="margin:4px 0;letter-spacing:.3em">${Array(n).fill('_').join(' ')}</p>`:''}<form class="ans" id="f"><input id="a" autocomplete="off" placeholder="Type your answer" aria-label="Answer"><button class="go">Check</button></form><div class="msg" id="msg"></div>
 <div class="hints">${(Z.hints||[]).map((h,i)=>`<button type="button" data-h="${i}">Hint ${i+1}</button>`).join('')}</div><div id="hs"></div><div id="rv">${solved[d]?revealHTML(solved[d]):''}</div></div>`;
 const pick=Array(n).fill('_');
 v.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;v.querySelectorAll(`.opt[data-i="${i}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));pick[i]=b.dataset.l;$('#picked').textContent=pick.join(' ')});
 const start=new Date(`2026-12-${d}T00:00:00+01:00`).getTime(),hrs=Z.hintHours||[6,12];
 v.querySelectorAll('[data-h]').forEach(b=>{const i=+b.dataset.h,at=start+(hrs[i]||0)*36e5;if(!PREVIEW&&Date.now()<at){b.disabled=true;b.textContent+=` · ${new Date(at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}`}
  b.onclick=()=>{$('#hs').insertAdjacentHTML('beforeend',`<p class="hint">${Z.hints[i]}</p>`);b.disabled=true}});
 $('#f').onsubmit=async e=>{e.preventDefault();$('#msg').className='msg';$('#msg').textContent='Checking…';const v0=$('#a').value;const encs=Array.isArray(Z.enc)?Z.enc:[Z.enc];let r=null;for(const e of encs){r=await tryOpen(v0,e);if(!r&&/\s/.test(v0.trim()))r=await tryOpen(v0.replace(/\s+/g,''),e);if(r)break}
  if(!r){$('#msg').className='msg no';$('#msg').textContent=Z.wrong||'Not quite.';const f=$('#f');f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');return}
  $('#msg').className='msg ok';$('#msg').textContent=YAY[Math.floor(Math.random()*YAY.length)];solved[d]=r;store.set(solved);$('#rv').innerHTML=revealHTML(r,true);fresh=slotsOf(r);bar();grid();
  try{navigator.vibrate&&navigator.vibrate([25,40,70])}catch{}
  const rv=$('#rv .reveal');rv.classList.add('new');rv.scrollIntoView({behavior:calm()?'auto':'smooth',block:'center'});setTimeout(()=>celebrate(rv),350)};
 // Optional interactive hook: onShow(viewEl, alreadySolved) for days that need their own script.
 if(Z.onShow){try{Z.onShow(v,!!solved[d])}catch(err){console.error(err)}}
 bind();scrollTo(0,0);
}
function bind(){$('#back').onclick=()=>{location.hash=''}}
function route(){const m=location.hash.match(/^#day-(\d+)$/);if(m)show(+m[1]);else{grid();if(fresh.length){bar(fresh);fresh=[]}$('#view').hidden=true;$('#home').hidden=false}}
$('#grid').onclick=e=>{const t=e.target.closest('.tile');if(t&&!t.classList.contains('locked'))location.hash='day-'+t.dataset.d};
addEventListener('hashchange',route);

const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// Hearts and sparkles burst out of the reveal when a day is solved.
function celebrate(el){
 if(calm()||!el)return;const r=el.getBoundingClientRect(),box=document.createElement('div');
 box.className='burst';box.style.left=r.left+scrollX+r.width/2+'px';box.style.top=r.top+scrollY+Math.min(r.height/2,120)+'px';
 const ch=['♥','✦','♥','❄','♥','✧'],col=['#ff7a9c','#5fe0bf','#fbf7fa','#ffc94d'];
 for(let i=0;i<30;i++){const s=document.createElement('span');s.textContent=ch[i%ch.length];s.style.color=col[i%4];s.style.fontSize=14+Math.random()*18+'px';box.appendChild(s);
  const a=Math.random()*Math.PI*2,dist=90+Math.random()*150,dx=Math.cos(a)*dist,dy=Math.sin(a)*dist*.8-50,rot=(Math.random()-.5)*160;
  s.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1,easing:'cubic-bezier(.15,.85,.3,1)'},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${rot/2}deg) scale(1.1)`,opacity:1,offset:.55,easing:'ease-in'},{transform:`translate(calc(-50% + ${dx*1.1}px),calc(-50% + ${dy+90}px)) rotate(${rot}deg) scale(.9)`,opacity:0}],{duration:1900+Math.random()*600,delay:Math.random()*150,fill:'both'})}
 document.body.appendChild(box);setTimeout(()=>box.remove(),3000);
}

// Falling snow in the header.
function snow(){
 const sv=$('#snow'),H=$('.hero').offsetHeight;
 sv.innerHTML=Array.from({length:55},()=>{const r=.8+Math.random()*2.2;return `<g><circle cx="${Math.random()*100}%" cy="-6" r="${r.toFixed(1)}" fill="#fff" opacity="${(.45+r/5).toFixed(2)}"/></g>`}).join('');
 if(calm()){sv.querySelectorAll('circle').forEach(c=>c.setAttribute('cy',Math.random()*H));return}
 sv.querySelectorAll('g').forEach(g=>{const c=g.firstChild,r=+c.getAttribute('r'),d=(16-r*3+Math.random()*6)*1000;
  c.animate([{transform:'translateY(0)'},{transform:`translateY(${H+12}px)`}],{duration:d,iterations:Infinity,delay:-Math.random()*d});
  const w=3000+Math.random()*3000,sx=4+Math.random()*8;g.animate([{transform:`translateX(-${sx}px)`},{transform:`translateX(${sx}px)`}],{duration:w,iterations:Infinity,direction:'alternate',easing:'ease-in-out',delay:-Math.random()*w})});
}
snow();let snowT;addEventListener('resize',()=>{clearTimeout(snowT);snowT=setTimeout(snow,300)});

// encrypt tool (preview only)
if(PREVIEW){$('#pv').hidden=false;
 $('#tool').onclick=()=>$('#dlg').showModal();$('#eX').onclick=()=>$('#dlg').close();
 $('#eGo').onclick=async()=>{const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const k=await key($('#eA').value,salt);const sl=$('#eS').value.split(',').map(Number),o={line:$('#eL').value,word:$('#eW').value};if(sl.length>1)o.slots=sl;else o.slot=sl[0];const pt=new TextEncoder().encode(JSON.stringify(o));
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,pt);$('#eOut').value=JSON.stringify({salt:ub64(salt),iv:ub64(iv),ct:ub64(ct)})};
 $('#eCp').onclick=async()=>{try{await navigator.clipboard.writeText($('#eOut').value)}catch{$('#eOut').select()}};
}
bar();grid();route();
}
