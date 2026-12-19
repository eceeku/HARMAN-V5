'use strict';
// Kurgusal gıda aromaları için demo sepet ve fiyatlandırma.
const catalog=[{"name": "Elma", "price": 85}, {"name": "Nane", "price": 70}, {"name": "Üzüm", "price": 95}, {"name": "Şeftali", "price": 90}, {"name": "Tarçın", "price": 75}, {"name": "Limon", "price": 80}, {"name": "Çilek", "price": 95}, {"name": "Mango", "price": 110}, {"name": "Ananas", "price": 105}, {"name": "Portakal", "price": 85}, {"name": "Vanilya", "price": 120}, {"name": "Hindistan cevizi", "price": 100}];
const flavorNames=catalog.map(x=>x.name);
const palette=['#caa76b','#9bbca5','#9e94b2','#d18e79','#85a8bf','#e3c66e','#b78aaf','#8da56a','#d7a35f','#79b8b2','#d5a5a5','#b4b1a0'];
const state=[{flavor:'Elma',value:40},{flavor:'Nane',value:35},{flavor:'Üzüm',value:25}];
const inputs=document.querySelector('#mixInputs');
function renderMixInputs(){
  inputs.replaceChildren();
  state.forEach((item,index)=>{
    const row=document.createElement('div'); row.className='mix-row';
    const head=document.createElement('div');head.className='mix-row-head';
    const label=document.createElement('label'); label.setAttribute('for','amount'+index);label.textContent='Aroma '+(index+1);
    const select=document.createElement('select');select.setAttribute('aria-label','Aroma '+(index+1));
    flavorNames.forEach(name=>{const option=document.createElement('option');option.value=name;option.textContent=name;select.append(option);});
    select.value=item.flavor;select.addEventListener('change',()=>{item.flavor=select.value;updateMix();});
    const output=document.createElement('output');output.id='amountOutput'+index;output.textContent=item.value+'%';
    const slider=document.createElement('input');slider.type='range';slider.id='amount'+index;slider.min=0;slider.max=100;slider.step=1;slider.value=item.value;
    slider.setAttribute('aria-label',item.flavor+' oranı');
    slider.addEventListener('input',()=>{item.value=Number(slider.value);output.textContent=item.value+'%';updateMix();});
    const remove=document.createElement('button');remove.type='button';remove.className='btn outline';remove.textContent='Kaldır';remove.disabled=state.length<=1;remove.onclick=()=>{state.splice(index,1);renderMixInputs();};head.append(label,select,output,remove);row.append(head,slider);inputs.append(row);
  });document.querySelector('#addFlavor').disabled=state.length>=flavorNames.length;updateMix();
}
function updateMix(){
  const total=state.reduce((s,item)=>s+item.value,0);
  document.querySelector('#mixTotal').textContent=total+'%';
  document.querySelector('#mixDetails').textContent=state.map(x=>x.flavor+' %'+x.value).join(' · ');
  const msg=document.querySelector('#mixMessage');msg.classList.toggle('warn',total!==100);
  msg.textContent=total===100?'Oranlar dengeli.':'Toplam %100 olmalı ('+(total>100?'%'+(total-100)+' fazla':'%'+(100-total)+' eksik')+').';
  const price=state.reduce((sum,x)=>sum+catalog.find(a=>a.name===x.flavor).price*x.value/100,0);
  document.querySelector('#mixPrice').textContent=total===100?price.toFixed(2)+' TL / 100 g':'Oranları dengele';
  document.querySelector('#addMix').disabled=total!==100;
  const donut=document.querySelector('#donut');
  if(total<=0){donut.style.background='#435246';return;}
  let pos=0;const segments=state.map((a,i)=>{const start=pos;pos+=a.value/total*100;return palette[i]+' '+start+'% '+pos+'%';});
  donut.style.background='conic-gradient('+segments.join(',')+')';
  donut.setAttribute('aria-label',state.map(a=>a.flavor+' yüzde '+a.value).join(', '));
}
function balance(){const sum=state.reduce((a,b)=>a+b.value,0);const raw=state.map(x=>sum?x.value*100/sum:100/state.length);const rounded=raw.map(Math.floor);let left=100-rounded.reduce((a,b)=>a+b,0);const order=raw.map((_,i)=>i).sort((a,b)=>(raw[b]-rounded[b])-(raw[a]-rounded[a]));for(let j=0;j<left;j++)rounded[order[j%order.length]]++;state.forEach((x,i)=>x.value=rounded[i]);renderMixInputs();}
document.querySelector('#addFlavor').onclick=()=>{if(state.length>=flavorNames.length)return;state.push({flavor:flavorNames.find(n=>!state.some(x=>x.flavor===n))||flavorNames[0],value:0});renderMixInputs();};
document.querySelector('#balanceMix').addEventListener('click',balance);
document.querySelector('#resetMix').addEventListener('click',()=>{state.splice(0,state.length,{flavor:'Elma',value:40},{flavor:'Nane',value:35},{flavor:'Üzüm',value:25});renderMixInputs();});
renderMixInputs();
// DOM etkileşimi 2: ürün kategori filtreleme.
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{const category=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});document.querySelectorAll('.product').forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category;});}));
// DOM etkileşimi 3: mobil menü.
const menuToggle=document.querySelector('#menuToggle'),nav=document.querySelector('#mainNav');menuToggle.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(isOpen));menuToggle.setAttribute('aria-label',isOpen?'Menüyü kapat':'Menüyü aç');});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
// DOM etkileşimi 4: karakter sayacı ve anlık form doğrulama.
const form=document.querySelector('#contactForm');const fields={name:form.elements.namedItem('name'),email:form.elements.namedItem('email'),message:form.elements.namedItem('message')};
function validate(name){const el=fields[name];const val=el.value.trim();let error='';if(!val)error='Bu alan boş bırakılamaz.';else if(name==='name'&&val.length<2)error='En az 2 karakter girin.';else if(name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))error='Geçerli e-posta adresi girin.';else if(name==='message'&&val.length<10)error='En az 10 karakter yazın.';document.getElementById(name+'Error').textContent=error;el.setAttribute('aria-invalid',String(!!error));return !error;}
Object.keys(fields).forEach(name=>fields[name].addEventListener('input',()=>{if(name==='message')document.querySelector('#charCount').textContent=fields.message.value.length+' / 1000';if(fields[name].getAttribute('aria-invalid')!==null)validate(name);}));
form.addEventListener('submit',event=>{const results=Object.keys(fields).map(validate);if(results.includes(false)){event.preventDefault();const first=Object.keys(fields).find(name=>fields[name].getAttribute('aria-invalid')==='true');fields[first].focus();}});

const cart=[];
function addCart(name,price){cart.push({name,price});renderCart();}
function renderCart(){const root=document.querySelector('#cartItems');root.replaceChildren();cart.forEach((item,i)=>{const row=document.createElement('div');row.className='cart-row';const label=document.createElement('span');label.textContent=item.name+' · '+item.price.toFixed(2)+' TL';const b=document.createElement('button');b.textContent='Kaldır';b.className='btn outline';b.onclick=()=>{cart.splice(i,1);renderCart();};row.append(label,b);root.append(row);});document.querySelector('#cartCount').textContent=cart.length;document.querySelector('#cartTotal').textContent='Toplam: '+cart.reduce((s,x)=>s+x.price,0).toFixed(2)+' TL';document.querySelector('#checkout').disabled=!cart.length;document.querySelector('#checkoutMessage').textContent='';}
document.querySelectorAll('.add-cart').forEach(b=>b.onclick=()=>{const item=catalog[Number(b.dataset.index)];addCart(item.name,item.price);b.textContent='Eklendi ✓';setTimeout(()=>b.textContent='Sepete ekle',900);});
document.querySelector('#addMix').onclick=()=>{if(state.reduce((s,x)=>s+x.value,0)!==100)return;addCart('Özel gıda aroması karışımı: '+state.map(x=>x.flavor+' %'+x.value).join(' / '),state.reduce((s,x)=>s+catalog.find(a=>a.name===x.flavor).price*x.value/100,0));};
document.querySelector('#checkout').onclick=()=>{if(!cart.length)return;cart.length=0;renderCart();document.querySelector('#checkoutMessage').textContent='Demo sipariş tamamlandı. Gerçek ödeme veya sipariş oluşturulmadı.';};renderCart();

// Tema tercihi: tarayicida saklanir, sayfa yenilenince geri yuklenir.
(function(){
  const toggle=document.getElementById('themeToggle');
  if(!toggle)return;
  let theme='dark';
  try{if(localStorage.getItem('harman-theme')==='light')theme='light';}catch(e){}
  function applyTheme(){
    const light=theme==='light';
    document.documentElement.dataset.theme=theme;
    toggle.setAttribute('aria-pressed',String(light));
    toggle.setAttribute('aria-label',light?'Karanlık temaya geç':'Aydınlık temaya geç');
    toggle.innerHTML=light?'☾ <span>Karanlık</span>':'☀ <span>Aydınlık</span>';
  }
  toggle.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme();try{localStorage.setItem('harman-theme',theme);}catch(e){}});
  applyTheme();
})();
