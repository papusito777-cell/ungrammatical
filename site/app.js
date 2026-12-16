// App engine: calendar, date gating (Europe/Berlin), answer check, progress. Content lives in days.js.
{
// Preview for Pau only: open the page with #preview-pau to see every day and the Encrypt tool (lasts for that tab).
const PREVIEW = (()=>{try{if(location.hash==='#preview-pau')sessionStorage.setItem('pv','1');return sessionStorage.getItem('pv')==='1'}catch{return false}})();
const $=s=>document.querySelector(s);
const store={get(){try{return JSON.parse(localStorage.getItem('ugwy')||'{}')}catch{return{}}},set(v){try{localStorage.setItem('ugwy',JSON.stringify(v))}catch{}}};
let solved=store.get();
const berlin=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
// Read the date every time, so a tab left open past midnight unlocks the new day.
const isOpen=d=>PREVIEW||berlin()>=`2026-12-${String(d).padStart(2,'0')}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function bar(){
 const w=Array(SLOTS).fill('');
 // A reveal fills one slot (slot: n) or several (slots: [n, m], word: "two words").
 Object.values(solved).forEach(r=>{if(!r)return;const ss=r.slots||(r.slot!=null?[r.slot]:[]),ws=r.slots?String(r.word).split(' '):[r.word];ss.forEach((x,i)=>w[x]=ws[i]||'')});
 $('#bar').innerHTML=w.map(x=>`<span class="slot ${x?'on':''}">${x?esc(x):'&nbsp;'}</span>`).join('');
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
function revealHTML(r){return `<div class="reveal"><div class="big">${esc(r.line)}</div>${r.art||''}<p style="margin:10px 0 0">New for the sentence: <b style="color:var(--mint)">${esc(r.word)}</b></p></div>`}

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
 $('#f').onsubmit=async e=>{e.preventDefault();$('#msg').textContent='Checking…';const v0=$('#a').value;let r=await tryOpen(v0,Z.enc);if(!r&&/\s/.test(v0.trim()))r=await tryOpen(v0.replace(/\s+/g,''),Z.enc);
  if(!r){$('#msg').textContent=Z.wrong||'Not quite.';return}
  $('#msg').textContent='Correct!';solved[d]=r;store.set(solved);$('#rv').innerHTML=revealHTML(r);bar();grid()};
 // Optional interactive hook: onShow(viewEl, alreadySolved) for days that need their own script.
 if(Z.onShow){try{Z.onShow(v,!!solved[d])}catch(err){console.error(err)}}
 bind();scrollTo(0,0);
}
function bind(){$('#back').onclick=()=>{location.hash=''}}
function route(){const m=location.hash.match(/^#day-(\d+)$/);if(m)show(+m[1]);else{grid();$('#view').hidden=true;$('#home').hidden=false}}
$('#grid').onclick=e=>{const t=e.target.closest('.tile');if(t&&!t.classList.contains('locked'))location.hash='day-'+t.dataset.d};
addEventListener('hashchange',route);

// snow
$('#snow').innerHTML=Array.from({length:40},()=>`<circle cx="${Math.random()*100}%" cy="${Math.random()*100}%" r="${1+Math.random()*2}" fill="#fff"/>`).join('');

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
