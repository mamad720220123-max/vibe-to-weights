(()=>{
if(window.__bat)return;window.__bat=1;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,H=document.documentElement;
const C={k:'#170f3d',w:'#5b46c9',b:'#7a63e6',e:'#caf24b',x:'#fff',p:'#ff6a3d',f:'#fff'};
/* نیمه‌ی چپ هر فریم؛ نیمه‌ی راست آینه‌ی آن است */
const body=['.....','.k...','.kk..','.kpkk','.kbbb','kbbbb','kbebb','kbbbb','wkbfb','wwkbb','.wkbb','...kb','...k.'];
const dead=[...body];dead[5]='kxbxb';dead[6]='kbxbb';dead[7]='kxbxb';
const wing={up:[1,['k','kk','kwk','kwwk','kwwwk','kwwwwkkk','kwwwwwww','kwkwwkww','kk.kk.kk']],
mid:[4,['...kk','.kkwwkk','kwwwwwwk','kwwwwwww','kwwwwwww','kwkkwwkk','k...kk']],
down:[6,['.....kkk','...kkwww','..kwwwww','.kwwwwww','kwwwwkwk','kwwk.k','kwk','kk','k']]};
const mirror=h=>h+[...h].reverse().join('');
const fly=(n,B=body)=>{const[o,w]=wing[n];return Array.from({length:15},(_,y)=>mirror((w[y-o]||'').padEnd(8,'.')+(B[y]||'.....')))};
const sit=['.............','.........k...','.........kk..','.........kpkk','.........kbbb','........kbbbb','........kbebb','......kkkbbbb','.....kwwkkbfb','.....kwwwkkbb','....kwwwwwkbb','....kwwwwwwkb','....kwkwwwwk.','....kk.kkkkk.','.........k.k.'].map(mirror);
const F={up:fly('up'),mid:fly('mid'),down:fly('down'),sit,hurt:fly('mid',dead)};
const draw=rows=>rows.map((r,y)=>[...r.matchAll(/([a-z])\1*/g)].map(m=>`<rect x="${m.index}" y="${y}" width="${m[0].length}" height="1.03" fill="${C[m[1]]}"${m[1]=='e'?' class="ce"':''}/>`).join('')).join('');
/* لباس هر بخش */
const A={Roadmap:[[10,0,6,2,C.p],[9,2,9,1,C.p]],Skills:[[8,0,10,1,C.k],[10,1,6,2,C.k],[17,1,1,4,C.e]],MCP:[[12,0,2,3,C.p],[11,-2,4,2,C.p]],Tokens:[[10,1,6,2,'#17b394'],[12,-1,2,2,C.x]],Agents:[[8,3,10,1,C.e],[8,4,1,4,C.e],[17,4,1,4,C.e]],FineTune:[[6,5,2,3,C.p],[18,5,2,3,C.p],[9,1,8,1,C.p]]};
const acc=(Object.entries(A).find(([k])=>location.pathname.includes('/'+k+'/'))||[0,[]])[1];

document.head.insertAdjacentHTML('beforeend',`<style>
.bat{position:absolute;left:0;top:0;width:74px;z-index:14;touch-action:none;cursor:grab;user-select:none;will-change:transform;-webkit-tap-highlight-color:transparent}
.bat svg{display:block;width:100%;overflow:visible;filter:drop-shadow(0 0 1px #fffb) drop-shadow(0 6px 4px #0006)}
.bat svg>.fr{display:none}.bat[data-f=up] .up,.bat[data-f=mid] .mid,.bat[data-f=down] .down,.bat[data-f=sit] .sit,.bat[data-f=hurt] .hurt{display:inline}
.bat.blink .ce{fill:#7a63e6}
.bat b{position:absolute;bottom:108%;left:50%;translate:-50% 0;background:#fff;color:#170f3d;font:700 13px/1.8 Vazirmatn,Tahoma;padding:0 12px;border-radius:14px 14px 3px 14px;white-space:nowrap;opacity:0;transition:opacity .2s;pointer-events:none}
.bat b.say{opacity:1}
.bat s{display:none;position:absolute;top:-10px;inset-inline:0;text-align:center;text-decoration:none;color:#caf24b;font-size:14px;letter-spacing:4px}
.bat.dizzy s{display:block;animation:dizzy .7s linear infinite}
.bat.ouch svg{animation:ouch .48s}
@keyframes ouch{0%,40%,80%{filter:brightness(2.4) sepia(1) hue-rotate(-50deg) saturate(7)}20%{translate:-8px 0}60%{translate:8px 0}}
@keyframes dizzy{50%{transform:scaleX(-1) translateY(-4px)}}
.hb{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.hb a{text-decoration:none;padding:8px 26px;font-weight:700;background:#caf24b;color:#15173d;border-radius:26px 6px;transition:border-radius .3s}
.hb a+a{background:#ffffff24;color:#fff;border-radius:6px 26px}.hb a:hover{border-radius:14px}
@media(max-width:900px){.bat{width:62px}}
</style>`);
const bat=document.createElement('div');bat.className='bat';bat.setAttribute('aria-hidden','true');bat.dataset.f='sit';
bat.innerHTML=`<svg viewBox="0 -2 26 17" shape-rendering="crispEdges">${Object.entries(F).map(([n,r])=>`<g class="fr ${n}">${draw(r)}</g>`).join('')}<g>${acc.map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`).join('')}</g></svg><b></b><s>✦✦✦</s>`;
document.body.append(bat);
const svg=bat.querySelector('svg'),bubble=bat.querySelector('b');
let W=bat.offsetWidth,h=bat.offsetHeight,x=0,y=0,vx=0,vy=0,tilt=0,t=0,last=performance.now();
let state='sit',perch=null,fx=.5,scrolled=0,offSince=0,idle=last,under=null,down=null,ptr=null,timer,talk;
const say=s=>{bubble.textContent=s;bubble.classList.add('say');clearTimeout(talk);talk=setTimeout(()=>bubble.classList.remove('say'),1400)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* جاهایی که می‌شود رویشان نشست */
const SEL='header h1 span:last-child,.hb a,.tab,.art,section h2,.cut,.map a,.code,details,.flow h3,.wrap tr,footer a';
function choose(cy,cx){let best=null,score=1e9;document.querySelectorAll(SEL).forEach(el=>{const r=el.getBoundingClientRect();
if(!r.width||r.top<h+8||r.top>innerHeight-90||r.right<0||r.left>innerWidth)return;
const s=Math.abs(r.top-cy)+(cx==null?Math.random()*90:Math.abs(r.left+r.width/2-cx)*.6)-(el.matches('a,summary,details')?130:0)+(el===perch?80:0);if(s<score){score=s;best=el}});return best}
function spot(){if(perch&&perch.isConnected){const r=perch.getBoundingClientRect(),text=/^(H\d|SPAN)$/.test(perch.tagName);
return[clamp(r.left+r.width*fx-W/2,4,innerWidth-W-4)+scrollX,r.top+scrollY-h+3+(text?r.height*.2:0)]}
return[scrollX+innerWidth*.08+Math.sin(t*.04)*16,scrollY+innerHeight*.4]}
function go(el){perch=el;fx=.3+Math.random()*.4;state='fly';offSince=0;bat.style.zIndex=14}
function hit(){state='hurt';under=perch;bat.classList.add('ouch');say(['آخ!','اوف!','نزن دیگه!'][Math.random()*3|0]);
timer=setTimeout(()=>{bat.classList.remove('ouch');state='fall';vx=(Math.random()-.5)*5;vy=-7;bat.style.zIndex=-1},500)}
function land(){state='down';bat.style.zIndex=31;bat.classList.add('dizzy');vx=vy=tilt=0;
timer=setTimeout(()=>{bat.classList.remove('dizzy');perch=null;go(choose(innerHeight*.4));vy=-12;say('برگشتم!')},1600)}

bat.onpointerdown=e=>{if(state=='hurt'||state=='fall'||state=='down')return;e.preventDefault();bat.setPointerCapture(e.pointerId);down=ptr={x:e.clientX,y:e.clientY}};
bat.onpointermove=e=>{if(!down)return;ptr={x:e.clientX,y:e.clientY};if(state!='drag'&&Math.hypot(ptr.x-down.x,ptr.y-down.y)>8){state='drag';bat.style.zIndex=60;bat.style.cursor='grabbing';say('وااای!')}};
bat.onpointerup=e=>{if(!down)return;down=null;bat.style.cursor='';if(state=='drag'){perch=null;go(choose(e.clientY,e.clientX))}else hit()};
bat.onpointercancel=()=>{down=null;if(state=='drag')go(choose(innerHeight*.45))};
addEventListener('scroll',()=>scrolled=performance.now(),{passive:true});
addEventListener('resize',()=>{W=bat.offsetWidth;h=bat.offsetHeight});

function tick(now){
const dt=Math.min(2.5,(now-last)/16.7)||1;last=now;t+=dt;let f='sit',lean=0;
if(state=='sit'||state=='fly'){
/* واکنش با تأخیر: اول کاربر اسکرول می‌کند، بعد خفاش می‌فهمد */
const r=perch&&perch.getBoundingClientRect(),off=!r||r.top<30||r.top>innerHeight-50;
if(off){offSince=offSince||now;if((now-scrolled>420&&now-offSince>300)||now-offSince>1500){const n=choose(innerHeight*.45);if(n)go(n);else{perch=null;state='fly';offSince=now}}}
else{offSince=0;if(state=='sit'&&now-idle>11000&&!calm){idle=now;const n=choose(innerHeight*(.2+Math.random()*.6));if(n)go(n)}}}
const[tx,ty]=spot();
if(state=='sit'){x=tx;y=ty;bat.classList.toggle('blink',t%190<8)}
else if(state=='fly'){f=['up','mid','down','mid'][(t/4|0)%4];
if(calm){x=tx;y=ty;state='sit'}else{
if(y<scrollY-innerHeight*.5)y=scrollY-h*2;else if(y>scrollY+innerHeight*1.5)y=scrollY+innerHeight;
const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy)||1,max=Math.min(12,2.5+d/22),k=Math.min(1,(d<90?.22:.07)*dt);
vx+=(dx/d*max-vx)*k;vy+=(dy/d*max-vy)*k;x+=vx*dt;y+=vy*dt+(d>60?Math.sin(t*.4)*1.8:0);lean=clamp(vx*2,-22,22);
if(d<12&&perch){state='sit';vx=vy=0;idle=now}}}
else if(state=='drag'){f=['up','mid','down','mid'][(t/2.5|0)%4];const nx=ptr.x+scrollX-W/2,ny=ptr.y+scrollY-h/2;lean=clamp((nx-x)*.8,-35,35);x+=(nx-x)*.35;y+=(ny-y)*.35}
else if(state=='hurt')f='hurt';
else if(state=='fall'){f='hurt';vy+=.6*dt;x=clamp(x+vx*dt,4,innerWidth-W-4);y+=vy*dt;tilt+=11*dt;
if(under&&y>under.getBoundingClientRect().bottom+scrollY)bat.style.zIndex=31;
const floor=Math.min(scrollY+innerHeight-h-6,H.scrollHeight-h-4);if(vy>0&&y>=floor){y=floor;land()}}
else if(state=='down'){f='hurt';y=Math.min(scrollY+innerHeight-h-6,H.scrollHeight-h-4)}
if(state!='fall')tilt+=(lean-tilt)*.2;
bat.dataset.f=f;bat.style.transform=`translate3d(${x}px,${Math.min(y,H.scrollHeight-h)}px,0)`;
svg.style.rotate=tilt+'deg';svg.style.scale=state=='down'?'1.15 .78':'1';
requestAnimationFrame(tick)}
perch=document.querySelector('header h1 span:last-child')||document.querySelector('section h2');
[x,y]=spot();requestAnimationFrame(tick);setTimeout(()=>say('سلام! من رو بگیر'),1500);
})();
