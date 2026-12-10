{

const NAME={en:'inglés',de:'alemán'},LANGN={en:'English',de:'German'},LVL={en:'A2-B1',de:'A1'};
const INT=[0,1,3,7,14,30];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dk=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return dk(d)};
let S={log:{},done:{},cards:[],lang:'en',read:{},stories:[]};
let ref=null,saving=false,again=false;

const rays=[];for(let i=0;i<18;i++){const a=i*20,l=i%2?78:94;rays.push(`<path d="M-9 -60 L0 -${l} L9 -60Z" transform="rotate(${a})"/>`)}
$$('#sSun .rays').forEach(g=>g.innerHTML=rays.join(''));

function load(){try{const v=JSON.parse(localStorage.getItem('pasaporte')||'null');if(v)S=Object.assign(S,v)}catch(e){}}
async function save(){try{localStorage.setItem('pasaporte',JSON.stringify(S))}catch(e){}
  if(!ref)return;if(saving){again=true;return}saving=true;
  try{await ref.set(JSON.parse(JSON.stringify(S)))}catch(e){$('#saveNote').textContent='Guardado solo en este navegador'}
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
 const pd=planDia(now),enM=minsDe(pd.en)||40,deM=minsDe(pd.de)||20;
 const hEn=nextStory('en'),hDe=nextStory('de'),errs=S.cards.filter(c=>c.err&&c.due<=dk()).length,deStory=!readToday('de')&&hDe;
 const B=[
  {t:'es',sub:'ESCUCHAR · INGLÉS · 10 MIN',title:hEn?hEn.t:'Crea una historia',go:hEn?'historia-'+hEn.id:'historias',p:readToday('en')?1:0,auto:readToday('en')},
  {t:'en',sub:`HABLAR · INGLÉS · ${Math.max(10,enM-10)} MIN`,title:nextEn?SHORT[nextEn.id]+' + conversar':'Charla libre',go:nextEn?'escena-'+nextEn.id:'conversar',p:today.en/enM,auto:today.en>=enM},
  {t:'de',sub:`ALEMÁN · ${deM} MIN`,title:deStory?hDe.t:(nextDe?SHORT[nextDe.id]:'Charla libre'),go:deStory?'historia-'+hDe.id:(nextDe?'escena-'+nextDe.id:'conversar'),p:today.de/deM,auto:today.de>=deM},
  {t:'ca',sub:'REPASAR · TARJETAS',title:due?`${due} por repasar${errs?` · ${errs} ${errs===1?'error':'errores'}`:''}`:(S.cards.length?'Todo repasado':'Aún sin tarjetas'),go:'tarjetas',p:due?0:(S.cards.length?1:0),auto:due===0&&S.cards.length>0},
  ...(['en','de'].filter(chqPend).length?[{t:'ch',sub:'CHEQUEO DE NIVEL · 25 MIN',title:'Toca chequeo de '+['en','de'].filter(chqPend).map(l=>l==='en'?'inglés':'alemán').join(' y '),go:'chequeo',p:0,auto:false}]:[])];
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
 let saved=false;if(r.better&&!(r.ok&&!r.fix)&&!S.cards.some(k=>k.f===r.better)){S.cards.push({id:'e'+Date.now(),f:String(r.better),b:'Tú dijiste: '+t+(r.fix?' · '+r.fix:''),l:cL,box:0,due:dk(),err:true});save();saved=true}
 if(r.ok&&!r.better)addMsg('fix good','<b>¡Bien dicho!</b> Así se entiende perfecto.');else addMsg('fix',`<b>Un nativo diría</b>${r.better?`<span class="better">${esc(r.better)}</span>`:''}${r.fix?`<span class="why">${esc(r.fix)}</span>`:''}${saved?'<span class="saved">Guardado en tu banco de errores</span>':''}`);
 showReply(r);logMin(cL,2);$('#cIn').focus()}
$('#cForm').onsubmit=e=>{e.preventDefault();const t=$('#cIn').value.trim();if(!t||busy)return;$('#cIn').value='';send(t)};
$('#cIn').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#cForm').requestSubmit()}};
$('#cLang').onchange=fillScen;$('#cStart').onclick=startChat;
$('#mic').onclick=()=>{if(!dict)return;if($('#mic').classList.contains('listening')){dict.stop().catch(()=>{});return}dict.start().catch(()=>{$('#mic').hidden=true})};

let cur=null,flipped=false;
function queue(){const f=$('#fLang').value;return S.cards.filter(c=>c.due<=dk()&&(f==='all'||c.l===f))}
function face(t,sub){return `<span class="st"><svg width="44" height="44" aria-hidden="true"><use href="#${cur&&cur.l==='de'?'sLe':'sOr'}"/></svg></span><div><div class="type small mut">${sub}</div><div class="w">${t}</div></div>`}
function renderCards(){const q=queue();$('#dueTxt').textContent=q.length?`${q.length} por repasar hoy`:S.cards.length?'Nada pendiente hoy. Vuelve mañana.':'Aún no hay tarjetas: sella tu primera escena.';
 cur=q[0]||null;flipped=false;$('#flash').innerHTML=cur?face(esc(cur.f),(cur.err?'TU ERROR · ':'')+NAME[cur.l].toUpperCase()+' · TOCA PARA VOLTEAR'):'<span class="hand" style="font-size:34px;color:var(--cob)">Sin tarjetas pendientes</span>';$('#fBtns').hidden=!cur;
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
// ---- Historias: input comprensible ----
const allStories=()=>HIST.concat(S.stories||[]);
const findStory=id=>allStories().find(h=>h.id===id);
const readToday=l=>allStories().some(h=>h.l===l&&(S.read||{})[h.id]===dk());
const nextStory=l=>allStories().find(h=>h.l===l&&!(S.read||{})[h.id]);
let hRate=1,hPlaying=false,hTok=0;
function stopAudio(){hPlaying=false;hTok++;try{tts&&tts.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function speakWait(text,l,r){return new Promise(async res=>{if(tts){try{await tts.speak(text,{language:l,rate:r})}catch(e){}return res()}
 try{const u=new SpeechSynthesisUtterance(text);u.lang=l==='en'?'en-US':'de-DE';const vv=pickVoice(l);if(vv)u.voice=vv;u.rate=r*.95;u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(e){res()}})}
function glossHTML(text,g){let html=esc(text);const reps=[];
 const keys=Object.keys(g||{}).filter(k=>!k.includes('…')).sort((a,b)=>b.length-a.length);
 for(const k of keys){const pat=esc(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');let re;try{re=new RegExp('(^|[^\\p{L}])('+pat+')(?![\\p{L}])','iu')}catch(e){continue}
  html=html.replace(re,(m,p,w)=>{reps.push([k,w]);return p+'\u0001'+(reps.length-1)+'\u0002'})}
 return html.replace(/\u0001(\d+)\u0002/g,(m,i)=>`<button type="button" class="gw" data-k="${esc(reps[+i][0])}">${reps[+i][1]}</button>`)}
const ROTS=[-3,2,-1.5,3,-2.5,1.5,-2,2.5];
function libCover(h,i){const r=!!(S.read||{})[h.id];return `<button type="button" class="tomo ${h.l}${h.gen?' gen':''}${r?' leida':''}" data-go="historia-${h.id}" style="--r:${ROTS[i%8]}deg;--i:${i}" aria-label="${esc(h.t)}${r?', leída':''}">
 <span class="tlv">${esc(h.lvl)}</span><b>${esc(h.t)}</b><span class="ttema">${esc(h.tema||'')} · ${h.min||5} min</span>${r?'<span class="tsello">LEÍDA</span>':''}</button>`}
function renderLib(){for(const L of ['en','de'])$('#lib'+L).innerHTML=allStories().filter(h=>h.l===L).map(libCover).join('');
 const sug=nextStory('en')||nextStory('de');
 $('#sugerida').innerHTML=sug?`<span class="type">TE TOCA HOY</span><b>${esc(sug.t)}</b><span>${sug.l==='en'?'Inglés':'Alemán'} · ${sug.lvl} · ${sug.min||5} min</span><button type="button" class="btn pri" data-go="historia-${sug.id}">Abrir historia</button>`:'<b>¡Leíste todas! Crea una nueva abajo.</b>';
 $$('#v-historias [data-go]').forEach(b=>b.onclick=()=>location.hash=b.dataset.go)}
function shuffled(q,seed){const o=q[1].map((t,i)=>({t,ok:i===q[2]}));let s=seed+7;for(let i=o.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
function openStory(id){const h=findStory(id),v=$('#v-historia');stopAudio();if(!h){location.hash='historias';return}const L=h.l,read=!!(S.read||{})[h.id];
 v.innerHTML=`<a href="#historias" class="volver tag">← Biblioteca</a>
 <div class="lector">
  <article class="hoja">
   <span class="cinta" aria-hidden="true"></span>
   <span class="hmeta">${L==='en'?'INGLÉS':'ALEMÁN'} · ${esc(h.lvl)} · ${esc(h.tema||'')} · ${h.min||5} MIN</span>
   <h2>${esc(h.t)}</h2>
   <div class="hctrl">
    <button type="button" class="btn pri" id="hPlay">Escuchar todo</button>
    <span class="vel" role="group" aria-label="Velocidad"><button type="button" data-r="0.75">Lento</button><button type="button" data-r="1">Normal</button></span>
    <button type="button" class="btn" id="hEs" aria-pressed="false">Ver traducción</button>
    <label class="modo"><input type="checkbox" id="hOcultar"> Solo escuchar primero</label>
   </div>
   <ol class="frases" id="frases">${h.s.map((x,i)=>`<li data-i="${i}"><button type="button" class="fplay" data-p="${i}" aria-label="Escuchar esta frase"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg></button><span class="ftxt"><span class="ft">${glossHTML(x[0],h.g)}</span><span class="fes">${esc(x[1])}</span></span></li>`).join('')}</ol>
   <div class="gpop" id="gpop" hidden></div>
  </article>
  <div class="hside">
   <div class="tip"><b>Cómo sacarle provecho</b><ol class="pasos"><li>Escúchala sin leer, con "Solo escuchar primero".</li><li>Escúchala otra vez leyendo.</li><li>Toca las palabras subrayadas.</li><li>Responde las preguntas.</li><li>Léela en voz alta, imitando el audio.</li></ol></div>
   <div class="paper lined pal"><h3>Palabras</h3>${Object.entries(h.g||{}).map(([w,m])=>`<div class="chunk"><div><strong>${esc(w)}</strong><div class="small mut">${esc(m)}</div></div><span class="pacts"><button type="button" class="say" data-sw="${esc(w)}">Oír</button><button type="button" class="say" data-aw="${esc(w)}">+</button></span></div>`).join('')}</div>
   <div class="paper quiz"><h3>¿Entendiste?</h3>${h.q.map((q,qi)=>`<div class="qq" data-q="${qi}"><p>${esc(q[0])}</p><div class="qops">${shuffled(q,qi).map(o=>`<button type="button" data-ok="${o.ok?1:0}">${esc(o.t)}</button>`).join('')}</div></div>`).join('')}
    <p class="qres" id="qres"></p>
    <button type="button" class="btn pri" id="hDone">${read?'Ya la leíste · leer de nuevo cuenta igual':'Terminé la historia'}</button></div>
  </div>
 </div>`;
 const frases=$('#frases');
 $$('#v-historia .vel button').forEach(b=>{b.setAttribute('aria-pressed',String(+b.dataset.r===hRate));b.onclick=()=>{hRate=+b.dataset.r;$$('#v-historia .vel button').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.r===hRate)))}});
 $('#hEs').onclick=e=>{const on=frases.classList.toggle('con-es');e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.textContent=on?'Ocultar traducción':'Ver traducción'};
 $('#hOcultar').onchange=e=>frases.classList.toggle('oculto',e.target.checked);
 frases.addEventListener('click',e=>{const li=e.target.closest('li');if(li&&frases.classList.contains('oculto'))li.classList.add('visto')});
 const mark=i=>{$$('#frases li').forEach(li=>li.classList.toggle('on',+li.dataset.i===i));const li=$(`#frases li[data-i="${i}"]`);if(li)li.scrollIntoView({block:'nearest',behavior:'smooth'})};
 $$('#frases .fplay').forEach(b=>b.onclick=async()=>{stopAudio();const i=+b.dataset.p;mark(i);await speakWait(h.s[i][0],L,hRate);mark(-1)});
 $('#hPlay').onclick=async()=>{if(hPlaying){stopAudio();$('#hPlay').textContent='Escuchar todo';mark(-1);return}
  stopAudio();hPlaying=true;const tok=hTok;$('#hPlay').textContent='Detener';
  for(let i=0;i<h.s.length;i++){if(!hPlaying||tok!==hTok)break;mark(i);await speakWait(h.s[i][0],L,hRate);await new Promise(r=>setTimeout(r,350))}
  if(tok===hTok){hPlaying=false;$('#hPlay').textContent='Escuchar todo';mark(-1)}};
 const pop=$('#gpop');
 $$('#frases .gw').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.k,m=h.g[k];const r=b.getBoundingClientRect(),pr=$('#v-historia .hoja').getBoundingClientRect();
  pop.hidden=false;pop.style.left=Math.max(8,Math.min(r.left-pr.left,pr.width-240))+'px';pop.style.top=(r.bottom-pr.top+8)+'px';
  const have=S.cards.some(c=>c.f===k);pop.innerHTML=`<b>${esc(k)}</b><span>${esc(m)}</span><span class="pacts"><button type="button" class="say" id="gpOir">Oír</button><button type="button" class="say" id="gpAdd"${have?' disabled':''}>${have?'En tarjetas':'A tarjetas'}</button></span>`;
  $('#gpOir').onclick=()=>speak(k,L);$('#gpAdd').onclick=ev=>{addWord(k,m,L);ev.target.textContent='En tarjetas';ev.target.disabled=true};speak(k,L)});
 v.addEventListener('click',e=>{if(!e.target.closest('.gw')&&!e.target.closest('#gpop'))pop.hidden=true});
 $$('#v-historia [data-sw]').forEach(b=>b.onclick=()=>speak(b.dataset.sw,L));
 $$('#v-historia [data-aw]').forEach(b=>{if(S.cards.some(c=>c.f===b.dataset.aw)){b.textContent='✓';b.disabled=true}b.onclick=()=>{addWord(b.dataset.aw,h.g[b.dataset.aw],L);b.textContent='✓';b.disabled=true}});
 let ok=0,ans=0;
 $$('#v-historia .qq').forEach(q=>q.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(q.classList.contains('resp'))return;q.classList.add('resp');ans++;
  const good=b.dataset.ok==='1';if(good)ok++;b.classList.add(good?'bien':'mal');if(!good)q.querySelector('[data-ok="1"]').classList.add('bien');
  if(ans===h.q.length)$('#qres').textContent=ok===h.q.length?`¡${ok} de ${ok}! La entendiste perfecto.`:`${ok} de ${h.q.length}. Escúchala una vez más y verás que entiendes más.`}));
 $('#hDone').onclick=()=>{stopAudio();S.read=S.read||{};const first=!S.read[h.id];S.read[h.id]=dk();logMin(L,h.min||6);if(first)confetti();$('#hDone').textContent='¡Leída! +'+(h.min||6)+' min';$('#hDone').disabled=true;save()}}
function addWord(f,b,l){if(!f||S.cards.some(c=>c.f===f))return;S.cards.push({id:'w'+Date.now()+Math.random().toString(36).slice(2,5),f,b:b||'',l,box:0,due:dk()});save()}
let hTema='Viaje';
function renderCrear(){$$('#temas [data-t]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.t===hTema));b.onclick=()=>{hTema=b.dataset.t;renderCrear()}})}
$('#hL').onchange=()=>{$('#hLv').value=$('#hL').value==='en'?'A2':'A1'};
$('#hCrear').onclick=async()=>{const l=$('#hL').value,lvl=$('#hLv').value,out=$('#hMsg'),btn=$('#hCrear');
 const words=$('#hMis').checked?S.cards.filter(c=>c.l===l).sort(()=>Math.random()-.5).slice(0,8).map(c=>c.f):[];
 btn.disabled=true;out.textContent='Escribiendo tu historia…';
 const task=`Escribe una historia corta original para Dalia, una estudiante peruana que aprende ${LANGN[l]} (nivel ${lvl} del MCER). Tema: ${hTema}.
Debe ser input comprensible: frases cortas y claras, vocabulario frecuente, tiempos verbales propios del nivel ${lvl}, entre 8 y 11 frases, con un poco de diálogo y un final con gracia.
${words.length?'Incluye de forma natural estas expresiones que está aprendiendo: '+words.join('; ')+'.':''}
Devuelve SOLO JSON: {"t":"título en ${LANGN[l]}","s":[["frase en ${LANGN[l]}","traducción natural al español"]],"g":{"palabra o expresión tal como aparece en la historia":"significado en español"},"q":[["pregunta simple en ${LANGN[l]}",["respuesta correcta","opción incorrecta","opción incorrecta"],0]]}. Incluye entre 8 y 12 entradas en g y exactamente 3 preguntas, con la respuesta correcta siempre en la posición 0.`;
 try{const j=parse(await aiText(task,'default',true));
  if(!j||!Array.isArray(j.s)||!j.s.length||!Array.isArray(j.q))throw 0;
  const h={id:'g'+Date.now(),l,lvl,t:String(j.t||'Historia nueva'),min:Math.max(4,Math.round(j.s.length*.7)),tema:hTema,gen:true,
   s:j.s.filter(x=>Array.isArray(x)&&x[0]).map(x=>[String(x[0]),String(x[1]||'')]),
   g:Object.fromEntries(Object.entries(j.g||{}).slice(0,14).map(([k,v])=>[String(k),String(v)])),
   q:j.q.filter(q=>Array.isArray(q)&&Array.isArray(q[1])&&q[1].length>=2).slice(0,4).map(q=>[String(q[0]),q[1].map(String),Number.isInteger(q[2])?q[2]:0])};
  S.stories=[h].concat(S.stories||[]).slice(0,30);save();out.textContent='';location.hash='historia-'+h.id}
 catch(e){out.textContent=e&&e.code?errText(e):'No salió bien la historia. Intenta otra vez.'}
 btn.disabled=false};
renderCrear();

// ---- Plan hasta 2028 ----
const pDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const lunes=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());const w=(x.getDay()+6)%7;return addD(x,-w)};
const DOW=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const MESL=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const fmtC=d=>`${d.getDate()} ${MESL[d.getMonth()]}`;
function faseDe(d){const k=dk(d);return PLAN.fases.find(f=>k>=f.ini&&k<=f.fin)||null}
function esExamen(d){return !!(S.examen||{})[dk(lunes(d))]}
function planDia(d){const k=dk(d),w=(d.getDay()+6)%7;
 if(k<PLAN.inicio||k>PLAN.fin)return{en:[],de:[],fuera:true};
 if(esExamen(d))return{en:PLAN.examen.en,de:PLAN.examen.de,examen:true};
 const base=PLAN.semana[w],f=faseDe(d),int=f&&f.int&&w<5;
 return{en:base.en.concat(int?[PLAN.intensivo.en]:[]),de:base.de.concat(int?[PLAN.intensivo.de]:[]),int};}
const minsDe=bl=>bl.reduce((a,b)=>a+b[0],0);
function planHasta(fin){let t={en:0,de:0},d=pDate(PLAN.inicio);const lim=fin<pDate(PLAN.fin)?fin:pDate(PLAN.fin);
 while(d<=lim){const p=planDia(d);t.en+=minsDe(p.en);t.de+=minsDe(p.de);d=addD(d,1)}return t}
function hechoDesde(){let t={en:0,de:0};for(const[k,v]of Object.entries(S.log))if(k>=PLAN.inicio){t.en+=v.en||0;t.de+=v.de||0}return t}
let planSem=null;
function renderPlan(){const hoy=new Date(),hk=dk(hoy),ini=pDate(PLAN.inicio),fin=pDate(PLAN.fin);
 if(!planSem)planSem=hk<PLAN.inicio?lunes(ini):lunes(hoy);
 const semanas=Math.max(0,Math.ceil((fin-Math.max(hoy,ini))/(7*864e5)));
 const f=faseDe(hk<PLAN.inicio?ini:hoy)||PLAN.fases[PLAN.fases.length-1];
 const hecho=hechoDesde(),esperado=planHasta(addD(hoy,-1)),total=planHasta(fin);
 const barra=(l)=>{const meta=PLAN.metas[l],h=hecho[l]/60,e=esperado[l]/60,dif=Math.round(h-e);
  return `<div class="pbar ${l}"><div class="ptop"><b>${l==='en'?'Inglés':'Alemán'} → ${meta.lvl}</b><span>${h.toFixed(1)} de ${meta.h} h</span></div>
  <div class="ptrack"><i class="pdone" style="width:${Math.min(100,h/meta.h*100)}%"></i><i class="pexp" style="left:${Math.min(100,e/meta.h*100)}%" title="Dónde deberías ir hoy"></i></div>
  <span class="pnote">${hk<PLAN.inicio?'Empieza el lunes 14 de diciembre.':dif>=0?`Vas ${dif} h adelantada. ¡Bien!`:`Vas ${-dif} h por detrás de lo planeado. Recupera de a poco, sobre todo los sábados.`} Meta para el ${meta.por}.</span></div>`};
 const lw=planSem,dias=[...Array(7)].map((_,i)=>addD(lw,i)),exam=esExamen(lw);
 const cols=dias.map((d,i)=>{const k=dk(d),p=planDia(d),log=S.log[k]||{en:0,de:0},es=k===hk,pas=k<hk;
  const ok=l=>p[l].length&&(log[l]||0)>=minsDe(p[l]);
  const blk=(l)=>p[l].map(b=>`<button type="button" class="pblk ${l}" data-go="${b[2]}"><span class="pm">${b[0]} min</span>${esc(b[1])}</button>`).join('');
  return `<div class="pdia${es?' hoy':''}${pas?' pasado':''}${p.fuera?' fuera':''}" style="--i:${i}">
   <div class="pdh"><b>${DOW[i]}</b><span>${fmtC(d)}</span>${es?'<span class="phoy">hoy</span>':''}</div>
   ${p.fuera?'<p class="pvac">Fuera del plan</p>':`${blk('en')}${blk('de')}${CHQ_FECHAS.includes(k)?'<button type="button" class="pblk chq" data-go="chequeo"><span class="pm">25 min</span>Chequeo de nivel</button>':''}
   <div class="pdf"><span>${minsDe(p.en)+minsDe(p.de)} min</span>${p.en.length?`<i class="pck ${ok('en')?'si':''}" title="Inglés">EN</i>`:''}${p.de.length?`<i class="pck ${ok('de')?'si':''}" title="Alemán">DE</i>`:''}</div>`}
  </div>`}).join('');
 const tl=PLAN.fases.map(fa=>{const a=pDate(fa.ini),b=pDate(fa.fin),w=(b-a)/(fin-ini)*100,act=fa===f;
  return `<div class="tf${fa.int?' int':''}${act?' act':''}" style="flex:${w.toFixed(2)}"><b>${esc(fa.n)}</b><span>${fmtC(a)} ${a.getFullYear()} – ${fmtC(b)} ${b.getFullYear()}</span>${fa.hito?`<em>${esc(fa.hito)}</em>`:''}</div>`}).join('');
 const pos=Math.max(0,Math.min(100,(Math.max(hoy,ini)-ini)/(fin-ini)*100));
 $('#v-plan').innerHTML=`<div class="plan2">
  <header class="plhead"><div><span class="type">PLAN · 14 DIC 2026 → DIC 2028</span><h2>Mi plan hasta 2028</h2>
   <p>Unos 60 minutos al día, con veranos más intensos y semanas de exámenes ligeras. Si lo sigues, llegas a <b>inglés ${PLAN.metas.en.lvl}</b> y <b>alemán ${PLAN.metas.de.lvl}</b> con margen.</p></div>
   <div class="plcount"><b>${semanas}</b><span>semanas para la meta</span></div></header>
  <div class="plgrid">
   <div class="fase paper"><span class="cinta" aria-hidden="true"></span><span class="type">FASE ACTUAL${f.int?' · VERANO INTENSIVO':''}</span><h3>${esc(f.n)}</h3>
    <p><b class="en">Inglés:</b> ${esc(f.en)}</p><p><b class="de">Alemán:</b> ${esc(f.de)}</p>${f.hito?`<p class="hito">${esc(f.hito)}</p>`:''}</div>
   <div class="horas paper">${barra('en')}${barra('de')}</div>
  </div>
  <div class="semana">
   <div class="semnav"><button type="button" class="btn" id="psPrev" aria-label="Semana anterior">←</button><b>Semana del ${fmtC(lw)} al ${fmtC(addD(lw,6))} ${addD(lw,6).getFullYear()}</b><button type="button" class="btn" id="psNext" aria-label="Semana siguiente">→</button>
    <button type="button" class="btn" id="psHoy">Esta semana</button>
    <label class="exam"><input type="checkbox" id="psExam" ${exam?'checked':''}> Semana de exámenes (plan mínimo)</label></div>
   <div class="pdias">${cols}</div>
   <p class="pley"><span class="lk en">Inglés</span> <span class="lk de">Alemán</span> Toca un bloque para ir directo a esa actividad. Los EN y DE se ponen verdes cuando cumples los minutos de ese día.</p>
  </div>
  <div class="linea paper"><h3>El camino</h3><div class="tlbar"><span class="tlpos" style="left:${pos}%"><i>estás aquí</i></span>${tl}</div></div>
  <div class="reglas tip"><b>Reglas para no abandonar</b><ul>
   <li>Un día malo: haz el mínimo de 15 minutos (tarjetas y una frase en voz alta). La racha importa más que el día perfecto.</li>
   <li>En semanas de exámenes de Medicina, marca la casilla: el plan baja solo al mínimo.</li>
   <li>Si te atrasas, recupera los sábados, no todo en un solo día.</li>
   <li>Los veranos (enero a marzo) suman 30 minutos extra de alemán y 10 de inglés de lunes a viernes.</li>
   <li>El examen de inglés va al final, con meses de margen. Cuando la universidad te dé la fecha y el tipo de examen, se ajusta el plan y se agregan simulacros con ese formato.</li></ul></div>
 </div>`;
 $$('#v-plan [data-go]').forEach(b=>b.onclick=()=>location.hash=b.dataset.go);
 $('#psPrev').onclick=()=>{planSem=addD(planSem,-7);renderPlan()};$('#psNext').onclick=()=>{planSem=addD(planSem,7);renderPlan()};
 $('#psHoy').onclick=()=>{planSem=null;renderPlan()};
 $('#psExam').onchange=e=>{S.examen=S.examen||{};const k=dk(lunes(planSem));if(e.target.checked)S.examen[k]=true;else delete S.examen[k];save();renderPlan()}}

// ---- Chequeo de nivel (cada fase) ----
const NIV=['Inicio','A1','A1+','A2','A2+','B1','B1+','B2','B2+','C1'];
const nivVal=s=>{const i=NIV.indexOf(String(s||'').trim());return i<0?1:i};
const BANDAS={en:['A2','B1','B2'],de:['A1','A2','B1']};
const CHQ_FECHAS=[PLAN.inicio].concat(PLAN.fases.slice(1).map(f=>f.fin));
const chqDe=l=>(S.chequeos||[]).filter(c=>c.l===l);
function chqPend(l){const hk=dk(),ult=chqDe(l).slice(-1)[0];if(!ult)return true;const prog=CHQ_FECHAS.filter(f=>f<=hk).slice(-1)[0];return !!prog&&ult.fecha<prog}
function proxChq(){const hk=dk();return CHQ_FECHAS.find(f=>f>hk)||null}
function aplicarNivel(){for(const l of ['en','de']){const c=chqDe(l).slice(-1)[0];if(c)LVL[l]=c.global}}
let CQ=null;
function chqChart(){const pts=l=>chqDe(l).map((c,i,a)=>({x:a.length<2?50:i/(a.length-1)*100,y:nivVal(c.global),f:c.fecha}));
 const W=600,H=170,py=v=>H-14-(v-1)/(NIV.length-2)*(H-34),px=x=>40+x/100*(W-70);
 const line=(l,col)=>{const p=pts(l);if(!p.length)return'';return `<polyline points="${p.map(q=>px(q.x)+','+py(q.y)).join(' ')}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`+p.map(q=>`<circle cx="${px(q.x)}" cy="${py(q.y)}" r="7" fill="#fff" stroke="${col}" stroke-width="4"><title>${q.f}</title></circle>`).join('')};
 const grid=[1,3,5,7,9].map(v=>`<line x1="40" x2="${W-20}" y1="${py(v)}" y2="${py(v)}" stroke="#e4dccb" stroke-dasharray="3 5"/><text x="32" y="${py(v)+4}" text-anchor="end" font-family="Special Elite" font-size="12" fill="#5b6488">${NIV[v]}</text>`).join('');
 return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Evolución del nivel">${grid}${line('en','#185FA5')}${line('de','#D85A30')}</svg>`}
function chqInicio(){const v=$('#v-chequeo');const px=proxChq();
 const ult=l=>{const c=chqDe(l).slice(-1)[0];return c?`<b>${esc(c.global)}</b><span>último: ${c.fecha}</span>`:'<b>—</b><span>sin chequeo aún</span>'};
 v.innerHTML=`<div class="chq">
  <header class="plhead"><div><span class="type">CHEQUEO DE NIVEL · 20 A 25 MIN</span><h2>¿Cómo vas?</h2>
   <p>No es un examen de academia: son tareas reales (escuchar, leer, hablar y escribir) para ver tu nivel y ajustar la plataforma. Hazlo tranquila, sin diccionario.</p></div>
   <div class="plcount"><b>${px?px.slice(8,10)+'/'+px.slice(5,7):'—'}</b><span>próximo chequeo${px?' '+px.slice(0,4):''}</span></div></header>
  <div class="chqgrid">
   ${['en','de'].map(l=>`<div class="chqcard ${l}"><span class="cinta" aria-hidden="true"></span><span class="type">${l==='en'?'INGLÉS':'ALEMÁN'}</span><div class="chqniv">${ult(l)}</div>${chqPend(l)?'<span class="toca">¡Toca chequeo!</span>':''}<button type="button" class="btn pri" data-cl="${l}">Empezar chequeo de ${l==='en'?'inglés':'alemán'}</button></div>`).join('')}
   <div class="paper chqhist"><h3>Tu evolución</h3>${(S.chequeos||[]).length?chqChart():'<p class="mut">Aquí verás tu nivel subir cada fase.</p>'}
    ${(S.chequeos||[]).slice(-6).reverse().map(c=>`<div class="hrow"><span class="hl ${c.l}">${c.l==='en'?'EN':'DE'}</span><span>${c.fecha}</span><b>${esc(c.global)}</b><span class="mut small">Foco: ${esc(c.foco||'')}</span></div>`).join('')}</div>
  </div>
  <div class="tip"><b>Cuándo toca</b>Un chequeo inicial y luego uno al cerrar cada fase del plan: ${CHQ_FECHAS.map(f=>f.slice(8,10)+'/'+f.slice(5,7)+'/'+f.slice(2,4)).join(' · ')}. Puedes hacerlo cuando quieras, pero no más de una vez al mes, para que se note el cambio.</div>
 </div>`;
 $$('#v-chequeo [data-cl]').forEach(b=>b.onclick=()=>chqEmpezar(b.dataset.cl))}
async function chqEmpezar(l){const v=$('#v-chequeo'),bands=BANDAS[l];
 v.innerHTML=`<div class="chq"><div class="cargando paper"><span class="cinta"></span><h3>Preparando tu chequeo…</h3><p>Estoy armando audios y textos de tres niveles (${bands.join(', ')}).</p><div class="chat"><div class="msg them typing"><i></i><i></i><i></i></div></div></div></div>`;
 const task=`Crea un chequeo de nivel de ${LANGN[l]} para una hispanohablante adulta. Temas de la vida diaria y de viajes (nada de medicina).
Bandas del MCER: ${bands.join(', ')}.
"escuchar": un texto por banda, escrito para ser leído en voz alta (monólogo o diálogo corto narrado), con la longitud y la dificultad propias de la banda (A1 y A2: 40 a 70 palabras; B1: 80 a 110; B2: 110 a 150), y 2 preguntas de comprensión en ${LANGN[l]} con 3 opciones, la correcta siempre en la posición 0.
"leer": igual, con otros temas (mensajes, anuncios, artículos cortos).
"hablar": 2 consignas en español para responder en voz alta de 30 a 60 segundos, una de nivel ${bands[1]} y otra de nivel ${bands[2]}.
"escribir": 1 consigna en español para escribir de 60 a 100 palabras en ${LANGN[l]}.
Devuelve SOLO JSON: {"escuchar":[{"lvl":"${bands[0]}","texto":"...","preguntas":[["pregunta",["correcta","incorrecta","incorrecta"],0],["pregunta",["correcta","incorrecta","incorrecta"],0]]}],"leer":[...],"hablar":[{"lvl":"${bands[1]}","consigna":"..."}],"escribir":{"consigna":"..."}}`;
 try{const j=parse(await aiText(task,'default',true));
  const okSet=a=>Array.isArray(a)&&a.length>=3&&a.every(x=>x&&x.texto&&Array.isArray(x.preguntas)&&x.preguntas.length);
  if(!okSet(j.escuchar)||!okSet(j.leer)||!Array.isArray(j.hablar)||!j.hablar.length||!j.escribir)throw{code:'json'};
  CQ={l,bands,j,paso:0,resp:{escuchar:{},leer:{}},habla:['',''],escrito:'',oidos:{}};chqPaso()}
 catch(e){v.innerHTML=`<div class="chq"><div class="fix err paper" style="padding:20px">No pude preparar el chequeo. ${esc(errText(e))} <button type="button" class="btn" id="cqRetry">Reintentar</button> <button type="button" class="btn" id="cqVolver">Volver</button></div></div>`;
  $('#cqRetry').onclick=()=>chqEmpezar(l);$('#cqVolver').onclick=chqInicio}}
const PASOS=['Escuchar','Leer','Hablar','Escribir'];
function chqPaso(){const v=$('#v-chequeo'),c=CQ,l=c.l,p=c.paso;stopAudio();
 const head=`<div class="cqprog">${PASOS.map((n,i)=>`<span class="${i<p?'ok':i===p?'on':''}">${i+1}. ${n}</span>`).join('')}</div>`;
 const mc=(sec,items)=>items.map((it,ti)=>it.preguntas.slice(0,2).map((q,qi)=>{const k=ti+'-'+qi,sel=c.resp[sec][k];
   return `<div class="qq"><p>${esc(q[0])}</p><div class="qops">${shuffled([q[0],q[1],q[2]||0],ti*3+qi).map(o=>`<button type="button" data-sec="${sec}" data-k="${k}" data-ok="${o.ok?1:0}" data-t="${esc(o.t)}" class="${sel===o.t?'sel':''}">${esc(o.t)}</button>`).join('')}</div></div>`}).join('')).join('');
 let body='';
 if(p===0)body=`<h3>1. Escuchar</h3><p class="cqtip">Escucha cada audio sin leer. Puedes oírlo hasta dos veces. Luego responde.</p>`+c.j.escuchar.slice(0,3).map((it,i)=>`<div class="cqblock"><button type="button" class="btn pri" data-play="${i}">Escuchar audio ${i+1}</button><span class="small mut" id="oid${i}">${(c.oidos[i]||0)} de 2</span>${mc('escuchar',[it]).replace(/data-k="0-/g,`data-k="${i}-`)}</div>`).join('');
 if(p===1)body=`<h3>2. Leer</h3><p class="cqtip">Lee cada texto y responde. Sin traductor.</p>`+c.j.leer.slice(0,3).map((it,i)=>`<div class="cqblock"><p class="cqtxt">${esc(it.texto)}</p>${mc('leer',[it]).replace(/data-k="0-/g,`data-k="${i}-`)}</div>`).join('');
 if(p===2)body=`<h3>3. Hablar</h3><p class="cqtip">Responde en voz alta con el micrófono, entre 30 y 60 segundos. Si no tienes micrófono, escríbelo como lo dirías, sin corregirte mucho.</p>`+c.j.hablar.slice(0,2).map((h,i)=>`<div class="cqblock"><p class="cqcons">${esc(h.consigna)}</p><div class="cqrow"><button type="button" class="mic" data-mic="${i}" aria-label="Hablar"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><textarea data-hab="${i}" placeholder="Tu respuesta aparece aquí…">${esc(c.habla[i])}</textarea></div></div>`).join('');
 if(p===3)body=`<h3>4. Escribir</h3><p class="cqtip">Escribe entre 60 y 100 palabras. Sin traductor: lo que te salga está bien.</p><div class="cqblock"><p class="cqcons">${esc(c.j.escribir.consigna)}</p><textarea id="cqEsc" rows="7">${esc(c.escrito)}</textarea><span class="small mut" id="cqCnt"></span></div>`;
 v.innerHTML=`<div class="chq"><div class="cqhoja paper"><span class="cinta" aria-hidden="true"></span><span class="type">CHEQUEO · ${l==='en'?'INGLÉS':'ALEMÁN'}</span>${head}${body}
  <div class="cqnav">${p>0?'<button type="button" class="btn" id="cqAtras">Atrás</button>':'<button type="button" class="btn" id="cqSalir">Salir</button>'}<button type="button" class="btn pri" id="cqSig">${p<3?'Siguiente':'Terminar y ver mi nivel'}</button></div></div></div>`;
 $$('#v-chequeo [data-sec]').forEach(b=>b.onclick=()=>{c.resp[b.dataset.sec][b.dataset.k]=b.dataset.t;c.resp[b.dataset.sec]['ok'+b.dataset.k]=b.dataset.ok==='1';b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b))});
 $$('#v-chequeo [data-play]').forEach(b=>b.onclick=async()=>{const i=+b.dataset.play;if((c.oidos[i]||0)>=2)return;c.oidos[i]=(c.oidos[i]||0)+1;$('#oid'+i).textContent=c.oidos[i]+' de 2';b.disabled=true;b.textContent='Escuchando…';await speakWait(c.j.escuchar[i].texto,l,1);b.disabled=c.oidos[i]>=2;b.textContent=c.oidos[i]>=2?'Ya lo escuchaste 2 veces':'Escuchar otra vez'});
 $$('#v-chequeo [data-hab]').forEach(t=>t.oninput=()=>{c.habla[+t.dataset.hab]=t.value});
 $$('#v-chequeo [data-mic]').forEach(b=>{if(!dict){b.hidden=true;return}b.onclick=()=>{const i=+b.dataset.mic,ta=$(`[data-hab="${i}"]`);cL=l;
  if(b.classList.contains('listening')){dict.stop().catch(()=>{});return}
  dict.onFinal(({text})=>{ta.value=(ta.value+' '+text).trim();c.habla[i]=ta.value});dict.onState(({state})=>{b.classList.toggle('listening',state==='listening')});dict.start().catch(()=>{b.hidden=true})}});
 const cnt=()=>{const t=$('#cqEsc');if(!t)return;c.escrito=t.value;$('#cqCnt').textContent=(t.value.trim().split(/\s+/).filter(Boolean).length)+' palabras'};
 if($('#cqEsc')){$('#cqEsc').oninput=cnt;cnt()}
 if($('#cqAtras'))$('#cqAtras').onclick=()=>{c.paso--;chqPaso()};
 if($('#cqSalir'))$('#cqSalir').onclick=()=>{CQ=null;chqInicio()};
 $('#cqSig').onclick=()=>{if(p<3){c.paso++;chqPaso();scrollTo(0,0)}else chqEvaluar()}}
function nivBandas(sec){const c=CQ;let val=nivVal(c.bands[0])-2;
 for(let ti=0;ti<3;ti++){const ok=[0,1].filter(qi=>c.resp[sec]['ok'+ti+'-'+qi]).length;const b=nivVal(c.bands[ti]);
  if(ok===2)val=b;else{if(ok===1)val=b-1;break}}
 return NIV[Math.max(0,val)]}
async function chqEvaluar(){const c=CQ,l=c.l,v=$('#v-chequeo');stopAudio();
 v.innerHTML=`<div class="chq"><div class="cargando paper"><span class="cinta"></span><h3>Revisando tu chequeo…</h3><div class="chat"><div class="msg them typing"><i></i><i></i><i></i></div></div></div></div>`;
 const task=`Evalúa según el MCER la producción de una estudiante hispanohablante de ${LANGN[l]}.
HABLAR (transcripción automática de voz o texto escrito como lo diría; ignora puntuación y mayúsculas):
${c.j.hablar.slice(0,2).map((h,i)=>`${i+1}) Consigna: ${h.consigna}\nRespuesta: ${c.habla[i]||'(vacía)'}`).join('\n')}
ESCRIBIR:
Consigna: ${c.j.escribir.consigna}
Texto: ${c.escrito||'(vacío)'}
Para cada habilidad da un nivel entre A1, A1+, A2, A2+, B1, B1+, B2, B2+, C1, según rango de vocabulario, corrección, fluidez y coherencia. Si está vacía o en español, nivel A1. Sé justo, ni generoso ni duro.
Devuelve SOLO JSON: {"hablar":{"nivel":"..","bien":"en español, una frase sobre lo que hizo bien","mejorar":"en español, una o dos frases concretas con un ejemplo corregido"},"escribir":{"nivel":"..","bien":"..","mejorar":".."}}`;
 let ev=null;try{ev=parse(await aiText(task,'default',true))}catch(e){ev=null}
 const res={escuchar:nivBandas('escuchar'),leer:nivBandas('leer'),hablar:ev&&ev.hablar&&NIV.includes(ev.hablar.nivel)?ev.hablar.nivel:null,escribir:ev&&ev.escribir&&NIV.includes(ev.escribir.nivel)?ev.escribir.nivel:null};
 const vals=Object.values(res).filter(Boolean).map(nivVal),glob=NIV[Math.round(vals.reduce((a,b)=>a+b,0)/vals.length)];
 const nom={escuchar:'Escuchar',leer:'Leer',hablar:'Hablar',escribir:'Escribir'};
 const foco=Object.entries(res).filter(([,x])=>x).sort((a,b)=>nivVal(a[1])-nivVal(b[1]))[0][0];
 const reg={fecha:dk(),l,global:glob,res,foco:nom[foco],fb:ev||null};
 S.chequeos=(S.chequeos||[]).concat([reg]);LVL[l]=glob;logMin(l,20);save();confetti();
 const consejo={escuchar:'Más Historias en modo «Solo escuchar primero» y series con subtítulos en el idioma.',leer:'Una historia extra por semana, leída sin traducción, tocando solo las palabras que de verdad no entiendas.',hablar:'Más Conversar: dos charlas cortas por semana y decir en voz alta las frases de cada escena.',escribir:'Escribir tus respuestas en Conversar con frases completas y revisar tu banco de errores.'}[foco];
 v.innerHTML=`<div class="chq"><div class="cqres paper"><span class="cinta" aria-hidden="true"></span>
  <span class="type">RESULTADO · ${l==='en'?'INGLÉS':'ALEMÁN'} · ${reg.fecha}</span>
  <div class="cqtop"><div class="nivsello ${l}"><span>tu nivel</span><b>${esc(glob)}</b></div>
   <div class="cqbars">${Object.entries(res).map(([k,x])=>`<div class="cqb"><span>${nom[k]}</span><span class="cqtr"><i style="width:${x?nivVal(x)/9*100:0}%"></i></span><b>${x?esc(x):'sin dato'}</b></div>`).join('')}</div></div>
  <div class="cqfb">${ev?['hablar','escribir'].map(k=>ev[k]?`<div class="tip"><b>${nom[k]}</b><p>✔ ${esc(ev[k].bien||'')}</p><p>→ ${esc(ev[k].mejorar||'')}</p></div>`:'').join(''):'<p class="mut">No pude evaluar hablar y escribir esta vez; el resultado usa escuchar y leer.</p>'}
   <div class="tip foco"><b>Tu foco hasta el próximo chequeo: ${nom[foco]}</b><p>${consejo}</p><p class="small">Las conversaciones y las historias nuevas ya se ajustan a ${esc(glob)}.</p></div></div>
  <div class="cqnav"><button type="button" class="btn pri" id="cqFin">Listo</button></div></div></div>`;
 $('#cqFin').onclick=()=>{CQ=null;chqInicio()}}

function dictConv(){if(!dict)return;dict.onFinal(({text})=>{$('#cIn').value=($('#cIn').value+' '+text).trim()});dict.onState(({state})=>{$('#mic').classList.toggle('listening',state==='listening');$('#mic').setAttribute('aria-label',state==='listening'?'Detener':'Hablar')})}
function route(){let h=location.hash.slice(1);if(h==='hoy'||h==='escenas'||!h)h='ruta';let v=h;
 if(h.startsWith('escena-')){v='escena';openUnit(h.slice(7))}else if(h.startsWith('historia-')){v='historia';openStory(h.slice(9))}else if(!['ruta','plan','chequeo','historias','postales','conversar','tarjetas','series'].includes(h))v='ruta';
 if(v!=='historia')stopAudio();
 $$('section.v').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 $$('nav.tabs a').forEach(a=>{const on=a.getAttribute('href')==='#'+(v==='escena'?'ruta':v==='historia'?'historias':v);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(v==='tarjetas')renderCards();if(v==='postales')renderAll();if(v==='ruta')renderHome();if(v==='historias')renderLib();if(v==='plan'){planSem=null;renderPlan()}if(v==='chequeo'&&!CQ)chqInicio();if(v==='conversar')dictConv();if(v==='historias'){const b=String(LVL[$('#hL').value]||'').replace('+','');if(['A1','A2','B1'].includes(b))$('#hLv').value=b}if(v==='escena'||v==='historia')scrollTo(0,0)}
window.addEventListener('hashchange',route);

load();aplicarNivel();fillScen();renderHome();renderCards();route();
$('#saveNote').textContent=IN_CLAUDE?'Guardado en este navegador':'Guardado en este navegador';if(!IN_CLAUDE)$('#backup').hidden=false;
(async()=>{
 try{tts=await window.claude?.use('tts')}catch(e){}
 try{sample=await window.claude?.use('sample')}catch(e){}
 try{dict=await window.claude?.use('dictation')}catch(e){}
 try{if(!dict)dict=webDict();if(dict){$('#mic').hidden=false;dictConv()}}catch(e){}
 try{const db=await window.claude?.use('db'),user=await window.claude?.use('user');const id=user&&await user.id();
  if(db&&id){const r=db.doc('data/users/'+id+'/progress');const snap=await r.get();
   if(snap.exists){const v=snap.data();S={log:v.log||{},done:v.done||{},cards:(v.cards||[]).map(c=>({...c})),lang:v.lang||'en',checks:v.checks||{},read:v.read||{},stories:(v.stories||[]).map(s=>({...s})),examen:v.examen||{},chequeos:Array.isArray(v.chequeos)?v.chequeos:[]}}
   ref=r;if(!snap.exists)save();aplicarNivel();$('#saveNote').textContent='Guardado en tu cuenta';route()}}catch(e){}
})();

// ---- Respaldo (fuera de Claude) ----
$('#bkDown').onclick=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='pasaporte-respaldo-'+dk()+'.json';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
$('#bkUp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const v=JSON.parse(r.result);if(!v||typeof v!=='object'||!v.log||!v.done||!Array.isArray(v.cards))throw 0;S={log:v.log,done:v.done,cards:v.cards,lang:v.lang||'en',checks:v.checks||{},read:v.read||{},stories:Array.isArray(v.stories)?v.stories:[],examen:v.examen||{},chequeos:Array.isArray(v.chequeos)?v.chequeos:[]};save();route();$('#saveNote').textContent='Respaldo cargado'}catch(x){$('#saveNote').textContent='Ese archivo no es un respaldo válido.'}};r.readAsText(f);e.target.value=''};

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
