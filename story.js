// "A story to remember", acted out. Plug plays the lead, and every sentence is one small scene: where it happens, the things it is about, and how it feels.
// The words are tucked away behind a button. Nothing here asks Claude, so it works at once for every saved story.
// The page calls makeStory(kit) once. html(id, text, place) draws a stage, and a slow clock moves the scenes along while somebody is looking.
{
const css=document.createElement('style');css.textContent=`
.tale{max-width:560px;margin:10px 0 18px;text-align:left}
.tale .st{display:block;width:100%;height:auto;margin:0;border:3px solid #10223a;border-radius:16px;overflow:hidden;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.tale .st text{font:600 20px Outfit,system-ui,sans-serif;fill:#10223a;text-anchor:middle}
.tale .bars{display:flex;gap:5px;margin:8px 0 10px}.tale .bars i{flex:1;height:7px;border-radius:4px;background:#9fb3c4}.tale .bars i.on{background:#ff7a1a}
.tale .btns{display:flex;flex-wrap:wrap;gap:8px}.tale .btns button{color:#10223a;background:#fff;border-color:#10223a}
.tale .txt{margin:12px 0 0;font-size:17px;line-height:1.6}.tale .txt mark{padding:1px 3px}
.tl{transform-box:fill-box;transform-origin:50% 90%}.t-in{animation:tin .6s cubic-bezier(.3,1.5,.5,1) both}.t-drop{animation:tdrop .8s cubic-bezier(.5,0,.8,.5) both}.t-out{animation:tout 2s ease-in 1s both}
@keyframes tin{from{transform:translate(-60px,-34px) scale(.2);opacity:0}}@keyframes tdrop{0%{transform:translateY(-110px) rotate(-30deg)}60%{transform:none}75%{transform:translateY(-12px) rotate(6deg)}100%{transform:none}}@keyframes tout{0%{transform:none;opacity:1}100%{transform:translate(90px,-20px) rotate(40deg) scale(.4);opacity:0}}
.t-bob{animation:tbob .8s ease-in-out infinite alternate}.t-hop{animation:thop .45s ease-out infinite alternate}.t-run{animation:trun .28s ease-in-out infinite alternate}.t-think{animation:tthink 1.3s ease-in-out infinite alternate}.t-shake{animation:tshake .2s linear infinite alternate}.t-look{animation:tlook 1.4s ease-in-out infinite alternate}
@keyframes tbob{to{transform:translateY(-4px)}}@keyframes thop{to{transform:translateY(-16px) scale(.96,1.05)}}@keyframes trun{from{transform:translateX(-7px) rotate(-7deg)}to{transform:translate(9px,-5px) rotate(5deg)}}@keyframes tthink{from{transform:rotate(-7deg)}to{transform:rotate(6deg)}}@keyframes tshake{from{transform:translateX(-2px) rotate(-5deg)}to{transform:translateX(2px) rotate(5deg)}}@keyframes tlook{from{transform:translateX(-3px)}to{transform:translateX(12px) rotate(5deg)}}
.t-rain{animation:train .7s linear infinite}@keyframes train{from{transform:translateY(-30px)}to{transform:translateY(30px)}}.t-glow{animation:tglow .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes tglow{from{transform:scale(.85)}to{transform:scale(1.15)}}`;
document.head.append(css);
const K='stroke="#10223a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',f=(d,c)=>`<path d="${d}" fill="${c}" ${K}/>`,l=d=>f(d,'none'),dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${K}/>`;
// Every thing the stories talk about, about 40 wide, standing on y 20. The words that call for it come first.
const PROPS=[
[/\bsocks?\b/,f('M-8 -18H6V2L16 12Q18 20 8 20H-2Q-8 18 -8 10Z','#ff8fa3')+l('M-8 -9H6')],
[/\bshoes?|boots?|sneakers?\b/,f('M-18 -4H-6L4 6Q18 8 19 20H-18Z','#e8433f')+l('M-18 14H19M-2 2L-7 6M4 6L-1 10')],
[/\b(back)?packs?\b(?! (the|a|in|for))|\bbags?\b/,l('M-7 -14Q0 -24 7 -14')+f('M-15 -8Q-14 -15 0 -15Q14 -15 15 -8V20H-15Z','#ff9a4d')+f('M-9 4H9V14H-9Z','#ffd84d')],
[/\bcoats?|jackets?\b/,f('M-6 -18H6L18 -8L13 4L9 0V20H-9V0L-13 4L-18 -8Z','#3566d6')+l('M0 -18V20M4 -4h.1M4 6h.1')],
[/\bhooks?|pegs?|hangs?\b/,f('M-18 -18H18V-6H-18Z','#c98f58')+l('M-9 -6V6Q-9 14 -2 12M9 -6V6Q9 14 16 12')],
[/\btowels?|blankets?\b/,f('M-14 -16H14V16Q7 21 0 16Q-7 21 -14 16Z','#8fd3f5')+l('M-14 6H14M-14 0H14')],
[/\bmilk|spill\w*\b/,f('M-20 18Q-14 10 0 13Q14 8 20 18Q8 24 -6 21Q-16 23 -20 18Z','#fff')+f('M-6 -14L10 -8L4 8L-10 2Z','#8fd3f5')],
[/\bcups?|mugs?|glass(es)?\b/,l('M10 -6Q21 -6 18 5Q16 11 9 10')+f('M-13 -12H11L8 20H-10Z','#ffd84d')],
[/\bsnacks?|cookies?|crumbs?\b/,dot(0,4,15,'#e0bd86')+'<g fill="#7a4a22"><circle cx="-5" cy="-1" r="2.6"/><circle cx="6" cy="2" r="2.6"/><circle cx="-1" cy="10" r="2.6"/></g>'],
[/\blunch\w*|food|sandwich\w*|dinner|breakfast\b/,f('M-18 -4H18V20H-18Z','#5fd588')+f('M-18 -4Q0 -18 18 -4Z','#8be8a8')+l('M-5 -11Q0 -18 5 -11M-4 4H4')],
[/\bcards?\b/,f('M-16 -10L4 -15L11 13L-9 18Z','#fff')+f('M-4 -12H16V18H-4Z','#ffd84d')+l('M2 -3H10M2 4H10')],
[/\bnotes?|sticky\b/,f('M-15 -14H15V10L6 20H-15Z','#ffe27a')+l('M-8 -5H8M-8 3H5M15 10H6V20')],
[/\bpapers?|lists?|pages?|homework|wrote|writes?|written|sentence\b/,f('M-14 -18H6L14 -10V20H-14Z','#fff')+l('M-7 -6H5M-7 2H7M-7 10H3')],
[/\bbooks?\b/,f('M0 -10Q-9 -16 -19 -11V16Q-9 11 0 17Q9 11 19 16V-11Q9 -16 0 -10Z','#fff')+l('M0 -10V17M-13 -4L-5 -3M13 -4L5 -3')],
[/\btapes?\b/,dot(0,4,16,'#5fd588')+dot(0,4,7,'#fff')],
[/\bbaskets?|bins?\b/,f('M-18 -6H18L13 20H-13Z','#c98f58')+l('M-15 4H15M-14 12H14M-6 -6L-4 20M6 -6L4 20')],
[/\bbox(es)?\b/,f('M-17 -4H17V20H-17Z','#ff7a1a')+f('M-21 -12H21V-3H-21Z','#ffa15c')],
[/\btrays?|tables?|desks?\b/,f('M-20 -6H20V1H-20Z','#c98f58')+l('M-15 1V20M15 1V20')],
[/\bchairs?|seats?|sofa|couch\b/,f('M-12 -18H-5V4H13V11H-12Z','#c98f58')+l('M-9 11V20M10 11V20')],
[/\bshel(f|ves)|cupboards?|closets?\b/,f('M-18 -18H18V20H-18Z','#e0bd86')+l('M-18 -5H18M-18 8H18')+f('M-12 -14H-5V-5H-12Z','#e8433f')+f('M3 -2H12V8H3Z','#3566d6')],
[/\bstairs?|steps? up\b/,f('M-20 20V10H-8V0H4V-10H18V20Z','#c3cfda')],
[/\bdoors?|hallway|front door\b/,f('M-13 -20H13V20H-13Z','#a8713f')+dot(7,2,2.2,'#ffd84d')+l('M-7 -13H7V-3H-7Z')],
[/\bkeys?\b/,dot(-8,2,8,'#ffd84d')+l('M0 2H18V9M11 2V8')],
[/\bsoup|cook\w*|pots?|stove\b/,f('M-16 -4H16V12Q16 20 8 20H-8Q-16 20 -16 12Z','#8fa3b5')+l('M-16 2H-21M16 2H21M-19 -5H19M0 -5V-10M-8 -13Q-5 -17 -8 -21M8 -13Q11 -17 8 -21')],
[/\bdogs?|puppy|cats?|pets?\b/,f('M-12 -8Q-20 -14 -18 2L-12 4ZM12 -8Q20 -14 18 2L12 4Z','#7a4a22')+f('M0 -13Q14 -13 14 3Q14 20 0 20Q-14 20 -14 3Q-14 -13 0 -13Z','#e0bd86')+l('M-5 0h.1M5 0h.1M0 8V11M-5 13Q0 17 5 13')+dot(0,7,2.5,'#10223a')],
[/\btoys?|balls?|blocks?|games?|swings?\b/,dot(0,4,16,'#e8433f')+l('M-15 0Q0 8 15 0M0 -12Q-7 4 0 20')],
[/\bphones?|screens?|tablets?|app\b/,f('M-11 -20H11V20H-11Z','#10223a')+f('M-7 -14H7V12H-7Z','#8fd3f5')],
[/\blamps?|lights?\b/,f('M-12 -4L-6 -18H6L12 -4Z','#ffd84d')+l('M0 -4V20M-9 20H9')],
[/\bplants?|trees?|flowers?\b/,f('M-10 6H10L7 20H-7Z','#ff9a4d')+f('M0 6Q-20 2 -14 -14Q-2 -12 0 6Q2 -12 14 -14Q20 2 0 6Z','#5fd588')],
[/\bants?\b/,dot(-10,8,6,'#5c4033')+dot(0,7,5,'#5c4033')+dot(10,6,7,'#5c4033')+l('M-4 12L-8 20M2 12V20M6 12L12 20M13 0L17 -7')],
[/\bshells?|sea|beach|waves?\b/,f('M0 18L-17 2Q-14 -14 0 -14Q14 -14 17 2Z','#ffc6d3')+l('M0 18V-13M0 18L-9 -11M0 18L9 -11')],
[/\bpaths?|trails?|road|walk\w*\b/,f('M-7 -14H7L20 20H-20Z','#e0bd86')+l('M0 -8V-3M0 4V9M0 14V18')],
[/\bsigns?|poster|labels?\b/,l('M0 2V20')+f('M-18 -18H18V3H-18Z','#fff')+l('M-10 -10H10M-10 -4H5')],
[/\bpuddles?|water|wet|bath|sink\b/,f('M-20 14Q-16 6 0 8Q16 5 20 14Q12 21 0 19Q-14 21 -20 14Z','#4fb3e8')+f('M0 -18Q9 -6 5 -1Q0 4 -5 -1Q-9 -6 0 -18Z','#8fd3f5')],
[/\bloud|noise|noisy|quiet|shout\w*|yell\w*|bell|music|song\b/,f('M-16 -4H-8L4 -14V16L-8 6H-16Z','#ff9a4d')+l('M9 -5Q14 1 9 7M14 -10Q22 1 14 12')],
[/\blate|morning|minutes?|seconds?|time|clock|hours?|night\b/,dot(0,2,17,'#fff')+l('M0 -8V2L7 7')],
[/\bdangers?|safe\w*|careful|protect\w*|hurt|locks?\b/,f('M0 -18L16 -12V2Q15 15 0 21Q-15 15 -16 2V-12Z','#5fd588')+l('M-7 1L-2 7L8 -5')],
[/\bblocked|stuck|crowd\w*|in the way|closed?\b/,f('M-20 -10H20V4H-20Z','#ffd84d')+l('M-12 4V20M12 4V20M-12 -10L-18 4M0 -10L-6 4M12 -10L6 4')],
[/\bhomes?|house|kitchen|room\b/,f('M-16 0H16V20H-16Z','#fff6dc')+f('M-21 1L0 -19L21 1Z','#e8433f')+f('M-5 8H5V20H-5Z','#a8713f')],
[/\bschool|class\w*|teacher\b/,f('M-20 -2H20V20H-20Z','#ff9a4d')+f('M-9 -2V-10L0 -18L9 -10V-2Z','#ffd84d')+f('M-5 8H5V20H-5Z','#10223a')],
[/\bplans?|guess\w*|ideas?|thought|figured|rule\b/,dot(0,-2,13,'#ffd84d')+f('M-6 10H6V19H-6Z','#7c8998')+l('M-4 0L-1 -5L2 0L5 -5')]];
const SAD=/\b(late|lost|mess\w*|spill\w*|trip\w*|problem|forg[eo]t\w*|stuck|fell|falls?|wet|loud|cr(y|ied)|blocked|missing|nobody could|pile|again|ran out|broke\w*|sad|mad|annoy\w*|drops?|dropped)\b/i,CARE=/\b(danger\w*|safe\w*|careful|hurt|checks?|checked|tested|tests?)\b/i,SPARKY=/\b(idea|guess\w*|thought|what if|why|how|plan\w*|flipped|noticed|figured|asked|wonder\w*|swap\w*|instead)\b|\?/i,GLAD=/\b(calm|better|works?|worked|easy|gone|stopped|never came back|no extra|without a fuss|stayed dry|loved|happy|smiled|nobody had to|now)\b/i;
const MANY=/\b(friends?|kids|class|group|everybody|everyone|famil\w+|helpers|people|children|team|brothers?|sisters?|they)\b/i,GROWN=/\b(grown-?ups?|dads?|moms?|teachers?|worker|grandm\w+|grandp\w+|adults?|parents?|neighbou?r)\b/i;
const OUT=/\b(park|grass|rain\w*|sea|beach|outside|garden|street|trail|ants?|yard|sidewalk|playground|puddles?|bus|picnic|field)\b/i,IN=/\b(home|door|kitchen|hallway|room|school|class\w*|table|floor|house|desk|stairs|bath\w*|inside|shelf)\b/i;
const cutUp=t=>(String(t).match(/[^.!?]+[.!?]+["”’']*|[^.!?]+$/g)||[]).map(x=>x.trim()).filter(x=>/\w/.test(x)).reduce((a,x)=>{if(a.length&&(x.length<14||a.at(-1).length<14)&&(a.at(-1)+x).length<130)a[a.length-1]+=' '+x;else a.push(x);return a},[]);
window.makeStory=k=>{
 const at={},open=new Set(),plans={};
 const plan=(id,t)=>{if(plans[id]?.t===t)return plans[id].s;let had=[],out=false;const lines=cutUp(t),s=lines.map((x,i)=>{const low=x.toLowerCase();if(OUT.test(x))out=true;else if(IN.test(x))out=false;
   let got=PROPS.map(([r,art])=>[low.search(r),art]).filter(p=>p[0]>=0).sort((a,b)=>a[0]-b[0]);const bye=low.search(/\b(stopped|was gone|were gone|is gone|are gone|never came back|disappeared)\b/),lostOne=bye<0?undefined:got.filter(p=>p[0]<bye).at(-1)?.[1];got=got.map(p=>p[1]);got=[...new Set(got)].slice(0,3);const fresh=got.length;if(!got.length)got=had.slice(0,2);if(got.length)had=got;
   const last=i===lines.length-1,feel=last?'happy':SAD.test(x)&&!/\b(stopped|gone|never|nobody had to)\b/i.test(x)?(i<lines.length/2?'sad':'worried'):SPARKY.test(x)?'excited':CARE.test(x)?'worried':GLAD.test(x)?'happy':'curious';
   return{x,bye:lostOne,props:got,out,rain:/\brain\w*|storm\b/i.test(x),many:MANY.test(x),grown:GROWN.test(x),feel,
    go:lostOne?'in':/\b(took|moved .* away|cleared|threw)\b/i.test(x)?'out':/\b(drop\w*|fell|falls?|spill\w*|land\w*|pile|bump\w*|leaves?|left|trip\w*|kick\w*)\b/i.test(x)?'drop':fresh?'in':'',
    act:last||feel==='happy'?'hop':/\b(late|ran|runs?|rush\w*|hurr\w*|raced|quick\w*)\b/i.test(x)?'run':/\b(trip\w*|bump\w*|fell|spill\w*|loud)\b/i.test(x)?'shake':feel==='excited'?'think':/\b(see|saw|look\w*|watch\w*|found|finds?|notice\w*|check\w*|read)\b/i.test(x)?'look':'bob',ask:/\?/.test(x),bulb:feel==='excited'&&!/\?/.test(x)}});plans[id]={t,s};return s};
 // Plug is drawn facing left, Spark facing right. Each is turned toward the middle of the stage.
 const head=(h,cx,cy,x,y,s,flip,act)=>`<g class="tl t-${act}"><g transform="translate(${x} ${y}) scale(${(flip?-1:1)*s/266} ${s/266}) translate(${-cx} ${-cy})">${h}</g></g>`;
 const scene=(c,i)=>{const crowd=c.many||c.grown,xs=c.props.length===1?[132]:c.props.length===2?[114,160]:[106,146,186],px=crowd?xs.map(x=>x-(c.props.length>1?8:4)):xs,sc=crowd&&c.props.length>2?.8:1.05;
  return `<rect width="240" height="135" fill="${c.out?'#bfe3f7':'#fff0c9'}"/>${c.out?`<circle cx="26" cy="22" r="11" fill="${c.rain?'#c3cfda':'#ffd84d'}" ${K}/><path d="M0 104Q60 92 120 103T240 100V135H0Z" fill="#7fd08d"/>`:`<path d="M14 14H52V46H14Z" fill="#bfe3f7" ${K}/><path d="M33 14V46M14 30H52" ${K}/><path d="M0 104H240V135H0Z" fill="#e0bd86"/><path d="M0 104H240" ${K}/>`}${c.rain?`<g class="t-rain" stroke="#4fb3e8" stroke-width="3" stroke-linecap="round">${Array.from({length:26},(_,j)=>`<path d="M${(j*47)%240} ${(j*31)%130-10}l-3 9"/>`).join('')}</g>`:''}
<g fill="#10223a" opacity=".16"><ellipse cx="50" cy="113" rx="27" ry="5"/>${px.map(x=>`<ellipse cx="${x}" cy="112" rx="18" ry="4"/>`).join('')}</g>
${c.props.map((p,j)=>`<g transform="translate(${px[j]} ${111-20*sc}) scale(${sc})"><g class="tl ${c.go?'t-'+c.go:''}" style="animation-delay:${(c.go==='out'?.9:.15)+j*.25}s">${p}${p===c.bye?`<g class="t-glow"><path d="M-19 -19L19 21M19 -19L-19 21" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M-19 -19L19 21M19 -19L-19 21" fill="none" stroke="#d3111f" stroke-width="7" stroke-linecap="round"/></g>`:''}</g></g>`).join('')}
${c.grown?head(k.spark(),149,109,206,88,50,true,'bob'):''}${c.many?(c.grown?[[178,96,28,1]]:[[196,95,34,0],[222,93,34,3]]).map(([x,y,s,w])=>head(k.helper(w),149,109,x,y,s,true,'bob')).join(''):''}
${head(k.plug(),491,114,50,82,66,true,c.act)}${c.ask?`<g class="t-glow"><path d="M84 22H120V48H100L90 57V48H84Z" fill="#fff" ${K}/><text x="102" y="43">?</text></g>`:c.bulb?`<g class="t-glow" transform-origin="98 38"><g transform="translate(98 38)">${PROPS.at(-1)[1]}</g></g>`:''}<g transform="translate(212 24) scale(.8)">${k.mood(c.feel)}</g>`};
 const words=(id,s,n)=>s.map((c,i)=>i===n?`<mark>${k.esc(c.x)}</mark>`:k.esc(c.x)).join(' ');
 const html=(id,t,place='')=>{const s=plan(id,t),key=id+place;at[key]??={n:0,t:0,on:!k.still};return `<div class="tale" data-tale="${k.esc(id)}" data-key="${k.esc(key)}"><svg class="st" viewBox="0 0 240 135" role="img"></svg><div class="bars" aria-hidden="true">${s.map(()=>'<i></i>').join('')}</div><div class="btns"><button data-tplay>Pause</button><button data-tread aria-expanded="${open.has(id)}">${open.has(id)?'Hide the words':'Read the story'}</button></div><p class="txt" ${open.has(id)?'':'hidden'}></p></div>`};
 const paint=el=>{const id=el.dataset.tale,s=plans[id].s,a=at[el.dataset.key],c=s[a.n%s.length];el.dataset.n=a.n;el.querySelector('.st').innerHTML=scene(c,a.n);el.querySelector('.st').setAttribute('aria-label',c.x);[...el.querySelectorAll('.bars i')].forEach((b,i)=>b.classList.toggle('on',i<=a.n));el.querySelector('.txt').innerHTML=words(id,s,a.n)};
 const step=(el,to)=>{const a=at[el.dataset.key],n=plans[el.dataset.tale].s.length;a.n=(to+n)%n;a.t=0;a.said=false;paint(el)};
 setInterval(()=>{for(const el of document.querySelectorAll('.tale')){const id=el.dataset.tale,a=at[el.dataset.key];if(!a||!plans[id])continue;if(el.dataset.n!==String(a.n))paint(el);const p=el.querySelector('[data-tplay]'),w=a.on?'Pause':'Play';if(p.textContent!==w)p.textContent=w;
   if(!a.on||!k.seen(el.querySelector('.st'))||document.hidden)continue;const c=plans[id].s[a.n];if(!a.said){a.said=true;k.say(c.x,()=>el.querySelector('.st'))}
   a.t+=150*k.speed();if(a.t>Math.max(3600,c.x.length*52)&&!k.talking())step(el,a.n+1)}},150);
 document.addEventListener('click',e=>{const el=e.target.closest?.('.tale');if(!el)return;const a=at[el.dataset.key],id=el.dataset.tale;if(!a)return;
  if(e.target.closest('.st')){window.sfx?.('scene',a.n);k.quiet();step(el,a.n+1)}
  else if(e.target.closest('[data-tplay]')){a.on=!a.on;if(!a.on)k.quiet();else a.said=false}
  else if(e.target.closest('[data-tread]')){const b=e.target.closest('[data-tread]'),v=!open.has(id);v?open.add(id):open.delete(id);el.querySelector('.txt').hidden=!v;b.textContent=v?'Hide the words':'Read the story';b.setAttribute('aria-expanded',v)}});
 return{html,plan}};
}
