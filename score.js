// THE SCOREBOARD. Finds out whether an upgrade really helps Plug, and tells Spark, so Spark is not marking its own homework.
// Each upgrade gets everyday problems, ten at a time. One idea is made with the upgrade and one by just thinking hard.
// A separate judge, asked for on the strongest model tier, sees both in a random order and is never told about upgrades. So half right means the upgrade does nothing.
// The problems and the "just thinking" ideas are shared with the lab (lab.js), so every upgrade runs the same race.
window.makeScore=kit=>{
const{S,put,ask,lab,EDGE,esc,steps}=kit,TEN=10,MAX=100,ENOUGH=30;
const sid=id=>'score-'+id,get=id=>S[sid(id)]||{kind:'score',id:sid(id),of:id,res:'',ex:[],lesson:'',pts:0};
const sum=d=>{const won=(d.res.match(/1/g)||[]).length;return{won,n:d.res.length}};
// A few tests pull a score toward half, so one lucky run cannot take the top spot.
const fair=({won,n})=>(won+2)/(n+4),rate=id=>fair(sum(get(id)));
const methods=()=>Object.values(S).filter(m=>m.kind==='method'),first=m=>!m.gen&&m.move==='starter';
const team=old=>methods().filter(m=>first(m)===old).reduce((t,m)=>{const s=sum(get(m.id));return{won:t.won+s.won,n:t.n+s.n}},{won:0,n:0});
const board=()=>methods().filter(m=>get(m.id).res).sort((a,b)=>rate(b.id)-rate(a.id)||sum(get(b.id)).n-sum(get(a.id)).n);
// Is Spark getting better? Only a gap too big to be luck counts as a yes or a no.
const verdict=()=>{const a=team(true),b=team(false);
 if(!a.n&&!b.n)return{s:'none',feel:'curious',t:'Nobody knows yet. Run the first tests!'};
 if(a.n<ENOUGH||b.n<ENOUGH)return{s:'part',feel:'curious',t:'Too early to tell. Each team needs at least 30 tests.'};
 const p=(a.won+b.won)/(a.n+b.n),se=Math.sqrt(p*(1-p)*(1/a.n+1/b.n))||1,z=(b.won/b.n-a.won/a.n)/se;
 return z>=2?{s:'good',feel:'proud',t:'Yes! Spark’s new upgrades beat the first four.'}:z<=-2?{s:'bad',feel:'sad',t:'Not yet. The first four upgrades still do better.'}:{s:'even',feel:'worried',t:'About the same so far. The gap could be luck.'}};
// The team with fewer tests goes next, and in it the upgrade with the fewest. Upgrades still in play go before resting ones.
const next=()=>{const open=methods().filter(m=>get(m.id).res.length<MAX),old=team(true).n<=team(false).n,l=open.filter(m=>first(m)===old),q=l.length?l:open;return q.sort((a,b)=>!!a.retired-!!b.retired||get(a.id).res.length-get(b.id).res.length||b.born-a.born)[0]};
const list=a=>Array.isArray(a)&&a.length===TEN&&a.every(x=>typeof x==='string'&&x.trim());
const LEN='Every idea is exactly one sentence of 15 to 25 words that says what it does and why it is easier.';
const run=async id=>{const m=S[id],b=get(id).res.length/TEN;if(!m||b*TEN>=MAX)return null;
 const B=await lab.base(b),nums=f=>Array.from({length:TEN},(_,j)=>`${j+1}. ${f(j)}`).join('\n'),prob=j=>lab.problem(b*TEN+j);
 const v=await ask('You invent software that takes effort out of everyday life.',`Follow this method step by step for every problem:\n${steps(m)}\n\nTen problems:\n${nums(prob)}\n\nFor each one, use the method to make a clearly better idea than the ordinary one most people would think of. Do not mention the method.\n${EDGE}\n${LEN}`,'{"ideas":["10 better ideas, in order"]}',v=>list(v.ideas));
 const mine=v.ideas.map(x=>x.slice(0,260)),flip=mine.map(()=>Math.random()<.5);
 const j=await ask('You are a strict and fair judge who speaks for ordinary people. You did not make any of these ideas.',`Ten problems, each with two ideas from two different makers.\n${nums(n=>`${prob(n)}\n A: ${flip[n]?B.free[n]:mine[n]}\n B: ${flip[n]?mine[n]:B.free[n]}`)}\n\nFor each one, pick the better idea: is it new, would people really want it, can it be built, and does it save work? Judge each pair by itself. The order is random and means nothing. Longer is not better. You must pick one.`,'{"winners":["A or B, 10 in order"],"why":["10 reasons in order, each at most 12 words, without the letters A or B"]}',v=>list(v.winners)&&v.winners.every(x=>/^\s*[AB]\s*$/i.test(x)),{modelTier:'complex'});
 const won=j.winners.map((x,n)=>(x.trim().toUpperCase()==='A')!==flip[n]),why=n=>String(j.why?.[n]||'').slice(0,140),d=get(id);
 const ex=[won.indexOf(true),won.indexOf(false)].filter(n=>n>=0).map(n=>({p:prob(n),mine:mine[n],free:B.free[n],won:won[n],why:why(n)}));
 const nd={...d,res:d.res+won.map(x=>x?1:0).join(''),ex:[...ex,...d.ex].slice(0,4),at:Date.now()};
 // The battery moves with the score: all wins charge it, all losses drain it, half and half leaves it alone.
 nd.pts=Math.round((fair(sum(nd))-.5)*200);put(nd);const cur=S[id];put({...cur,rating:cur.rating+nd.pts-(d.pts||0)});
 return{won:won.filter(Boolean).length,n:TEN}};
// What Spark and its helpers read before they make the next upgrade.
const brief=()=>{const l=board();if(!l.length)return'';const line=m=>{const d=get(m.id),s=sum(d),x=d.ex||[],r=w=>x.find(e=>e.won===w&&e.why)?.why;return`- ${m.name}: ${m.idea} Won ${s.won} of ${s.n} blind tests against plain hard thinking.${r(true)?` A win, because: ${r(true)}`:''}${r(false)?` A loss, because: ${r(false)}`:''}`},top=l.slice(0,3),low=l.slice(3).slice(-3);
 return`\n\nThe scoreboard. A judge who does not know which idea is which compared ideas made with each upgrade to ideas made without it. 5 of 10 means the upgrade does nothing, and small numbers can be luck.\nBest so far:\n${top.map(line).join('\n')}${low.length?`\nWorst so far:\n${low.map(line).join('\n')}`:''}\nOverall: ${verdict().t}\nBuild on what wins, and avoid what loses.`};
const squares=d=>`<span class="sqs" role="img" aria-label="Won ${sum(d).won} of ${sum(d).n}">${[...d.res].map(c=>`<i class="${c==='1'?'y':'n'}"></i>`).join('')}</span>`;
const proof=d=>(d.ex||[]).map(x=>`<li><b>${esc(x.p[0].toUpperCase()+x.p.slice(1))}</b><p>${x.won?'Winner. ':''}<u>With the upgrade:</u> ${esc(x.mine)}</p><p>${x.won?'':'Winner. '}<u>Without it:</u> ${esc(x.free)}</p>${x.why?`<p class="dim">The judge said: ${esc(x.why)}</p>`:''}</li>`).join('');
const cost=id=>2+(S['lab'+get(id).res.length/TEN]?0:1);
return{MAX,get,sum,rate,team,board,verdict,next,run,brief,squares,proof,cost}};
