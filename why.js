// "But why?" Every press goes one level deeper into the reasoning behind an invention, from what you notice first down to the biggest reason of all.
// Everything here was saved while Spark and Plug worked. A level with nothing saved is left out.
// The page calls makeWhy(kit) once. layers(p) gives the levels, html(p, n) draws the first n of them.
{
const css=document.createElement('style');css.textContent=`
.dig{list-style:none;margin:0;padding:0;max-width:640px}
.dig li{position:relative;background:var(--b);color:var(--t);border:3px solid #10223a;border-radius:18px;padding:14px 16px;margin:0 0 20px;scroll-margin:24px 0 90px;transition:box-shadow .2s}
.dig li:not(:last-child)::after{content:"";position:absolute;left:50%;bottom:-21px;margin-left:-11px;border:11px solid transparent;border-top:15px solid #ff7a1a;border-bottom:0}
.dig li.new{animation:digin .6s cubic-bezier(.3,1.5,.5,1)}@keyframes digin{from{transform:translateY(-70px) scale(.8);opacity:0}}
.dig li.now{box-shadow:0 0 0 5px #ffb800,0 0 22px #ffb800}
.dig .lv{display:inline-block;background:#ffd84d;color:#10223a;border:2px solid #10223a;border-radius:20px;padding:2px 12px;font-size:14px;font-weight:600}
.dig b{display:block;font:600 22px/1.2 Outfit,system-ui,sans-serif;margin:8px 0 0}.dig p{margin:8px 0 0;font-size:17px;line-height:1.45;max-width:none}
.dig svg{display:block;width:100%;height:auto;margin:10px 0 0;border-radius:12px;background:linear-gradient(#cfe9f8,#eef8fe);overflow:hidden}
.dig svg text{font:600 22px Outfit,system-ui,sans-serif;fill:#10223a;text-anchor:middle}.dig .m{transform-box:fill-box;transform-origin:center}
.dig .off{animation:digoff 2.6s ease-in infinite;transform-box:fill-box}@keyframes digoff{0%,35%{transform:none;opacity:1}65%,92%{transform:translateY(60px) rotate(40deg);opacity:0}100%{transform:none;opacity:1}}
.dig .halo2{animation:apop 1.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
.difr{animation:difr .7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes difr{from{transform:scale(.94)}to{transform:scale(1.1)}}
.gauge{display:flex;gap:6px;max-width:640px;margin:0 0 14px}.gauge i{flex:1;height:12px;border-radius:6px;border:2px solid var(--ink);background:transparent}.gauge i.on{background:#ff7a1a}
.digrow{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.digrow .go{font-size:20px;min-height:58px;padding:8px 26px;border-radius:16px}.dug{font-weight:600;font-size:18px;margin:0 0 12px}`;
document.head.append(css);
// It gets darker on the way down, like diving.
const SEA=['#fff6dc','#ffe9b0','#e3f3fc','#c4e5f7','#96cdec','#66afd8','#2b6a99','#1b4569','#10223a'];
const ASK=['But why?','But WHY?','Why, though?','Go deeper!','And why is that?','Keep digging!','Really? Why?','One more why!'];
window.makeWhy=k=>{const{K,nm,esc,rename,lab,nsteps,spotOf,chibi,bat,lamp,gear,box,mood,SIDES}=k;
 const dot=t=>String(t??'').trim().replace(/([^.!?”])$/,'$1.'),q=t=>`“${t}”`,feel=(x,f,s=1.35)=>`<g transform="translate(${x} 58) scale(${s})">${mood(f)}</g>`,at=(x,y,s,g)=>`<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`,who=n=>Math.max(0,SIDES.findIndex(d=>d.name===n));
 const layers=p0=>{const S=k.S(),p=K(S[p0.id]||p0),m=S[p.method],up=m&&K(m),c=m?.council,sd=(c?.sides||[]).map(x=>({...x,by:rename(x.by),pick:rename(x.pick)})),won=rename(c?.won),b=p.before.length,a=p.after.length,cut=b-a,d=spotOf(S[p.id]),L=[];
  const add=(h,t,art)=>L.push({h:rename(h),t:rename(t).trim(),art});
  const w=Math.min(26,200/Math.max(b,1)),x0=120-b*w/2;
  add(cut>0?`It takes away ${nsteps(cut)}`:'It makes a job easier',`${p.name} is here to save you work. Today, this takes ${nsteps(b)}. With it, you do ${a?nsteps(a):'nothing at all'}.`,p.before.map((_,i)=>`<g class="${i<a?'':'off'}" ${i<a?'':`style="animation-delay:${(i-a)*.12}s"`}><rect x="${x0+i*w+1}" y="36" width="${w-3}" height="34" rx="5" fill="${i<a?'#ff7a1a':'#fff'}" stroke="#10223a" stroke-width="3"/></g>`).join('')+(x0>48?chibi(3,24,58,38):''));
  add(p.gripe?'You asked for help':'There was a problem to fix',p.gripe?`You told Plug: ${q(dot(p.gripe))} That is why it came to you.`:`It is about ${lab(p.area).toLowerCase()}. Today, the work starts like this: ${dot(p.before[0])}`,chibi(4,62,56,50)+feel(158,p.gripe?'sad':'tired'));
  if(d)add('It does something different',`${dot(d.words)}${p.rival?.found?` The closest thing you can already get is ${dot(p.rival.name)}`:p.rival?' Plug looked and found nothing else that does the same job.':''}`,at(120,42,.62,box(0,0))+'<rect class="halo2" x="76" y="6" width="88" height="70" rx="14" fill="none" stroke="#ffb800" stroke-width="6"/>'+chibi(4,30,34,40)+chibi(0,210,34,40)+'<g class="difr"><rect x="34" y="60" width="172" height="35" rx="17" fill="#fff" stroke="#d3111f" stroke-width="4"/><text x="120" y="86" textLength="148" lengthAdjust="spacingAndGlyphs" style="font-size:24px;font-weight:900;fill:#d3111f">DIFFERENT!</text></g>');
  if(p.tech)add('New technology makes it work',dot(p.tech),at(100,48,.9,gear(0,0,20,'#8fa3b5'))+at(142,62,.8,gear(0,0,18,'#4fb3e8','b'))+chibi(1,34,58,48)+feel(200,'wow',1));
  if(up)add('A clever way of thinking found it',`Plug followed one of Spark’s upgrades, called ${q(nm(m))}. It says: ${dot(up.idea)}`,at(98,56,.85,bat(0,0,1,'#ffd84d'))+at(146,52,.9,lamp(0,0))+chibi(0,34,58,48)+chibi(1,206,58,44));
  if(sd.length){const best=sd.find(x=>x.by===won)?.why,sw=sd.find(x=>x.by!==won&&x.pick===won),n=sd.filter(x=>x.pick===won).length;
   add(c.you?`You picked ${won}’s idea`:`${won} won the vote`,`Spark’s little helpers talked it over before making that upgrade.${best?` ${won} said: ${q(dot(best))}`:''} ${c.you?'You had the last word.':sw?`Then ${sw.by} switched sides and said: ${q(dot(sw.say))}`:`It got ${n} of ${sd.length} votes.`}`,sd.map((x,i)=>{const px=120+(i-(sd.length-1)/2)*46,top=x.by===won;return chibi(who(x.by),px,top?58:66,top?50:34)+(top?`<path d="M${px+12} 34L${px+10} 18L${px+18} 25L${px+24} 14L${px+30} 25L${px+38} 18L${px+36} 34Z" fill="#ffd84d" stroke="#10223a" stroke-width="2.5" stroke-linejoin="round"/>`:'')}).join(''))}
  const par=(m?.parents||[]).map(i=>S[i]).filter(Boolean);
  if(par.length>1)add('Two older ideas were mixed',`Spark mixed ${q(nm(par[0]))} with ${q(nm(par[1]))}. The first one says: ${dot(K(par[0]).idea)} The second one says: ${dot(K(par[1]).idea)}`,at(62,54,.85,bat(0,0,.7))+'<text x="92" y="64">+</text>'+at(122,54,.85,bat(0,0,.8))+'<path class="a-loop" d="M150 56H172" stroke="#ff7a1a" stroke-width="6" fill="none"/>'+at(204,54,.95,bat(0,0,1,'#ffd84d')));
  if(p.catch)add('It is not perfect yet',`Every idea has a weak spot. Here is this one: ${dot(p.catch)}${p.fix?` What would help most: ${dot(p.fix)}`:''}`,chibi(2,66,56,52)+feel(160,'worried'));
  const les=m&&(up.lesson||m.lesson);
  add('The biggest reason of all',les?`Making that upgrade taught Spark something: ${dot(les)} Then Plug came up with ${p.name}, and could not have done it without Spark.`:`Plug came up with ${p.name} to save you work, and could not have done it without Spark.`,'<circle class="halo2" cx="120" cy="50" r="42" fill="#ffd84d" opacity=".55"/>'+at(120,46,1.15,lamp(0,0))+chibi(0,26,62,36)+chibi(1,64,62,36)+chibi(3,176,62,36)+chibi(4,214,62,36));
  return L.map((x,i)=>({...x,say:`${x.h}. ${x.t}`}))};
 const html=(p,n,fresh)=>{const L=layers(p),end=n>=L.length,id=esc(p.id);
  return `<div class="gauge" role="img" aria-label="Level ${n} of ${L.length}">${L.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div><ol class="dig" aria-label="Why ${esc(p.name)} reached you">${L.slice(0,n).map((x,i)=>{const c=Math.round(i*(SEA.length-1)/Math.max(1,L.length-1));return `<li class="${fresh&&i===n-1?'new':''}" style="--b:${SEA[c]};--t:${c>5?'#fff':'#10223a'}"><span class="lv">Level ${i+1}</span><b>${esc(x.h)}</b><svg viewBox="0 0 240 100" aria-hidden="true">${x.art}</svg><p>${esc(x.t)}</p></li>`}).join('')}</ol>${end?'<p class="dug">You reached the bottom! That is the whole story.</p>':''}<div class="digrow">${end?'':`<button class="go" data-why="${id}" data-deep="1">${ASK[(n-1)%ASK.length]}</button>`}<button data-undig="${id}">Back to the top</button></div>`};
 return{layers,html}};
}
