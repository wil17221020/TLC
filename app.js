/* WDC Store — lógica de la tienda (catálogo, carrito y pedido por WhatsApp) */
{
const byId=Object.fromEntries(P.map(x=>[x.id,x]));
K.forEach(k=>{k.was=k.inc.reduce((a,i)=>a+byId[i].p,0);k.c='Kit';byId[k.id]=k});
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>CONFIG.moneda+v.toLocaleString('es-DO');
const CUT=new Set(['resolution','burst','burstplus','delgada','iasoorig','matrix','kit-life','kit-reductor']);
const img=x=>'img/'+(x.img||x.id)+'.webp';
const cut=x=>CUT.has(x.img||x.id)?' class="cut"':'';
$('#yr').textContent=new Date().getFullYear();$('#nProd').textContent=P.length;

let cat='Todos',cart={};
try{cart=JSON.parse(localStorage.getItem('wdc-cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('wdc-cart',JSON.stringify(cart))}catch(e){}};

const cats=['Todos',...new Set(P.map(x=>x.c))];
$('#cats').innerHTML=cats.map(c=>`<button class="chip" data-c="${esc(c)}" aria-pressed="${c===cat}">${esc(c)}</button>`).join('')+`<a class="chip" href="#kits" style="display:grid;place-items:center;text-decoration:none">Kits</a>`;

function grid(){
  const q=$('#q').value.trim().toLowerCase(),so=$('#sort').value;
  let L=P.filter(x=>(cat==='Todos'||x.c===cat)&&(x.n+' '+x.s+' '+x.c).toLowerCase().includes(q));
  L.sort(so==='asc'?(a,b)=>a.p-b.p:so==='desc'?(a,b)=>b.p-a.p:so==='az'?(a,b)=>a.n.localeCompare(b.n):(a,b)=>a.pop-b.pop);
  $('#grid').innerHTML=L.length?L.map(x=>`<article class="card"><button class="ph" data-open="${x.id}" aria-label="Ver ${esc(x.n)}"><img loading="lazy"${cut(x)} src="${img(x)}" alt="${esc(x.n)}"><span class="cat">${esc(x.c)}</span></button><div class="body"><h3>${esc(x.n)}</h3><p>${esc(x.s)}</p><div class="row"><span class="price">${money(x.p)}</span><button class="add" data-add="${x.id}">Agregar</button></div></div></article>`).join('')
  :`<div class="empty">No encontramos productos con “${esc(q)}”. Prueba otra palabra o elige “Todos”.</div>`;
}
$('#kgrid').innerHTML=K.map(k=>`<article class="kit"><div class="kph"><img loading="lazy"${cut(k)} src="${img(k)}" alt="${esc(k.n)}"></div><div class="body"><span class="save">Ahorras ${money(k.was-k.p)}</span><h3>${esc(k.n)}</h3><p>${esc(k.s)}</p><ul>${k.inc.map(i=>`<li>${esc(byId[i].n)}</li>`).join('')}</ul><div class="row"><span class="price">${money(k.p)}<span class="was">${money(k.was)}</span></span><button class="add" data-add="${k.id}">Agregar kit</button></div></div></article>`).join('');

function renderCart(){
  const ids=Object.keys(cart).filter(i=>byId[i]&&cart[i]>0);
  let n=0,t=0;ids.forEach(i=>{n+=cart[i];t+=cart[i]*byId[i].p});
  $('#count').textContent=n;$('#total').textContent=money(t);
  $('#items').innerHTML=ids.length?ids.map(i=>{const x=byId[i];return `<div class="it"><img src="${img(x)}" alt=""><div><b>${esc(x.n)}</b><small>${money(x.p)} c/u</small></div><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Quitar uno">−</button><span>${cart[i]}</span><button data-q="${i}" data-d="1" aria-label="Agregar uno">+</button></div></div>`}).join('')
  :`<div class="ecart"><b style="font:700 22px Fraunces,serif;color:var(--ink)">Tu carrito está vacío</b><p>Agrega productos del catálogo o un kit.</p></div>`;
  return {ids,t};
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1800)}
function add(id,btn){cart[id]=(cart[id]||0)+1;save();renderCart();toast(byId[id].n+' agregado');if(btn){const o=btn.textContent;btn.classList.add('ok');btn.textContent='✓ Agregado';setTimeout(()=>{btn.classList.remove('ok');btn.textContent=o},1200)}}
const setOpen=(on)=>{$('#drawer').classList.toggle('on',on);$('#scrim').classList.toggle('on',on);$('#drawer').setAttribute('aria-hidden',!on)};

function openModal(id){
  const x=byId[id];
  $('#mbox').innerHTML=`<div class="mph"><img${cut(x)} src="${img(x)}" alt="${esc(x.n)}"></div><div class="mi"><span class="save" style="background:var(--lime)">${esc(x.c)}</span><h2 id="mt">${esc(x.n)}</h2><p>${esc(x.d)}</p><h4>Lo que te aporta</h4><ul>${x.k.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><h4>Modo de uso</h4><ul>${x.u.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p style="font-size:13px">Sigue siempre las indicaciones de la etiqueta del producto.</p><div class="row"><span class="price" style="font-size:26px">${money(x.p)}</span><button class="btn lime" data-add="${x.id}">Agregar al carrito</button></div></div><button class="x mx" data-close aria-label="Cerrar">×</button>`;
  $('#modal').classList.add('on');$('#scrim').classList.add('on');$('#mbox [data-close]').focus();
}
const closeModal=()=>{$('#modal').classList.remove('on');if(!$('#drawer').classList.contains('on'))$('#scrim').classList.remove('on')};

function orderText(){
  const {ids,t}=renderCart();
  if(!ids.length)return null;
  const L=ids.map(i=>`• ${cart[i]} x ${byId[i].n} — ${money(cart[i]*byId[i].p)}`);
  return `Hola WDC Store, quiero hacer este pedido:\n\n${L.join('\n')}\n\nTotal: ${money(t)}\nNombre: ${$('#nm').value.trim()}\nEntrega: ${$('#ad').value.trim()||'Por coordinar'}\nPago: ${$('#pay').value}${$('#nt').value.trim()?'\nNota: '+$('#nt').value.trim():''}`;
}

document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'),o=e.target.closest('[data-open]'),q=e.target.closest('[data-q]'),c=e.target.closest('[data-c]');
  if(a){add(a.dataset.add,a.classList.contains('add')?a:null);if(a.closest('#modal'))closeModal()}
  else if(o){e.preventDefault();openModal(o.dataset.open)}
  else if(q){const i=q.dataset.q;cart[i]=Math.max(0,(cart[i]||0)+ +q.dataset.d);if(!cart[i])delete cart[i];save();renderCart()}
  else if(c){cat=c.dataset.c;document.querySelectorAll('.chip[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat));grid();$('#catalogo').scrollIntoView()}
  else if(e.target.closest('[data-close]')||e.target.id==='modal')closeModal();
});
$('#openCart').onclick=()=>setOpen(true);
$('#closeCart').onclick=()=>setOpen(false);
$('#scrim').onclick=()=>{setOpen(false);closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);closeModal()}});
$('#q').oninput=grid;$('#sort').onchange=grid;
$('#checkout').addEventListener('submit',e=>{
  e.preventDefault();const t=orderText();
  if(!t){$('#msg').textContent='Agrega al menos un producto.';return}
  const url='https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(t);
  try{window.open(url,'_blank','noopener')}catch(err){}
  $('#msg').innerHTML=`Tu pedido está listo: <a href="${url}" target="_blank" rel="noopener" style="color:#1a9e4b;font-weight:700">abrir WhatsApp y enviar</a>. Si no abre, usa “Copiar pedido”.`;
});
$('#copyBtn').onclick=async()=>{const t=orderText();if(!t){$('#msg').textContent='Agrega al menos un producto.';return}
  try{await navigator.clipboard.writeText(t);$('#msg').textContent='Pedido copiado. Pégalo en WhatsApp.'}catch(err){$('#msg').textContent='No se pudo copiar automáticamente.'}};
grid();renderCart();
}
