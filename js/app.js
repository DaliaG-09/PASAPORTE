{

const NAME={en:'inglés',de:'alemán'},LANGN={en:'English',de:'German'},LVL={en:'A2-B1',de:'A1'};
const INT=[0,1,3,7,14,30];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dk=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return dk(d)};
let S={log:{},done:{},cards:[],lang:'en'};
let ref=null,saving=false,again=false;

const rays=[];for(let i=0;i<18;i++){const a=i*20,l=i%2?78:94;rays.push(`<path d="M-9 -60 L0 -${l} L9 -60Z" transform="rotate(${a})"/>`)}
$$('#sSun .rays').forEach(g=>g.innerHTML=rays.join(''));

function load(){try{const v=JSON.parse(localStorage.getItem('pasaporte')||'null');if(v)S=Object.assign(S,v)}catch(e){}}
async function save(){try{localStorage.setItem('pasaporte',JSON.stringify(S))}catch(e){}
  if(!ref)return;if(saving){again=true;return}saving=true;
  try{await ref.set(JSON.parse(JSON.stringify(S)))}catch(e){$('#saveNote').textContent='No se pudo guardar en la nube; queda en este navegador.'}
  saving=false;if(again){again=false;save()}}
function logMin(l,m){const k=dk();S.log[k]=S.log[k]||{en:0,de:0,se:0};S.log[k][l]=(S.log[k][l]||0)+m;save();renderHome()}
function totals(){let t={en:0,de:0,se:0};for(const v of Object.values(S.log))for(const k in t)t[k]+=v[k]||0;return t}

const ROT=[-5,4,-3,5,-4,3];
function streak(){let c=0,d=new Date();const has=k=>{const v=S.log[k];return v&&(v.en+v.de+v.se)>0};if(!has(dk(d)))d.setDate(d.getDate()-1);while(has(dk(d))){c++;d.setDate(d.getDate()-1)}return c}
function countTo(el,to){const from=+el.textContent||0;if(from===to){el.textContent=to;return}const t0=performance.now();const st=t=>{const p=Math.min(1,(t-t0)/700);el.textContent=Math.round(from+(to-from)*p);if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
function photo(L){const a=L==='en'?'#378ADD':'#E24B4A',b=L==='en'?'#185FA5':'#A32D2D';
 const town=L==='en'?`<rect x="14" y="70" width="22" height="60" fill="${a}"/><rect x="40" y="46" width="26" height="84" fill="${b}"/><rect x="70" y="80" width="18" height="50" fill="${a}"/><rect x="92" y="56" width="24" height="74" fill="${b}"/><rect x="120" y="76" width="28" height="54" fill="${a}"/><rect x="152" y="60" width="20" height="70" fill="${b}"/>`:`<path d="M14 130 V84 L34 66 L54 84 V130Z" fill="${a}"/><path d="M58 130 V74 L80 54 L102 74 V130Z" fill="${b}"/><path d="M106 130 V88 L124 72 L142 88 V130Z" fill="${a}"/><rect x="146" y="58" width="16" height="72" fill="${b}"/><path d="M146 58 L154 38 L162 58Z" fill="${b}"/>`;
 return `<svg viewBox="0 0 180 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="150" cy="30" r="14" fill="#FAC775" class="sunp"/><g class="cloud" opacity=".85"><ellipse cx="20" cy="30" rx="18" ry="6" fill="#fff"/><ellipse cx="32" cy="25" rx="12" ry="6" fill="#fff"/></g>${town}</svg>`}
function pcard(u,i,showMark){const L=u.l,done=S.done[u.id];return `<button class="pc2 ${L}" data-go="${u.id}" style="--r:${ROT[i%6]}deg;animation-delay:${i*130}ms" aria-label="${esc(u.t)}${done?', sellada':''}">
 <div class="ph">${photo(L)}</div><span class="city">${CITY[u.id]||''}</span><b>${esc(SHORT[u.id])}</b><span class="small" style="color:#5b6488;font-family:Lora,Georgia,serif">${esc(u.t)} · ${u.lvl}</span>
 ${showMark&&done?`<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="4" style="color:var(--c)" opacity=".85"/><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" style="color:var(--c)" stroke-width="1.5" opacity=".85"/><text x="50" y="56" text-anchor="middle" font-family="Special Elite" font-size="15" fill="currentColor" style="color:var(--c)">SELLADA</text></svg>`:''}</button>`}
function initJar(){$('#jar').innerHTML=`<defs><clipPath id="jc"><rect x="20" y="34" width="120" height="156" rx="14"/></clipPath></defs>
 <rect x="20" y="34" width="120" height="156" rx="14" fill="#E6F1FB" stroke="#0C447C" stroke-width="3"/>
 <g clip-path="url(#jc)"><g id="liq" style="transform:translateY(190px);transition:transform 1.1s cubic-bezier(.3,1.4,.5,1)">
  <rect x="0" y="4" width="160" height="200" fill="#378ADD"/>
  <g class="slosh"><path d="M-60 6 ${'q15 -8 30 0 t30 0 '.repeat(5)} V20 H-60Z" fill="#85B7EB"/></g>
  <circle class="bub" cx="50" cy="110" r="5" fill="#B5D4F4"/><circle class="bub" style="animation-delay:1.2s" cx="104" cy="130" r="4" fill="#B5D4F4"/><circle class="bub" style="animation-delay:2.1s" cx="76" cy="150" r="6" fill="#B5D4F4"/></g></g>
 <rect x="20" y="34" width="120" height="156" rx="14" fill="none" stroke="#0C447C" stroke-width="3"/><rect x="32" y="46" width="9" height="100" rx="4.5" fill="#fff" opacity=".55"/>
 <g class="lid"><rect x="12" y="18" width="136" height="22" fill="#185FA5"/><rect x="12" y="18" width="136" height="6" fill="#0C447C"/></g>
 <text id="jarTxt" x="80" y="172" text-anchor="middle" font-family="Lora,Georgia,serif" font-size="24" fill="#fff">0 min</text>`}
let firstHome=true;
const DIAS=['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'],MESES=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
function solRacha(sk){let s='';for(let i=0;i<12;i++){const on=i<Math.min(sk,12);s+=`<path d="M-10 -58 L0 -${i%2?84:96} L10 -58Z" transform="rotate(${i*30})" fill="${on?'#EF9F27':'#FAEEDA'}" stroke="${on?'#D85A30':'#e4dccb'}" stroke-width="2"/>`}
 return `<g class="rays">${s}</g><circle r="54" fill="#FAC775" stroke="#EF9F27" stroke-width="4"/><path d="M8 -44 A46 46 0 1 0 8 44 A34 34 0 1 1 8 -44Z" fill="#185FA5"/><path d="M-26 -8 q6 6 12 0" fill="none" stroke="#FAEEDA" stroke-width="3" stroke-linecap="round"/><path d="M-30 20 q8 4 16 -2" fill="none" stroke="#FAEEDA" stroke-width="3" stroke-linecap="round"/>`}
function npc(u,i){const L=u.l;return `<button class="npc ${L}${firstHome?' entra':''}" data-go="escena-${u.id}" style="--r:${i?4:-5}deg;--i:${i}" aria-label="${esc(u.t)}">
 <span class="cinta" aria-hidden="true"></span><span class="ph">${photo(L)}</span>
 <span class="city">${CITY[u.id]||''} · ${u.lvl}</span><b>${esc(SHORT[u.id])}</b><span class="desc">${esc(u.t)}</span>
 <span class="estampilla" aria-hidden="true"><svg viewBox="0 0 40 40"><use href="#${L==='en'?'sOr':'sLe'}" x="4" y="4" width="32" height="32"/></svg></span></button>`}
function frasesTodas(){return UNITS.flatMap(u=>u.c.map(c=>({f:c[0],b:c[1],l:u.l})))}
let fraseIx=null;
function renderFrase(){const all=frasesTodas();if(fraseIx===null){let h=0;for(const ch of dk())h=(h*31+ch.charCodeAt(0))>>>0;fraseIx=h%all.length}
 const c=all[fraseIx%all.length],have=S.cards.some(k=>k.f===c.f);
 $('#frase').innerHTML=`<span class="cinta" aria-hidden="true"></span><b>Frase del día · ${c.l==='en'?'inglés':'alemán'}</b><span class="fr">${esc(c.f)}</span><span class="es">${esc(c.b)}</span>
 <span class="facts"><button type="button" id="fOir">Oír</button><button type="button" id="fAdd"${have?' disabled':''}>${have?'Ya está en tarjetas':'A tarjetas'}</button><button type="button" id="fOtra">Otra</button></span>`;
 $('#fOir').onclick=()=>speak(c.f,c.l);
 $('#fAdd').onclick=e=>{if(!S.cards.some(k=>k.f===c.f))S.cards.push({id:'d'+Date.now(),f:c.f,b:c.b,l:c.l,box:0,due:dk()});save();e.target.textContent='Ya está en tarjetas';e.target.disabled=true};
 $('#fOtra').onclick=()=>{fraseIx++;const n=$('#frase');n.classList.remove('nueva');void n.offsetWidth;n.classList.add('nueva');renderFrase()}}
function renderHome(){const today=S.log[dk()]||{en:0,de:0,se:0};const tm=Math.round(today.en+today.de+today.se),sk=streak();
 countTo($('#streak'),sk);$('#dias').textContent=sk===1?'día':'días';
 countTo($('#sunN'),sk);$('#sunDias').textContent=sk===1?'día':'días';$('#solRacha').innerHTML=solRacha(sk);
 const now=new Date(),hr=now.getHours();$('#hello').textContent=(hr<12?'Buenos días':hr<19?'Buenas tardes':'Buenas noches')+', Dalia';
 $('#fecha').innerHTML=`<span>${DIAS[now.getDay()]}</span><b>${now.getDate()}</b><span>${MESES[now.getMonth()]}</span>`;
 const due=S.cards.filter(c=>c.due<=dk()).length;
 const nextEn=UNITS.find(u=>u.l==='en'&&!S.done[u.id]),nextDe=UNITS.find(u=>u.l==='de'&&!S.done[u.id]);
 S.checks=S.checks||{};const ck=S.checks[dk()]||{};
 const B=[
  {t:'en',sub:'INGLÉS · 40 MIN',title:nextEn?SHORT[nextEn.id]+' + conversar':'Charla libre',go:nextEn?'escena-'+nextEn.id:'conversar',p:today.en/40,auto:today.en>=40},
  {t:'de',sub:'ALEMÁN · 20 MIN',title:nextDe?SHORT[nextDe.id]:'Charla libre',go:nextDe?'escena-'+nextDe.id:'conversar',p:today.de/20,auto:today.de>=20},
  {t:'ca',sub:'TARJETAS · REPASO',title:due?`${due} por repasar`:(S.cards.length?'Todo repasado':'Aún sin tarjetas'),go:'tarjetas',p:due?0:(S.cards.length?1:0),auto:due===0&&S.cards.length>0},
  {t:'se',sub:'SERIES · OPCIONAL',title:'Un episodio',go:'series',p:today.se/10,auto:today.se>=10}];
 $('#boletos').innerHTML=B.map((b,i)=>{const done=b.auto||!!ck[i];return `<div class="boleto t-${b.t}${done?' hecho':''}${firstHome?' entra':''}" style="--i:${i}">
  <button type="button" class="bmain" data-go="${b.go}"><span class="bsub">BOLETO · ${b.sub}</span><b>${esc(b.title)}</b><span class="bbar"><i style="width:${Math.round(Math.min(1,b.p)*100)}%"></i></span></button>
  <button type="button" class="btalon" data-ck="${i}" aria-pressed="${done}" aria-label="Marcar como hecho"><span>${i+1}</span></button>
  ${done?'<span class="bsello" aria-hidden="true">HECHO</span>':''}</div>`}).join('');
 $$('#boletos .bmain').forEach(b=>b.onclick=()=>location.hash=b.dataset.go);
 $$('#boletos .btalon').forEach(b=>b.onclick=()=>{const k=dk(),i=b.dataset.ck;S.checks[k]=S.checks[k]||{};S.checks[k][i]=!S.checks[k][i];for(const d in S.checks)if(d<addDays(-7))delete S.checks[d];save();renderHome();const nb=$(`#boletos [data-ck="${i}"]`);if(nb&&S.checks[k][i])nb.closest('.boleto').classList.add('perfora')});
 const f=Math.min(1,tm/60),lvl=190-150*f;$('#liq').style.transform=`translateY(${lvl}px)`;$('#jarTxt').textContent=`${tm} min`;$('#jarTxt').setAttribute('fill',lvl<150?'#fff':'#0C447C');
 $('#jarCap').textContent=f>=1?'¡frasco lleno!':`${tm} de 60 min`;
 $('#next').innerHTML=(nextEn?npc(nextEn,0):'')+(nextDe?npc(nextDe,1):'')||'<p class="hand">¡Sellaste todas las escenas!</p>';
 const n=Object.keys(S.done).length;
 $('#sellos').innerHTML=UNITS.map((u,i)=>{const ok=!!S.done[u.id];return `<button type="button" class="sello ${u.l}${ok?' ok':''}" data-go="escena-${u.id}" style="--i:${i}" aria-label="${esc(u.t)}${ok?', sellada':''}">${ok?`<svg viewBox="0 0 40 40" aria-hidden="true"><use href="#${u.l==='en'?'sOr':'sLe'}" x="2" y="2" width="36" height="36"/></svg>`:''}<span>${esc(SHORT[u.id])}</span></button>`}).join('');
 $('#selCap').innerHTML=`mis sellos: <b>${n}</b> de ${UNITS.length}`;
 $$('#next [data-go],#sellos [data-go]').forEach(b=>b.onclick=()=>location.hash=b.dataset.go);
 renderFrase();
 firstHome=false}
function renderAll(){for(const L of ['en','de']){const box=$(L==='en'?'#allEn':'#allDe');box.innerHTML=UNITS.filter(u=>u.l===L).map((u,i)=>pcard(u,i,true)).join('');}
 $$('#v-postales [data-go]').forEach(b=>b.onclick=()=>location.hash='escena-'+b.dataset.go)}
initJar();
$('#frasco').onclick=e=>{if(e.target.closest('#pop2'))return;$('#pop2').classList.toggle('on')};
$('#frasco').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#pop2').classList.toggle('on')}};
let eyeRaf=0;window.addEventListener('pointermove',e=>{if(eyeRaf)return;eyeRaf=requestAnimationFrame(()=>{eyeRaf=0;const el=$('#eye');if(!el||!el.getBoundingClientRect().width)return;const r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,m=Math.min(10,d/20);$('#pupil').setAttribute('transform',`translate(${dx/d*m} ${dy/d*m})`)})});
function confetti(){for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';const a=Math.random()*Math.PI*2,dist=180+Math.random()*260;s.style.setProperty('--dx',Math.cos(a)*dist+'px');s.style.setProperty('--dy',Math.sin(a)*dist-120+'px');s.style.setProperty('--rot',(Math.random()*720-360)+'deg');s.style.animationDelay=Math.random()*150+'ms';s.innerHTML=`<svg width="34" height="34" aria-hidden="true"><use href="#${['sOr','sLe','sSt','sBb'][i%4]}" width="34" height="34"/></svg>`;document.body.append(s);setTimeout(()=>s.remove(),1800)}}

function sealFx(L){const d=document.createElement('div');d.className='drop';d.innerHTML=`<svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="96" fill="none" stroke="${L==='en'?'#1f45b0':'#b8560c'}" stroke-width="8"/><circle cx="110" cy="110" r="80" fill="none" stroke="${L==='en'?'#1f45b0':'#b8560c'}" stroke-width="3"/><use href="#sOr" x="60" y="40" width="100" height="100"/><text x="110" y="172" text-anchor="middle" font-family="Special Elite" font-size="22" fill="${L==='en'?'#1f45b0':'#b8560c'}">SELLADA</text></svg>`;document.body.append(d);setTimeout(()=>d.remove(),1500);confetti()}
function openUnit(id){const u=UNITS.find(x=>x.id===id),v=$('#v-escena');if(!u){location.hash='ruta';return}const L=u.l;
 v.innerHTML=`<a href="#ruta" class="tag" style="text-decoration:none;margin-top:10px">← volver a la mesa</a>
 <div class="uv"><div class="paper post"><svg width="100%" height="46" aria-hidden="true" style="display:block"><rect width="100%" height="46" fill="url(#azu)"/></svg><div class="in">
 <span class="type small">${NAME[L].toUpperCase()} · ${u.lvl}</span><h2>${esc(u.t)}</h2>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="playAll">Oír todo el diálogo</button><button class="btn" id="tgEs">Ocultar traducción</button></div>
 <div class="dlg" id="dlg">${u.d.map((x,i)=>`<div class="ln${x[0]==='Dalia'?' me':''}"><span class="who">${esc(x[0])}</span><div><div>${esc(x[1])}</div><div class="es">${esc(x[2])}</div></div><button class="say" data-i="${i}">Oír</button></div>`).join('')}</div></div></div>
 <div style="display:grid;gap:24px">
 <div class="tip"><b>Truco de conversación</b>${esc(u.move)}</div>
 <div class="paper lined"><h3>Frases para llevarte</h3><p class="small mut" style="margin:0 0 6px">Escucha y repite cada una dos veces, imitando el ritmo.</p>${u.c.map((c,i)=>`<div class="chunk"><div><strong>${esc(c[0])}</strong><div class="small mut">${esc(c[1])}</div></div><button class="say" data-c="${i}">Oír</button></div>`).join('')}</div>
 <button class="btn pri" id="doRole">Hacer esta escena con Claude</button>
 <button class="btn" id="seal">${S.done[u.id]?'Ya está sellada':'Sellar escena (+15 min, frases a tarjetas)'}</button>
 <svg width="90" height="90" style="justify-self:end;transform:rotate(-12deg)" aria-hidden="true"><use href="#sSt"/></svg></div></div>`;
 $('#tgEs').onclick=e=>{$('#dlg').classList.toggle('hideEs');e.target.textContent=$('#dlg').classList.contains('hideEs')?'Mostrar traducción':'Ocultar traducción'};
 v.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>speak(u.d[b.dataset.i][1],L));
 v.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>speak(u.c[b.dataset.c][0],L));
 $('#playAll').onclick=()=>speak(u.d.map(x=>x[1]).join(' '),L);
 $('#doRole').onclick=()=>{$('#cLang').value=L;fillScen();$('#cScen').value=u.id;location.hash='conversar';startChat()};
 $('#seal').onclick=()=>{if(S.done[u.id])return;S.done[u.id]=dk();u.c.forEach(c=>{if(!S.cards.some(k=>k.f===c[0]))S.cards.push({id:u.id+'-'+c[0],f:c[0],b:c[1],l:L,box:0,due:dk()})});logMin(L,15);$('#seal').textContent='Ya está sellada';sealFx(L);renderCards()}}

let tts=null,dict=null,sample=null;
const IN_CLAUDE=!!window.claude;
// IA: dentro de claude.ai usa a Claude; en tu web usa la función de Vercel (api/gemini.js)
async function aiText(input,tier,json){if(sample){const r=await sample(input,{modelTier:tier});return r.text}
 const msgs=typeof input==='string'?[{role:'user',content:input}]:input;
 const ac=new AbortController(),to=setTimeout(()=>ac.abort(),45000);let r;try{r=await fetch('api/gemini',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:msgs,json:!!json}),signal:ac.signal})}catch(e){throw{code:e&&e.name==='AbortError'?'timeout':'http'}}finally{clearTimeout(to)}
 if(r.status===429)throw{code:'rate_limited'};if(!r.ok)throw{code:'http'};const d=await r.json();return d.text||''}
function pickVoice(l){try{const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(l));return vs.find(v=>/natural|google|online/i.test(v.name))||vs[0]||null}catch(e){return null}}
function webDict(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;let rec=null,fin=null,stf=null;
 return{start(){return new Promise((res,rej)=>{try{rec=new SR();rec.lang=cL==='de'?'de-DE':'en-US';rec.interimResults=false;rec.continuous=true;
  rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal&&fin)fin({text:e.results[i][0].transcript})};
  rec.onend=()=>stf&&stf({state:'idle'});rec.onerror=e=>{stf&&stf({state:'idle'});if(e.error==='not-allowed')rej({code:'not_granted'})};
  rec.start();stf&&stf({state:'listening'});res()}catch(e){rej(e)}})},
  stop(){try{rec&&rec.stop()}catch(e){}return Promise.resolve()},onFinal(f){fin=f},onState(f){stf=f}}}
async function speak(text,l){try{if(tts){await tts.speak(text,{language:l});return}}catch(e){}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=l==='en'?'en-US':'de-DE';const vv=pickVoice(l);if(vv)u.voice=vv;u.rate=.95;speechSynthesis.speak(u)}catch(e){}}

function fillScen(){const l=$('#cLang').value,prev=$('#cScen').value;$('#cScen').innerHTML=UNITS.filter(u=>u.l===l).map(u=>`<option value="${u.id}">${esc(u.t)}</option>`).join('')+FREE[l].map((f,i)=>`<option value="free${i}">${esc(f[0])}</option>`).join('');
 if([...$('#cScen').options].some(o=>o.value===prev))$('#cScen').value=prev;else{const nx=UNITS.find(u=>u.l===l&&!S.done[u.id]);if(nx)$('#cScen').value=nx.id}
 $$('#cLangs [data-cl]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cl===l)));renderChips();if(!cSc)renderWho()}
function renderChips(){const l=$('#cLang').value,v=$('#cScen').value;
 const chip=(id,t,top,done)=>`<button type="button" class="chip ${l}${id===v?' on':''}" data-sc="${id}" aria-pressed="${id===v}"><span class="cimg" aria-hidden="true"></span><span class="ctx"><span class="ctop">${esc(top)}</span><b>${esc(t)}</b></span>${done?'<span class="cdone" aria-label="sellada"></span>':''}</button>`;
 $('#scenes').innerHTML='<span class="grp">Escenas</span>'+UNITS.filter(u=>u.l===l).map(u=>chip(u.id,SHORT[u.id],(CITY[u.id]||'')+' · '+u.lvl,!!S.done[u.id])).join('')+'<span class="grp">Charla libre</span>'+FREE[l].map((f,i)=>chip('free'+i,f[0],'LIBRE',false)).join('');
 $$('#scenes [data-sc]').forEach(b=>b.onclick=()=>{$('#cScen').value=b.dataset.sc;renderChips()})}
$$('#cLangs [data-cl]').forEach(b=>b.onclick=()=>{$('#cLang').value=b.dataset.cl;fillScen()});
let conv=[],cL='en',cSc=null,busy=false;
function scenInfo(){const v=$('#cScen').value;const u=UNITS.find(x=>x.id===v);if(u)return{scen:u.scen,role:u.role,city:CITY[u.id]||''};const f=FREE[$('#cLang').value][+v.replace('free','')];return{scen:f[0],role:f[1],city:'CHARLA LIBRE'}}
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
function renderWho(){if(!cSc){$('#who').innerHTML=`<span class="av" aria-hidden="true">?</span><div><span class="wtop">ELIGE UNA ESCENA</span><b>¿Con quién hablas hoy?</b><span class="wsub">Elige a la izquierda y dale a «Empezar escena».</span></div>`;
  $('#chat').innerHTML=`<div class="empty"><svg viewBox="-60 -40 120 80" aria-hidden="true"><use href="#sFi" x="-60" y="-40" width="120" height="80"/></svg><span>La mesa está lista. Elige con quién conversar.</span></div>`;return}
 const name=cSc.role.replace(/^(un|una|el|la)\s+/i,''),short=cap1(name.split(/,| en | de un| de una/)[0].trim());
 $('#who').innerHTML=`<span class="av ${cL}" aria-hidden="true">${esc(short.charAt(0))}</span><div><span class="wtop">${esc(cSc.city)} · ${cL==='en'?'INGLÉS':'ALEMÁN'}</span><b>${esc(cap1(name))}</b><span class="wsub">${esc(cSc.scen)}</span></div><button type="button" class="again" id="cAgain">Empezar de nuevo</button>`;
 $('#cAgain').onclick=()=>{if(!busy)startChat()}}
function setBusy(b){busy=b;$('#cSend').disabled=b;$('#cStart').disabled=b;$('#cIn').placeholder=b?'Esperando la respuesta…':'Escribe tu respuesta…';$('.charla').classList.toggle('busy',b)}
function sys(){return `Eres compañero de conversación de Dalia, una estudiante peruana hispanohablante que aprende ${LANGN[cL]}. Nivel aproximado: ${LVL[cL]}. Su problema principal: entiende bastante pero le cuesta armar frases y sostener una conversación.
Escenario: ${cSc.scen}. Tú haces de: ${cSc.role}. Habla como esa persona, con naturalidad.
Reglas: responde en ${LANGN[cL]} natural de nivel ${LVL[cL]}, máximo 2 frases cortas, y termina con una pregunta o algo que la invite a seguir. No cambies de escenario.
Evalúa solo el último mensaje de Dalia (ignora mayúsculas y tildes). Si se entiende pero un nativo no lo diría así, también corrígelo.
Devuelve SOLO un objeto JSON, sin texto antes ni después: {"reply":"tu respuesta en ${LANGN[cL]}","es":"traducción al español de reply","ok":true o false,"fix":"en español, una o dos frases sobre el error principal, o vacío","better":"cómo lo diría un nativo, en ${LANGN[cL]}, o vacío","ideas":["dos respuestas cortas y distintas que Dalia podría darte ahora, en ${LANGN[cL]}"]}`}
function parse(t){const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw new Error('json');return JSON.parse(t.slice(a,b+1))}
function addMsg(cls,html){const d=document.createElement('div');d.className=cls;d.innerHTML=html;$('#chat').append(d);$('#chat').scrollTop=1e9;return d}
function errText(e){return e&&e.code==='rate_limited'?'Demasiados mensajes seguidos. Espera un minuto.':e&&e.code==='not_granted'?'No diste permiso para usar la IA en esta página.':e&&e.code==='timeout'?'La respuesta tardó demasiado.':e&&e.code==='http'?'No pude conectar con la IA.':'La respuesta llegó incompleta.'}
async function ask(){
 const msgs=[{role:'user',content:sys()+'\n\nEmpieza tú la escena con una frase corta. Como Dalia aún no ha escrito: ok true, fix y better vacíos.'}].concat(conv);
 const w=addMsg('msg them typing','<span class="av mini '+cL+'" aria-hidden="true"></span><i></i><i></i><i></i>');
 try{const t=await aiText(msgs,'quick',true);w.remove();return parse(t)}catch(e){w.remove();return {err:errText(e)}}}
function failNote(text,retry){const d=addMsg('fix err',`<b>Ups.</b> ${esc(text)} <button type="button">Reintentar</button>`);d.querySelector('button').onclick=()=>{d.remove();retry()}}
function showReply(r){conv.push({role:'assistant',content:r.reply});
 const d=addMsg('msg them',`<div class="txt">${esc(r.reply)}</div><div class="es" hidden>${esc(r.es)}</div><div class="acts"><button type="button" class="say">Oír</button><button type="button" class="say tr">Traducción</button></div>`);
 d.querySelector('.say').onclick=()=>speak(r.reply,cL);d.querySelector('.tr').onclick=()=>{const e=d.querySelector('.es');e.hidden=!e.hidden};
 speak(r.reply,cL);
 $('#ideas').innerHTML=(r.ideas||[]).length?'<span class="ilab">¿te trabas?</span>'+r.ideas.map(i=>`<button type="button">${esc(i)}</button>`).join(''):'';
 $$('#ideas button').forEach(b=>b.onclick=()=>{$('#cIn').value=b.textContent;$('#cIn').focus()})}
async function startChat(){if(busy)return;cL=$('#cLang').value;cSc=scenInfo();conv=[];renderWho();$('#chat').innerHTML='';$('#ideas').innerHTML='';$('#cMsg').textContent='';$('#cForm').hidden=false;
 setBusy(true);const r=await ask();setBusy(false);if(r.err){failNote(r.err,startChat);return}showReply(r);$('#cIn').focus()}
async function send(t){if(busy||!t||!cSc)return;$('#ideas').innerHTML='';const mine=addMsg('msg mine',esc(t));conv.push({role:'user',content:'Dalia: '+t});
 setBusy(true);const r=await ask();setBusy(false);
 if(r.err){conv.pop();mine.remove();$('#cIn').value=t;failNote(r.err,()=>{$('#cIn').value='';send(t)});return}
 if(r.ok&&!r.better)addMsg('fix good','<b>¡Bien dicho!</b> Así se entiende perfecto.');else addMsg('fix',`<b>Un nativo diría</b>${r.better?`<span class="better">${esc(r.better)}</span>`:''}${r.fix?`<span class="why">${esc(r.fix)}</span>`:''}`);
 showReply(r);logMin(cL,2);$('#cIn').focus()}
$('#cForm').onsubmit=e=>{e.preventDefault();const t=$('#cIn').value.trim();if(!t||busy)return;$('#cIn').value='';send(t)};
$('#cIn').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#cForm').requestSubmit()}};
$('#cLang').onchange=fillScen;$('#cStart').onclick=startChat;
$('#mic').onclick=()=>{if(!dict)return;if($('#mic').classList.contains('listening')){dict.stop().catch(()=>{});return}dict.start().catch(()=>{$('#mic').hidden=true})};

let cur=null,flipped=false;
function queue(){const f=$('#fLang').value;return S.cards.filter(c=>c.due<=dk()&&(f==='all'||c.l===f))}
function face(t,sub){return `<span class="st"><svg width="44" height="44" aria-hidden="true"><use href="#${cur&&cur.l==='de'?'sLe':'sOr'}"/></svg></span><div><div class="type small mut">${sub}</div><div class="w">${t}</div></div>`}
function renderCards(){const q=queue();$('#dueTxt').textContent=q.length?`${q.length} por repasar hoy`:S.cards.length?'Nada pendiente hoy. Vuelve mañana.':'Aún no hay tarjetas: sella tu primera escena.';
 cur=q[0]||null;flipped=false;$('#flash').innerHTML=cur?face(esc(cur.f),NAME[cur.l].toUpperCase()+' · TOCA PARA VOLTEAR'):'<span class="hand" style="font-size:34px;color:var(--cob)">Sin tarjetas pendientes</span>';$('#fBtns').hidden=!cur;
 $('#boxes').innerHTML=INT.map((_,i)=>`<div class="tile">${S.cards.filter(c=>c.box===i).length}<span>caja ${i}</span></div>`).join('')}
function flip(){if(!cur)return;flipped=!flipped;$('#flash').innerHTML=face(esc(flipped?cur.b:cur.f),flipped?'SIGNIFICA':NAME[cur.l].toUpperCase())}
function grade(ok){if(!cur)return;cur.box=ok?Math.min(cur.box+1,5):0;cur.due=ok?addDays(INT[cur.box]):addDays(0);if(!ok){S.cards.splice(S.cards.indexOf(cur),1);S.cards.push(cur)}logMin(cur.l,.5);renderCards()}
$('#flash').onclick=flip;$('#flash').onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}};
$('#fYes').onclick=()=>grade(true);$('#fNo').onclick=()=>grade(false);$('#fSay').onclick=()=>cur&&speak(cur.f,cur.l);$('#fLang').onchange=renderCards;
$('#addCard').onsubmit=e=>{e.preventDefault();S.cards.push({id:'u'+Date.now(),f:$('#aF').value.trim(),b:$('#aB').value.trim(),l:$('#aL').value,box:0,due:dk()});e.target.reset();save();renderCards();renderHome()};

async function seriesAsk(prep){const l=$('#sL').value,show=$('#sShow').value.trim(),ph=$('#sPh').value.trim();const out=$('#sOut');
 if(prep&&!show){out.innerHTML='<p class="mut">Escribe qué vas a ver.</p>';return}if(!prep&&!ph){out.innerHTML='<p class="mut">Pega al menos una frase.</p>';return}
 out.innerHTML='<p class="hand" style="font-size:26px">pensando…</p>';
 const task=prep?`Dalia va a ver "${show}" en ${LANGN[l]} (nivel ${LVL[l]}). Dale 8 expresiones coloquiales que probablemente escuche en ese tipo de serie y que le sirvan para conversar en la vida diaria. No inventes diálogos de la serie ni cites el guion.`:`Dalia vio "${show||'una serie'}" en ${LANGN[l]} (nivel ${LVL[l]}) y anotó estas frases:\n${ph}\nExplica cada una. Si alguna está mal copiada, escribe la versión correcta en "phrase" y dilo en "note".`;
 try{const r={text:await aiText(task+'\nDevuelve SOLO JSON: {"items":[{"phrase":"en '+LANGN[l]+'","meaning":"significado en español","note":"en español, cuándo se usa o un ejemplo corto"}]}','default',true)};const j=parse(r.text);
  out.innerHTML=`<h3 class="hand" style="font-size:34px;color:var(--cob);margin-top:18px">${prep?'Para tener en el oído':'Tus frases'}</h3>${(j.items||[]).map((it,i)=>`<div class="chunk"><div><strong>${esc(it.phrase)}</strong> · ${esc(it.meaning)}<div class="small mut">${esc(it.note)}</div></div><div style="display:flex;gap:6px"><button class="say" data-p="${i}">Oír</button><button class="say" data-a="${i}">A tarjetas</button></div></div>`).join('')}`;
  out.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>speak(j.items[b.dataset.p].phrase,l));
  out.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const it=j.items[b.dataset.a];S.cards.push({id:'s'+Date.now()+b.dataset.a,f:String(it.phrase),b:String(it.meaning),l,box:0,due:dk()});b.textContent='Agregada';b.disabled=true;save();renderCards()});
  if(!prep)logMin('se',5)}catch(e){out.innerHTML='<p class="mut">No pude obtener la respuesta. Intenta otra vez en un momento.</p>'}}
$('#sForm').onsubmit=e=>{e.preventDefault();seriesAsk(false)};$('#sPrep').onclick=()=>seriesAsk(true);

$$('[data-log]').forEach(b=>b.onclick=()=>logMin(b.dataset.log,10));
function route(){let h=location.hash.slice(1);if(h==='hoy'||h==='escenas'||!h)h='ruta';let v=h;
 if(h.startsWith('escena-')){v='escena';openUnit(h.slice(7))}else if(!['ruta','postales','conversar','tarjetas','series'].includes(h))v='ruta';
 $$('section.v').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 $$('nav.tabs a').forEach(a=>{const on=a.getAttribute('href')==='#'+(v==='escena'?'ruta':v);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(v==='tarjetas')renderCards();if(v==='postales')renderAll();if(v==='ruta')renderHome();if(v==='escena')scrollTo(0,0)}
window.addEventListener('hashchange',route);

load();fillScen();renderHome();renderCards();route();
$('#saveNote').textContent=IN_CLAUDE?'Tu progreso se guarda en este navegador.':'Tu progreso se guarda en este navegador. Descarga un respaldo de vez en cuando.';if(!IN_CLAUDE)$('#backup').hidden=false;
(async()=>{
 try{tts=await window.claude?.use('tts')}catch(e){}
 try{sample=await window.claude?.use('sample')}catch(e){}
 try{dict=await window.claude?.use('dictation')}catch(e){}
 try{if(!dict)dict=webDict();if(dict){$('#mic').hidden=false;dict.onFinal(({text})=>{$('#cIn').value=($('#cIn').value+' '+text).trim()});dict.onState(({state})=>{$('#mic').classList.toggle('listening',state==='listening');$('#mic').setAttribute('aria-label',state==='listening'?'Detener':'Hablar')})}}catch(e){}
 try{const db=await window.claude?.use('db'),user=await window.claude?.use('user');const id=user&&await user.id();
  if(db&&id){const r=db.doc('data/users/'+id+'/progress');const snap=await r.get();
   if(snap.exists){const v=snap.data();S={log:v.log||{},done:v.done||{},cards:(v.cards||[]).map(c=>({...c})),lang:v.lang||'en'}}
   ref=r;if(!snap.exists)save();$('#saveNote').textContent='Tu progreso se guarda en tu cuenta y te sigue a cualquier dispositivo.';route()}}catch(e){}
})();

// ---- Respaldo (fuera de Claude) ----
$('#bkDown').onclick=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='pasaporte-respaldo-'+dk()+'.json';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
$('#bkUp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const v=JSON.parse(r.result);if(!v||typeof v!=='object'||!v.log||!v.done||!Array.isArray(v.cards))throw 0;S={log:v.log,done:v.done,cards:v.cards,lang:v.lang||'en',checks:v.checks||{}};save();route();$('#saveNote').textContent='Respaldo cargado.'}catch(x){$('#saveNote').textContent='Ese archivo no es un respaldo válido.'}};r.readAsText(f);e.target.value=''};

// ---- Cuaderno vivo: profundidad, fichas, estrella y pez ----
const LIBRO=$('#libro');let pxRaf=0;
window.addEventListener('pointermove',e=>{if(pxRaf||!LIBRO)return;pxRaf=requestAnimationFrame(()=>{pxRaf=0;const r=LIBRO.getBoundingClientRect();if(!r.width)return;LIBRO.style.setProperty('--px',(((e.clientX-r.left)/r.width-.5)*2).toFixed(3));LIBRO.style.setProperty('--py',(((e.clientY-r.top)/r.height-.5)*2).toFixed(3))})});
const PTS={H:4,E:1,L:1,O:1,A:1};let palabra='HELLO';
function fichas(anim){$('#fichas').innerHTML=palabra.split('').map((ch,i)=>`<span class="${anim?'flip':''}" style="animation-delay:${i*70}ms">${ch}<small>${PTS[ch]||1}</small></span>`).join('')}
fichas(false);
const tocaFichas=()=>{palabra=palabra==='HELLO'?'HALLO':'HELLO';fichas(true);speak(palabra==='HELLO'?'Hello!':'Hallo!',palabra==='HELLO'?'en':'de')};
$('#fichas').onclick=tocaFichas;$('#fichas').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tocaFichas()}};
const once=(el,cls)=>{el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)};
$('#estrella').onclick=()=>once($('#estrella'),'gira');
$('#pez').onclick=()=>{once($('#pez'),'sopla');speak('Blub!','en')};
}
