// THE LAB. Finds out whether a way to change an idea really helps, with at least 100 tests for each one.
// Every way gets the same 100 everyday problems, ten from each part of life. For each problem there is an ordinary idea.
// One new idea is made from it with the way, and one by just thinking hard, with no way at all. A judge sees both in a random
// order, without knowing which is which, and picks the better one. So 50 out of 100 means the way does nothing.
window.makeLab=kit=>{
const{S,put,ask,each,EDGE,esc}=kit,SIZE=10,NEED=100;
const AREAS=['Cooking','Cleaning','Clothes','Shopping','Money','Health','Getting around','Work and school','Friends and family','Home and plans'];
const P=[
['deciding what to cook tonight','using up food before it goes bad','cooking for people who eat different things','timing dishes so they are ready together','changing a recipe for more people','remembering what is in the freezer','cooking when an ingredient is missing','planning meals for a week','following a recipe with messy hands','packing school lunches'],
['remembering whose turn it is to clean','cleaning a bathroom','deciding what to throw away','keeping a kitchen tidy every day','finding a lost item at home','sorting a drawer full of old stuff','getting a stain out','cleaning before guests arrive','knowing when to change filters and brushes','sharing chores fairly'],
['choosing what to wear','matching socks after the wash','knowing how to wash each piece of clothing','packing for a weekend trip','finding clothes that fit online','getting children dressed on time','knowing which clothes are never worn','planning outfits for changing weather','getting a small rip fixed','passing on clothes children have outgrown'],
['putting away groceries','returning an online order','buying the same things every week','comparing prices between shops','finding a good gift','making a shopping list with other people','tracking parcels from many shops','knowing if a review is honest','getting money back for a broken item','buying the right size or part'],
['splitting shared costs','remembering when bills are due','stopping subscriptions nobody uses','understanding a confusing bill','saving a little every month','keeping receipts for later','planning the cost of a trip','lending and getting back small amounts','finding out where the money went','filling in tax papers'],
['booking a doctor visit','remembering to take medicine','explaining symptoms to a doctor','understanding a letter from the clinic','keeping family health papers together','remembering what the doctor said','getting to sleep on time','drinking enough water','sitting less during the day','helping a grandparent with appointments'],
['finding a parking spot','leaving home on time','planning a trip with many stops','meeting friends in a crowded place','catching a bus that is often late','sharing rides to school','remembering where the car is parked','travelling with a small child','getting around with a wheelchair','knowing when the car needs care'],
['filling in the same details on forms','writing notes in a meeting','finding an old file','answering lots of messages','setting a meeting time for many people','starting a boring task','studying for a test','sharing a group project fairly','explaining the same thing again and again','remembering to follow up with people'],
['planning a group dinner','remembering birthdays','keeping in touch with faraway friends','choosing a film everyone likes','sharing photos after a party','settling a small argument','finding a babysitter','planning a family visit','helping a new neighbour feel welcome','saying no kindly'],
['keeping plants alive','moving house','fixing a dripping tap','finding someone good to do repairs','looking after a pet while away','remembering when things need service','choosing between two good options','planning a week','learning a new hobby','getting ready for bad weather']];
const problem=i=>P[i%SIZE][Math.floor(i/SIZE)%SIZE];// Test number i: one problem from each part of life in every group of ten.
const sid=k=>'study-'+k.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40);
const get=(k,o)=>{const d=S[sid(k)];return d&&d.way===k&&d.how===o.how?d:{kind:'study',id:sid(k),way:k,how:o.how,res:'',ex:[]}};
const sum=d=>{const r=d.res||'',won=(r.match(/1/g)||[]).length,lost=(r.match(/0/g)||[]).length;return{won,lost,n:won+lost}};
// Which groups of ten are still missing? A finished study can be made longer, a hundred tests at a time.
const goal=(d,more)=>{const n=Math.ceil((d.res||'').length/NEED)*NEED||NEED;return more&&sum(d).n>=n?n+NEED:n};
const gaps=(d,to)=>{const out=[];for(let b=0;b*SIZE<to;b++)if(!/^[01]{10}$/.test((d.res||'').slice(b*SIZE,b*SIZE+SIZE)))out.push(b);return out};
const list=(a,n=SIZE)=>Array.isArray(a)&&a.length===n&&a.every(x=>typeof x==='string'&&x.trim());
const num=(b,f)=>Array.from({length:SIZE},(_,j)=>`${j+1}. ${f(b*SIZE+j,j)}`).join('\n');
const LEN='Every idea is exactly one sentence of 15 to 25 words that says what it does and why it is easier.';
// The ordinary ideas, and the ones made by just thinking hard. They are made once and used against every way, so it is the same race for all.
const making=new Map(),base=b=>{const d=S['lab'+b];if(d&&list(d.plain)&&list(d.free))return Promise.resolve(d);
 if(!making.has(b))making.set(b,ask('You invent software that takes effort out of everyday life.',`Ten problems:\n${num(b,problem)}\n\nFor each one, first write the ordinary idea most people would think of. Then think hard, and write a clearly better idea in any way you like.\n${EDGE}\n${LEN}`,'{"plain":["10 ordinary ideas, in order"],"better":["10 better ideas, in order"]}',v=>list(v.plain)&&list(v.better)).then(v=>{const d={kind:'lab',id:'lab'+b,plain:v.plain.map(x=>x.slice(0,260)),free:v.better.map(x=>x.slice(0,260))};put(d);return d}).finally(()=>making.delete(b)));
 return making.get(b)};
const ten=async(k,o,b)=>{const B=await base(b);
 const v=await ask('You invent software that takes effort out of everyday life.',`A way to change an idea, called “${k}”: ${o.how}\n(It may talk about a method. Do the same thing to the idea.)\n\nTen problems, each with an ordinary idea:\n${num(b,(i,j)=>`${problem(i)}. Ordinary idea: ${B.plain[j]}`)}\n\nFor each one, use this way on the ordinary idea to make a clearly better idea. Do not name the way.\n${EDGE}\n${LEN}`,'{"ideas":["10 better ideas, in order"]}',v=>list(v.ideas));
 const flip=Array.from({length:SIZE},()=>Math.random()<.5),mine=v.ideas.map(x=>x.slice(0,260));
 const j=await ask('You are a strict and fair product judge.',`Ten problems, each with two ideas.\n${num(b,(i,n)=>`${problem(i)}\n A: ${flip[n]?B.free[n]:mine[n]}\n B: ${flip[n]?mine[n]:B.free[n]}`)}\n\nFor each one, pick the better idea: is it new, would people really want it, can it be built, and does it save work? Judge each pair by itself. The order is random and means nothing. Longer is not better. You must pick one.`,'{"winners":["A or B, 10 in order"],"why":["10 reasons in order, each at most 12 words, without the letters A or B"]}',v=>list(v.winners)&&v.winners.every(x=>/^\s*[AB]\s*$/i.test(x)));
 const won=j.winners.map((x,n)=>(x.trim().toUpperCase()==='A')!==flip[n]),d=get(k,o),r=(d.res||'').padEnd((b+1)*SIZE,'.');
 const show=[won.indexOf(true),won.indexOf(false)].filter(n=>n>=0).map(n=>({p:problem(b*SIZE+n),way:mine[n],free:B.free[n],won:won[n],why:String(j.why?.[n]||'').slice(0,140)}));
 put({...d,res:r.slice(0,b*SIZE)+won.map(x=>x?1:0).join('')+r.slice((b+1)*SIZE),ex:[...show,...(d.ex||[])].slice(0,6),at:Date.now()});return true};
// One round: up to 30 tests at once, for the first way on the list that is not finished.
let now='';
const round=async(todo,L)=>{const t=todo.find(t=>L()[t.k]&&gaps(get(t.k,L()[t.k]),t.to).length);if(!t)return kit.told(todo,L);
 now=t.k;kit.show(t.k);const o=L()[t.k],r=await each(gaps(get(t.k,o),t.to).slice(0,3).map(b=>ten(t.k,o,b)));if(!r.some(Boolean))throw{code:'bad_shape'};return kit.told([t],L)};
const cost=(todo,L)=>{const bs=new Set();let n=0;for(const t of todo){const g=gaps(get(t.k,L()[t.k]),t.to);n+=g.length*2;g.forEach(b=>S['lab'+b]||bs.add(b))}return n+bs.size};
const rounds=(todo,L)=>todo.reduce((n,t)=>n+Math.ceil(gaps(get(t.k,L()[t.k]),t.to).length/3),0);
// What a result means. Flipping a coin 100 times often gives 45 or 55, so only a result far from half counts: 63 or more, or 37 or less.
const verdict=d=>{const{won,n}=sum(d);if(!n)return{t:'Not tested yet.',s:'none'};if(n<NEED)return{t:`Tested ${n} of ${NEED} times so far. Too early to tell.`,s:'part'};const z=(won-n/2)/(.5*Math.sqrt(n));return z>=2.5?{t:`It really helps! It won ${won} of ${n} tests.`,s:'good'}:z<=-2.5?{t:`It makes ideas worse. It won only ${won} of ${n} tests.`,s:'bad'}:{t:`It won ${won} of ${n} tests. That is close to half, so it could be luck.`,s:'even'}};
// One square for each test: green won, grey lost, white still to do. Each row is one part of life.
const grid=d=>{const r=d.res||'',cols=Math.max(NEED,Math.ceil(r.length/NEED)*NEED)/SIZE;return `<div class="labg" role="img" aria-label="${esc(verdict(d).t)}">${AREAS.map((a,i)=>{let w=0,n=0;const cells=Array.from({length:cols},(_,b)=>{const c=r[b*SIZE+i];if(c==='1')w++;if(c==='1'||c==='0')n++;return `<i class="${c==='1'?'y':c==='0'?'n':''}"></i>`}).join('');return `<span>${a}</span><span class="cs2">${cells}</span><b>${n?`${w}/${n}`:''}</b>`}).join('')}</div>`};
const proof=d=>(d.ex||[]).map(x=>`<li><b>${esc(x.p[0].toUpperCase()+x.p.slice(1))}</b><p>${x.won?'🏆 ':''}<u>With this way:</u> ${esc(x.way)}</p><p>${x.won?'':'🏆 '}<u>Without it:</u> ${esc(x.free)}</p>${x.why?`<p class="dim">The judge said: ${esc(x.why)}</p>`:''}</li>`).join('');
const score=(k,o)=>{const s=sum(get(k,o));return s.n>=NEED?(s.won+1)/(s.n+2):null};
return{base,problem,NEED,get,sum,goal,gaps,round,cost,rounds,verdict,grid,proof,score,busyOn:()=>now,done:()=>{now=''}}};
