(()=>{const R=document.currentScript.src.replace(/assets\/app\.js.*/,''),H=document.documentElement;
let t;try{t=localStorage.theme}catch(e){}H.dataset.theme=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
const P=[['شروع','index.html','خانه','وایب کدینگ'],['شروع','Roadmap/index.html','رود مپ','مسیر یادگیری'],['اسکیل','Skills/index.html','اسکیل چیست','skill'],['اسکیل','Skills/writing.html','ساخت و تست','SKILL.md'],['اسکیل','Skills/examples.html','نمونه‌های آماده','commit review'],['ابزارها','MCP/index.html','MCP','context7 playwright'],['ابزارها','Tokens/index.html','توکن و حافظه','rtk serena memory'],['ابزارها','Agents/index.html','ساب‌ایجنت و hook','agent'],['مدل','FineTune/index.html','فاین‌تیون','lora qlora unsloth'],['مدل','FineTune/data.html','داده و ارزیابی','eval jsonl']];
addEventListener('DOMContentLoaded',()=>{const i=Math.max(0,P.findIndex((p,n)=>n&&decodeURI(location.pathname).endsWith('/'+p[1])));
document.querySelectorAll('body>nav,.next').forEach(e=>e.remove());
const a=document.createElement('aside');let g='',h='<button id="th">روشن / تاریک</button><input id="q" type="search" placeholder="جستجو…" aria-label="جستجو">';
P.forEach((p,n)=>{if(p[0]!=g)h+=`<b>${g=p[0]}</b>`;h+=`<a href="${R+p[1]}" data-k="${p[2]+' '+p[3]}"${n==i?' class="on" aria-current="page"':''}>${p[2]}</a>`;
if(n==i)document.querySelectorAll('section h2').forEach((e,k)=>{e.id='s'+k;h+=`<a class="sub" href="#s${k}">${e.textContent}</a>`})});
a.innerHTML=h;const m=document.createElement('button');m.id='mn';m.textContent='فهرست';m.onclick=()=>a.classList.toggle('open');document.body.append(a,m);
a.onclick=e=>{if(e.target.tagName=='A')a.classList.remove('open')};
a.querySelector('#th').onclick=()=>{H.dataset.theme=H.dataset.theme=='dark'?'light':'dark';try{localStorage.theme=H.dataset.theme}catch(e){}};
a.querySelector('#q').oninput=e=>a.querySelectorAll('a[data-k]').forEach(l=>l.hidden=!l.dataset.k.toLowerCase().includes(e.target.value.toLowerCase()));
const f=document.createElement('footer');[[i-1,'قبلی'],[i+1,'بعدی']].forEach(([n,w])=>{if(P[n])f.innerHTML+=`<a href="${R+P[n][1]}"><small>${w}</small>${P[n][2]}</a>`});document.body.append(f)})})();
/*art*/
(()=>{const R=document.currentScript.src.replace(/assets\/app\.js.*/,'');
window.findImg=(n,ok,no)=>{const L=[];['assets/img/','assets/images/','assets/','images/','img/',''].forEach(d=>['png','jpg','jpeg','webp','png.png','PNG','JPG'].forEach(e=>L.push(d+'hero-'+n+'.'+e)));
const next=i=>{if(i>=L.length)return no&&no();const m=new Image();m.onload=()=>ok(m,L[i]);m.onerror=()=>next(i+1);m.src=R+L[i]};next(0)};
addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('img[data-img]').forEach(el=>{const fix=()=>findImg(el.dataset.img,m=>el.src=m.src,()=>{el.closest('header')?.classList.remove('has');el.remove()});
if(el.complete&&!el.naturalWidth)fix();else el.addEventListener('error',fix,{once:true})})})})();
