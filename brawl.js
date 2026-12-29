// The big reveal. Everybody tumbles about in a cloud of smoke that fills the whole screen, then the smoke clears and the new idea is there.
// The page calls window.brawlShow(kit). It resolves with 'see' or 'close'.
{
const css=document.createElement('style');css.textContent=`
#boom{position:fixed;inset:0;z-index:4;overflow:hidden;color:#10223a;color-scheme:light;cursor:pointer;-webkit-user-select:none;user-select:none}
#boom.lit{background:repeating-conic-gradient(from 0deg at 50% 45%,#ffe7a0 0 12deg,#fff6dc 12deg 24deg)}#boom.done{cursor:default}
#boom .bs{position:absolute;inset:0;width:100%;height:100%;display:block}
#boom .pow{font:600 var(--f) Outfit,system-ui,sans-serif;text-anchor:middle;fill:#ff7a1a;stroke:#10223a;stroke-width:9;paint-order:stroke;stroke-linejoin:round}
#boom .tag{font-family:Outfit,system-ui,sans-serif;font-weight:600;text-anchor:middle;fill:#10223a;stroke:#fff;stroke-width:5;paint-order:stroke;stroke-linejoin:round}
#boom .bt{position:absolute;left:50%;top:max(16px,env(safe-area-inset-top,0px));transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);margin:0;background:#ffd84d;border:3px solid #10223a;border-radius:16px;padding:10px 18px;font-weight:600;font-size:18px;line-height:1.3;text-align:center}
#boom .bk{position:absolute;left:max(14px,env(safe-area-inset-left,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));background:#fff;color:#10223a;border:3px solid #10223a}
#boom .bw{position:absolute;inset:max(12px,env(safe-area-inset-top,0px)) 14px var(--foot);display:grid;place-items:center;pointer-events:none}
#boom .bc{pointer-events:auto;width:min(100%,540px);max-height:100%;overflow:auto;background:#fff;border:4px solid #10223a;border-radius:24px;padding:18px 20px;text-align:center;animation:bcin .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes bcin{from{transform:scale(.2) rotate(-9deg);opacity:0}}
#boom .bc p{margin:6px auto;max-width:none}#boom .kick{font-weight:600;font-size:17px}#boom h2{font-size:clamp(28px,8vw,42px);text-wrap:balance;outline:0}
#boom .bf{display:block;width:min(100%,33vh);margin:10px auto;border-radius:12px;background:linear-gradient(#bfe1f4,#e2f3fc)}#boom .bf text{font:600 14px Inter,system-ui,sans-serif}
#boom .say{font-size:18px;line-height:1.4}#boom .cutt{font-weight:600;font-size:20px}#boom .cutt s{opacity:.7}
#boom .row{justify-content:center;margin-top:12px}#boom .bc button{color:#10223a;border-color:#10223a}#boom .bc .go{background:#ff7a1a}`;
document.head.append(css);
const INK='#10223a',ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},mix=(a,b,k)=>a+(b-a)*k,WORDS=['POOF!','BOING!','WHOOSH!','HEE HEE!','ZOOM!','TICKLE!'];
window.brawlShow=kit=>new Promise(done=>{
 const W=innerWidth,H=innerHeight,cx=W/2,cy=H/2,n=kit.heads.length,big=Math.min(W*.46,H*.32,280),wide=kit.heads.map(h=>h.star?1.6:1),sum=wide.reduce((a,b)=>a+b),small=Math.min(105,W/(sum+.3)),slot=Math.min(W,small*sum*1.5)/sum,rowX=wide.map((w,i)=>W/2+slot*(wide.slice(0,i).reduce((a,b)=>a+b,0)+w/2-sum/2)),A=900,B=4500,C=5400,TAU=Math.PI*2;
 const cols=W>H?9:5,cell=W/cols,rows=Math.ceil(H/cell)+1,FILL=['#eef4f8','#dbe7ef','#cbdbe6'];
 // The smoke behind everybody covers every corner of the screen.
 const back=[];for(let r=0;r<rows;r++)for(let c=0;c<=cols;c++)back.push({x:c*cell+(r%2?cell/2:0),y:r*cell*.96,r:cell*(.78+((r*7+c*5)%4)*.07),f:FILL[(r*2+c)%3]});
 back.sort((a,b)=>FILL.indexOf(b.f)-FILL.indexOf(a.f));
 // The smoke in front comes in small clouds, each with somebody's arm sticking out.
 const R=Math.min(W,H)*.105,bits=[[0,0,1.15],[-1.1,.25,.85],[1.1,.3,.9],[.35,-.75,.85],[-.55,-.6,.75]],arm=kit.heads.map(h=>h.arm);
 const cloud=i=>`<g class="cl"><g class="limb"><path d="M0 0Q${R*.5} ${-R*1.2} 0 ${-R*2.1}" fill="none" stroke="${INK}" stroke-width="${R*.62}" stroke-linecap="round"/><path d="M0 0Q${R*.5} ${-R*1.2} 0 ${-R*2.1}" fill="none" stroke="${arm[i%n]}" stroke-width="${R*.44}" stroke-linecap="round"/><g transform="translate(0 ${-R*2.35})" stroke="${INK}" stroke-width="${R*.09}" fill="#fff">${[-.34,0,.34].map(x=>`<circle cx="${x*R}" cy="${-R*.32}" r="${R*.24}"/>`).join('')}<circle r="${R*.42}"/><circle cx="${R*.42}" cy="${R*.02}" r="${R*.2}"/></g></g>${bits.map(b=>`<circle cx="${b[0]*R}" cy="${b[1]*R}" r="${b[2]*R+R*.09}" fill="${INK}"/>`).join('')}${bits.map(b=>`<circle cx="${b[0]*R}" cy="${b[1]*R}" r="${b[2]*R}" fill="#fff"/>`).join('')}<path d="M${-R*.5} ${R*.25}A${R*.5} ${R*.5} 0 1 1 ${R*.35} ${R*.3}M${R*.75} ${R*.55}A${R*.4} ${R*.4} 0 0 0 ${R*1.45} ${R*.2}" fill="none" stroke="#b9cbd8" stroke-width="${R*.1}" stroke-linecap="round"/></g>`;
 // Spark and Plug are the stars: they are bigger, they stay in front of the smoke, and they wear their names the whole time.
 const head=(h,i)=>`<g data-n="${i}"><g class="side on" style="--b:${h.c}"><svg x="${-big/2}" y="${-big/2}" width="${big}" height="${big}" viewBox="${h.v}" overflow="visible">${h.h}</svg></g></g>`;
 const host=document.createElement('div');host.id='boom';host.setAttribute('role','dialog');host.setAttribute('aria-modal','true');host.setAttribute('aria-label','A new idea: '+kit.name);host.style.setProperty('--foot',Math.round(small*1.6*1.12+44)+'px');host.style.setProperty('--f',Math.min(W*.13,84)+'px');
 host.innerHTML=`<svg class="bs" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="all"><g class="bk0">${back.map(b=>`<g><circle r="${b.r}" fill="${b.f}"/><path d="M${-b.r*.45} ${b.r*.1}A${b.r*.45} ${b.r*.45} 0 1 1 ${b.r*.3} ${b.r*.25}" fill="none" stroke="#a9bfce" stroke-width="${b.r*.05}" stroke-linecap="round" opacity=".7"/></g>`).join('')}</g><g class="conf"></g><g class="who">${kit.heads.map((h,i)=>h.star?'':head(h,i)).join('')}</g><g class="fr">${[0,1,2,3,4,5,6].map(cloud).join('')}</g><g class="who">${kit.heads.map((h,i)=>h.star?head(h,i):'').join('')}</g><g class="tags">${kit.heads.map(h=>`<text class="tag" style="font-size:${h.star?20:Math.max(11,Math.min(15,small*.27))}px" opacity="0">${kit.esc(h.name)}</text>`).join('')}</g>${WORDS.map(w=>`<g class="w" opacity="0"><text class="pow" y="20">${w}</text></g>`).join('')}</g></svg><p class="bt">Spark, Plug and the helpers all have an idea at once!</p><button class="bk" data-b="skip">Skip</button>`;
 document.body.append(host);
 const q=s=>[...host.querySelectorAll(s)],G=q('.bk0>g'),P=q('.who>g').sort((a,b)=>a.dataset.n-b.dataset.n),Tg=q('.tag'),F=q('.cl'),L=q('.limb'),Wd=q('.w'),stage=host.querySelector('.all'),was=document.activeElement,shut=[...document.body.children].filter(e=>e!==host&&!e.matches('script,style,#spk,#big,#tip')&&!e.inert);
 shut.forEach(e=>e.inert=true);document.documentElement.style.overflow='hidden';
 const end=how=>{if(!host.isConnected)return;host.remove();shut.forEach(e=>e.inert=false);document.documentElement.style.overflow='';removeEventListener('keydown',keys,true);try{was?.focus?.({preventScroll:true})}catch{}done(how)};
 const keys=e=>{if(e.key!=='Escape')return;e.preventDefault();e.stopPropagation();shown?end('close'):T=B};addEventListener('keydown',keys,true);
 let T=0,last=0,beat=-1,shown=false,film=null,ft=0,fn=0;
 const scene=()=>{const f=kit.frames[fn%kit.frames.length],g=host.querySelector('.bf');if(!f||!g)return;g.innerHTML=f.map(x=>`<g>${x.h}</g>`).join('');film={gs:[...g.children],ms:f.map(x=>x.m)};ft=kit.still?1e6:0};
 const show=()=>{shown=true;host.classList.add('lit','done');host.querySelector('.bk').remove();host.querySelector('.bt').remove();const e=kit.esc,s=kit.steps,t=v=>`${v} ${v===1?'step':'steps'}`;
  host.insertAdjacentHTML('beforeend',`<div class="bw"><div class="bc"><p class="kick">Ta-da! ${kit.up?'A new upgrade':'A new invention'}</p><h2 tabindex="-1">${e(kit.name)}</h2>${kit.frames.length?'<svg class="bf" viewBox="0 0 240 160" aria-hidden="true"></svg>':''}<p class="say">${e(kit.words)}</p>${s&&s[0]>s[1]?`<p class="cutt"><s>${t(s[0])}</s> → ${s[1]?t(s[1]):'nothing to do!'}</p>`:''}<div class="row">${kit.up?'<button class="go" data-b="close">Got it!</button>':'<button class="go" data-b="see">See how it works</button><button data-b="why">Why this one?</button><button data-b="close">Close</button>'}</div></div></div>`);
  if(!kit.still)host.querySelector('.conf').innerHTML=`<g class="confetti">${Array.from({length:44},(_,i)=>`<rect x="${(i*83)%Math.round(W)}" y="${H*.12+(i*37)%(H*.35)}" width="9" height="14" rx="2" fill="${arm[i%n]}" style="animation-delay:${(i%9)*.08}s;transform-box:fill-box;transform-origin:center"/>`).join('')}</g>`;
  scene();host.querySelector('h2').focus({preventScroll:true});window.progress?.('done');kit.say(`Ta-da! Here is ${kit.up?'a new upgrade':'Plug’s new invention'}: ${kit.name}. ${kit.words}${kit.up?'':' Plug could not have done it without Spark!'}`)};
 host.addEventListener('click',e=>{const b=e.target.closest('[data-b]')?.dataset.b;if(!shown){T=Math.max(T,B);return}if(b)end(b)});
 const put=(g,x,y,r,s,o)=>{g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${Math.max(.001,s).toFixed(3)})`);if(o!==undefined)g.setAttribute('opacity',Math.max(0,o).toFixed(2))};
 const draw=now=>{if(!host.isConnected)return;requestAnimationFrame(draw);const dt=last?Math.min(60,now-last)*kit.speed():0;last=now;T+=dt;
  const inn=ease(T/A),out=ease((T-B)/(C-B)),fight=T>A*.6&&T<B;if(T>A)host.classList.add('lit');
  put(stage,fight?Math.sin(T/47)*4:0,fight?Math.cos(T/39)*4:0,0,1);
  if(out<1||!shown)G.forEach((g,i)=>{const b=back[i],dx=b.x-cx,dy=b.y-cy,far=Math.hypot(dx,dy)/Math.hypot(cx,cy),k=ease((T-far*380)/(A*.62));put(g,cx+dx*(1+out*1.3)+Math.sin(T/300+i*2)*cell*.1,cy+dy*(1+out*1.3)+Math.cos(T/340+i)*cell*.1,Math.sin(T/500+i)*20,k*(1-out*.75),1-out)});
  P.forEach((g,i)=>{const star=kit.heads[i].star,a0=star?(star===1?Math.PI:0):i/n*TAU,a=a0+T/(star?900:620),w=star?1:.62+.38*Math.sin(T/330+i*2.1),x1=cx+Math.cos(a)*W*(star?.21:.36)*w,y1=cy+Math.sin(a)*H*(star?.17:.33)*w,r1=Math.sin(T/190+i*1.7)*38,s1=(star?1.12:.9)+.12*Math.sin(T/210+i),mine=small*wide[i]*.96;
   const x0=cx+Math.cos(a0)*(W*.5+big),y0=cy+Math.sin(a0)*(H*.5+big),hop=kit.still?0:Math.abs(Math.sin(T/270+i*.8))*small*.13,x2=rowX[i],y2=H-mine*.56-26-hop,r2=kit.still?0:Math.sin(T/300+i)*6;
   put(g,mix(mix(x0,x1,inn),x2,out),mix(mix(y0,y1,inn),y2,out)-Math.sin(out*Math.PI)*H*.12,mix(r1,r2,out)+(1-Math.abs(out*2-1))*180*(i%2?1:-1)*(out>0&&out<1?1:0),mix(s1,mine/big,out));
   const size=mix(s1*big,mine,out);Tg[i].setAttribute('x',mix(mix(x0,x1,inn),x2,out).toFixed(1));Tg[i].setAttribute('y',mix(mix(mix(y0,y1,inn),y1,out)+size*.66,H-10,out).toFixed(1));Tg[i].setAttribute('opacity',(star?inn:W<640?0:out).toFixed(2))});
  F.forEach((g,i)=>{const b=i/F.length*TAU-T/700,k=1+out*2.2;put(g,cx+Math.cos(b)*W*.36*k,cy+Math.sin(b)*H*.35*k,Math.sin(T/260+i)*14,ease((T-300)/600)*(1+.14*Math.sin(T/170+i*2)),1-out);L[i].setAttribute('transform',`rotate(${(b*180/Math.PI+90+Math.sin(T/110+i)*26).toFixed(1)})`)});
  const m=fight?Math.floor((T-A*.6)/620):-1;if(m!==beat){beat=m;if(m>=0)window.sfx?.(['land','pop','slide'][m%3],m)}
  Wd.forEach((g,j)=>{if(m<0||m%WORDS.length!==j)return g.setAttribute('opacity',0);const u=((T-A*.6)%620)/620;put(g,W*[.36,.63,.5,.4,.62,.5][j],H*[.27,.7,.45,.76,.22,.55][j],[-10,8,-5,9,-8,6][j],u<.25?mix(.3,1.15,u/.25):1.15-.15*u,1)});
  if(!shown&&out>=.55)show();
  if(film){ft+=dt;const u=Math.min(10,ft/4600*11.5);film.ms.forEach((ms,i)=>{const[x,y,o]=kit.pose(ms,u);film.gs[i].setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);film.gs[i].setAttribute('opacity',o.toFixed(2))});if(!kit.still&&ft>5200){fn++;scene()}}};
 // With motion switched off there is no tumble, only the new idea.
 if(kit.still)T=C+1;else kit.say(kit.up?'Uh oh! Spark, Plug and the six helpers all have an idea at the same time! Look at all that smoke.':'Plug came up with something! Everybody wants to see it at the same time! Look at all that smoke.');
 requestAnimationFrame(draw)});
}
