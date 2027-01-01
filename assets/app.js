(()=>{
const H=document.documentElement,R=document.currentScript.src.replace(/assets\/app\.js.*/,''),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let saved;try{saved=localStorage.theme}catch(e){}
H.dataset.theme=saved||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');H.classList.add('js');
window.findImg=(n,ok,no)=>{const L=[];['assets/img/','assets/images/','assets/','images/','img/',''].forEach(d=>['png','jpg','jpeg','webp','png.png','PNG','JPG'].forEach(e=>L.push(d+'hero-'+n+'.'+e)));
const next=i=>{if(i>=L.length)return no&&no();const m=new Image();m.onload=()=>ok(m,L[i]);m.onerror=()=>next(i+1);m.src=R+L[i]};next(0)};
const P=[['شروع','index.html','خانه','وایب کدینگ'],['شروع','Roadmap/index.html','رود مپ','مسیر یادگیری'],['اسکیل','Skills/index.html','اسکیل چیست','skill'],['اسکیل','Skills/writing.html','ساخت و تست','SKILL.md'],['اسکیل','Skills/examples.html','نمونه‌های آماده','commit review'],['ابزارها','MCP/index.html','MCP','context7 playwright'],['ابزارها','Tokens/index.html','توکن و حافظه','rtk serena memory'],['ابزارها','Agents/index.html','ساب‌ایجنت و hook','agent'],['مدل','FineTune/index.html','فاین‌تیون','lora qlora unsloth'],['مدل','FineTune/data.html','داده و ارزیابی','eval jsonl']];
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const hl=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').split('\n').map(l=>/^\s*(#|\/\/)|^---$/.test(l)?`<i>${l}</i>`:l.replace(/("[^"]*"|'[^']*')/g,'<em>$1</em>').replace(/^(\s*)([\w-]+):(?=\s|$)/,'$1<b>$2</b>:').replace(/(\s{2,}#\s.*)$/,'<i>$1</i>')).join('\n');
const land=()=>{let s='';for(let k=1;k<10;k++){let d='';for(let j=0;j<=72;j++){const t=j/72*6.2832,r=k*30*(1+.13*Math.sin(3*t+k*.3)+.09*Math.cos(2*t-k*.2));d+=(j?'L':'M')+(380+r*1.3*Math.cos(t)).toFixed(0)+' '+(330+r*Math.sin(t)).toFixed(0)}s+=`<path d="${d}Z" style="--i:${k}"/>`}return `<div class="sky" aria-hidden="true"><svg class="land" viewBox="0 0 760 660">${s}<circle cx="380" cy="330" r="8"/></svg></div>`};
function theme(ev){const n=H.dataset.theme=='dark'?'light':'dark',set=()=>{H.dataset.theme=n;try{localStorage.theme=n}catch(e){}};
if(!document.startViewTransition||calm)return set();H.style.setProperty('--x',ev.clientX+'px');H.style.setProperty('--y',ev.clientY+'px');H.classList.add('vt');document.startViewTransition(set).finished.finally(()=>H.classList.remove('vt'))}

document.addEventListener('DOMContentLoaded',()=>{
const all=s=>[...document.querySelectorAll(s)];
let path=decodeURI(location.pathname);if(path.endsWith('/'))path+='index.html';
const i=/\/agents?(\/|-index\.html|\.html)/i.test(path)?P.findIndex(p=>p[1]=='Agents/index.html'):Math.max(0,P.findIndex((p,n)=>n&&path.endsWith('/'+p[1])));
all('body>nav,.next').forEach(e=>e.remove());
all('img[data-img]').forEach(m=>{const fix=()=>findImg(m.dataset.img,f=>m.src=f.src,()=>{m.closest('header')?.classList.remove('has');m.remove()});if(m.complete&&!m.naturalWidth)fix();else m.addEventListener('error',fix,{once:true})});

const a=el('aside');a.id='menu';let h=`<a class="brand" href="${R}index.html"><b>و</b>از وایب تا وزن‌ها</a><input type="search" placeholder="جستجو…" aria-label="جستجو">`,g='';
P.forEach(([gr,url,name,key],n)=>{if(gr!=g){h+=(g?'</div>':'')+`<div><h4>${gr}</h4>`;g=gr}h+=`<a href="${R+url}" data-k="${name} ${key}"${n==i?' class="on" aria-current="page"':''}>${name}</a>`;if(n==i)h+='<div class="toc"></div>'});
a.innerHTML=h+'</div>';
const toc=a.querySelector('.toc'),spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)[...toc.children].forEach(l=>l.classList.toggle('now',l.hash=='#'+e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});
all('section h2').forEach((x,k)=>{x.id='s'+k;const l=el('a');l.textContent=x.textContent;l.href='#s'+k;toc.append(l);spy.observe(x)});
const q=a.querySelector('input');q.oninput=()=>{const v=q.value.trim().toLowerCase();a.querySelectorAll('a[data-k]').forEach(l=>l.hidden=!l.dataset.k.toLowerCase().includes(v));a.querySelectorAll(':scope>div').forEach(d=>d.hidden=!d.querySelector('a[data-k]:not([hidden])'))};

const phone=matchMedia('(max-width:900px)'),shade=el('div','shade'),foot=el('footer');
const ic=(c,d)=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const step=(n,c,label,d)=>P[n]?`<a class="${c}" href="${R+P[n][1]}" aria-label="${label}: ${P[n][2]}">${ic('',`<path d="${d}"/>`)}</a>`:`<span class="${c}" aria-hidden="true">${ic('',`<path d="${d}"/>`)}</span>`;
const dock=el('div','dock',step(i-1,'pv','صفحه‌ی قبلی','M9 5l7 7-7 7')+
`<button class="mn" aria-controls="menu" aria-expanded="false"><b>☰</b><span>${P[i][2]}<small>${(i+1).toLocaleString('fa-IR')} از ${P.length.toLocaleString('fa-IR')}</small></span></button>`+
step(i+1,'nx','صفحه‌ی بعدی','M15 5l-7 7 7 7')+
`<button class="th" aria-label="حالت روشن یا تاریک">${ic('moon','<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>')}${ic('sun','<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>')}</button>`+
`<button class="up" aria-label="برگشت به بالا"><svg viewBox="0 0 54 38"><path d="M4 6C14 6 15 30 28 32S44 33 50 34"/><circle r="4.5"/></svg></button>`);
[[i-1,'قبلی',''],[i+1,'بعدی','nx']].forEach(([n,w,c])=>{if(!P[n])return;const l=el('a',c,`<small>${w}</small>${P[n][2]}`);l.href=R+P[n][1];foot.append(l)});
document.body.append(foot,a,shade,dock);
const mn=dock.querySelector('.mn');let goto=null;
const set=v=>{H.classList.toggle('open',v);mn.setAttribute('aria-expanded',v)};
const open=v=>{const was=H.classList.contains('open');
if(v){if(was||!phone.matches)return;set(true);history.pushState({sheet:1},'');const on=a.querySelector('a.on');if(on)a.scrollTop=on.offsetTop-a.clientHeight/2}
else if(was){history.state&&history.state.sheet?history.back():set(false)}};
addEventListener('popstate',()=>{set(false);if(goto){const t=goto;goto=null;setTimeout(()=>t.scrollIntoView({behavior:calm?'auto':'smooth'}),60)}});
addEventListener('pageshow',()=>set(false));
mn.onclick=()=>open(!H.classList.contains('open'));shade.onclick=()=>open(false);
a.onclick=e=>{const l=e.target.closest('a');if(!l||!H.classList.contains('open'))return;e.preventDefault();
const h=l.getAttribute('href');if(h[0]=='#'){goto=document.querySelector(h);open(false)}else location.replace(l.href)};
let ty=null;a.addEventListener('touchstart',e=>ty=a.scrollTop<1?e.touches[0].clientY:null,{passive:true});
a.addEventListener('touchend',e=>{if(ty!=null&&e.changedTouches[0].clientY-ty>70)open(false)},{passive:true});
dock.querySelector('.th').onclick=theme;dock.querySelector('.up').onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});
dock.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')&&navigator.vibrate)navigator.vibrate(8)});
let ly=scrollY;addEventListener('scroll',()=>{const y=scrollY,end=H.scrollHeight-innerHeight-160;dock.classList.toggle('end',y>end);
if(Math.abs(y-ly)<10)return;dock.classList.toggle('hide',y>ly&&y>260&&y<end);ly=y},{passive:true});
addEventListener('keydown',e=>{if(e.key=='Escape')open(false);if(e.key=='/'&&document.activeElement!=q){e.preventDefault();open(true);q.focus()}});

const hd=document.querySelector('header');let art;
if(hd){if(!i)H.classList.add('home');const t=hd.querySelector('h1');t.innerHTML=t.textContent.trim().split(' ').map((w,k)=>`<span style="--i:${k}">${w}</span>`).join(' ');
hd.insertAdjacentHTML('afterbegin',land());if(i)hd.append(el('div','tab',P[i][0]));art=hd.querySelector('.art');
const nx=P[i+1]||P[0];hd.querySelector('p').after(el('div','hb',`<a href="#s0">بزن بریم</a><a href="${R+nx[1]}">${nx[2]}</a>`));
if(!calm){const sky=hd.querySelector('.land');hd.onpointermove=e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;sky.style.setProperty('--mx',x*24+'px');sky.style.setProperty('--my',y*24+'px');if(art){art.style.setProperty('--ry',x*10+'deg');art.style.setProperty('--rx',-y*8+'deg')}}}}

all('pre').forEach(p=>{const raw=p.textContent,lang=/^(from|import) /m.test(raw)?'python':/^---$/m.test(raw)?'markdown':/^(claude |\/)/m.test(raw)?'terminal':'code';
const w=el('div','code',`<div class="bar"><span>${lang}</span><button>کپی</button></div>`),b=w.querySelector('button');p.before(w);w.append(p);p.innerHTML=hl(raw);
b.onclick=()=>navigator.clipboard?.writeText(raw).then(()=>{b.textContent='کپی شد ✓';setTimeout(()=>b.textContent='کپی',1600)})});

const path2=dock.querySelector('.up path'),dot=dock.querySelector('.up circle'),len=path2.getTotalLength(),flows=all('.flow');
const scroll=()=>{const m=H.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0,pt=path2.getPointAtLength(p*len);dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);
if(art&&!calm)art.style.setProperty('--py',Math.min(scrollY,500)*-.07+'px');
flows.forEach(f=>{const r=f.getBoundingClientRect(),line=innerHeight*.65;f.style.setProperty('--f',Math.max(0,Math.min(1,(line-r.top)/r.height)));f.querySelectorAll('h3').forEach(x=>x.classList.toggle('on',x.getBoundingClientRect().top<line))})};
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();
/* اگر مسیر صفحه‌ی ساب‌ایجنت در ریپو کمی فرق داشت، پیدایش کن */
(async()=>{const T=['Agents/index.html','agents/index.html','Agent/index.html','agent/index.html','Agents/agents-index.html','agents.html','agent.html'];
for(const p of T){try{if((await fetch(R+p,{method:'HEAD'})).ok){if(p!=T[0])all('a[href]').forEach(l=>{if(l.getAttribute('href').endsWith(T[0]))l.href=R+p});return}}catch(e){return}}})();
/* در check.html وضعیت همه‌ی صفحه‌ها را نشان بده */
const o=document.getElementById('o');if(o)(async()=>{for(const[,url,name]of P){let ok=false;try{ok=(await fetch(R+url,{method:'HEAD'})).ok}catch(e){}const p=el('p');p.dir='auto';p.textContent=(ok?'✅ ':'❌ ')+name+' ← '+url;o.append(p)}})();
const bs=el('script');bs.src=R+'assets/bat.js?v=1';document.body.append(bs);
})})();
