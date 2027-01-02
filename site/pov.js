// First-person view: you look through your own eyes, hold the phone, and tap it.
// A picture has a "world" (240 by 160, what is around you) and can have a "screen" (100 by 140, the app on your phone)
// with "tap" points on it: [across, down, when].
{const INK='#10223a',SKIN='var(--skin)',SLEEVE='#3a6fe0',LINE=`stroke="var(--crease)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const SX=70,SY=16; // where the phone's screen sits in the picture
const time=x=>Math.max(0,Math.min(7,(Number(x)||0)*.7))*1000;
const bar=(x1,y1,x2,y2,w,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
// An arm and its hand share one dark edge, so no line crosses where the back of the hand meets the wrist.
// "arm" and "sleeve" are x1 y1 x2 y2 width. "at" places the hand.
const limb=(arm,sleeve,at,body)=>{const[a,b,c,d,w]=arm,[e,f,g,h,v]=sleeve;
 return bar(a,b,c,d,w+6,INK)+`<g transform="${at}" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${body.replaceAll('stroke-opacity="0"','')}</g>`+bar(a,b,c,d,w,SKIN)+bar(e,f,g,h,v+6,INK)+bar(e,f,g,h,v,SLEEVE)+`<g transform="${at}" fill="${SKIN}" ${LINE}>${body}</g>`};
const nail=(x,y,turn,k=1)=>`<rect x="${-2.9*k}" y="${-3.6*k}" width="${5.8*k}" height="${7.2*k}" rx="${2.7*k}" transform="translate(${x} ${y}) rotate(${turn})" fill="var(--nail)" stroke="none"/>`;
const digit=(x,y,w,h,turn=0)=>`<rect x="${-w/2}" y="0" width="${w}" height="${h}" rx="${Math.min(w,h)/2}" transform="translate(${x} ${y}) rotate(${turn})"/>`;
// A finger with no line at its root, so it grows out of the back of the hand.
const root=(x,y,w,h)=>`<path d="M${x-w/2} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w/2} ${y+w/2}V${y+h}"/>`;
// One of your own hands. Holding: x y is the edge of the thing, a closed fist seen from the thumb side: the index finger folds over and back in, and the thumb lies across its tip.
// Reaching: x y is the tip of the middle finger.
const hand=(side,x,y,pose)=>{const s=side==='right'?-1:1,reach=pose==='reach',wx=x-s*(reach?4:13),wy=y+(reach?56:36),ex=wx-s*(reach?26:24),ey=Math.max(200,wy+44),mid=.32;
 return limb([ex,ey,wx,wy,19],[ex,ey,wx+(ex-wx)*mid,wy+(ey-wy)*mid,25],`translate(${x} ${y}) scale(${s} 1)`,reach
 ?`<path d="M0 44L12 47 10 58 0 62Z" stroke-opacity="0"/><path d="M8 59C14.500 56.500 19 52 22 45C24.500 39.500 27.500 33 22.500 30.500C17.500 28.500 15.500 34 14 40C12.500 45 11.500 47 8.500 49.500"/>${nail(21,36,24,.95)}${digit(-15,9,8,30,-14)}${digit(-7.5,2,8.5,34,-6)}${digit(1,0,8.5,35,1)}${digit(9,4,8.5,32,8)}<path d="M-12 30Q-12 24 -6 25H4Q11 25 10 33L7 50Q5 58 -3 58Q-11 58 -12 49Z" stroke-opacity="0"/>${nail(-14,13.5,-14,.85)}${nail(-7,6.5,-6,.9)}${nail(1,4.5,1,.9)}${nail(8.5,8.5,8,.9)}`
 :`<path d="M-23 24C-25 8 -22 -10.750 -10 -10.750H5C15 -10.750 19.750 -5 19.750 3C19.750 9 17 13 14 16V18Q12 34 2 40Q-8 46 -17 42Q-24 36 -23 24Z" stroke-opacity="0"/><path d="M-7.500 1.700H6V3.900H0.500C-2.500 3.900 -4.300 4.600 -5.300 5.800Z" fill="var(--crease)"/><path d="M1 4C-8 4 -9 16 -3 21.500" fill="none"/><path d="M-9 24.500C-3 23.500 1 20 5 16.500C9 12.500 13 9 18 10.500C24 12.500 23.500 20 19 23.300C14 27 10 28 6 31.500C4 33.500 3 35 2.500 37L-12 36Z" stroke-opacity="0"/><path d="M-9 24.500C-3 23.500 1 20 5 16.500C9 12.500 13 9 18 10.500C24 12.500 23.500 20 19 23.300C14 27 10 28 6 31.500M5.500 20.500Q8 21.800 8.600 24.500" fill="none"/>${nail(17,16.300,56,1.15)}`)};
// The hand that holds the phone: the thumb comes over the front, the fingers wrap round from behind.
const WRAP=[[83,170],[96.5,168.5],[110,169],[123,171]];
const phoneHand=`${limb([20,216,50,160,28],[12,228,37,184,34],'translate(-7 0)',`<path d="M18 190C25 168 33 153 44 140C52 131 55 122 57 112C59 102 63 94 71.500 95C80.500 96.500 83.500 105 81 113.500C79 120 75.500 124 75 132C74.500 145 73 165 73 190Z" stroke-opacity="0"/>${nail(73.300,103.500,17,1.5)}`)}${[[INK,`stroke="${INK}" stroke-width="6" stroke-linejoin="round"`],[SKIN,LINE]].map(([c,l])=>`<g fill="${c}" ${l}>${WRAP.map(([y,x])=>`<rect x="${x}" y="${y}" width="${189-x-(y>120?3:0)}" height="13.500" rx="6.700"/>${nail(x+5.6,y+6.8,90,1)}`).join('')}</g>`).join('')}`;
// The tip of the pointing finger is at 0 0. The other fingers are curled in.
const finger=limb([86,122,42,66,26],[94,134,59,89,33],'rotate(-33)',`<path d="M-8 70.500C-14 65 -18 59 -20 49C-21.500 41 -24 33 -18 30.500C-12 28.500 -9.500 34 -9 40C-8.500 45 -7 48 -4 52"/>${nail(-16.800,36.500,-12,1.05)}<path d="M-7 42Q-7 36 0 36H22Q33 38 33 50V64Q31 80 13 80Q-7 80 -7 62Z" stroke-opacity="0"/>${root(28,38,9.5,13)}${root(19.5,34,10,17)}${root(10.5,32,10.5,19)}${root(0,-1.5,12.4,50)}${nail(0,5,0,1.15)}`);
// The hands can be anyone's. Ten tones based on the Monk Skin Tone scale, and every one is equally likely.
// On the darkest ones the finger lines are lighter than the skin, so those hands are just as easy to see.
const TONES=['#f6ede4','#f3e7db','#f7ead0','#eadaba','#d7bd96','#a07e56','#825c43','#643f31','#4b3027','#382219'];
// Picks somebody at random. The same tone can come up again.
const someone=(i=Math.floor(Math.random()*TONES.length))=>{const r=document.documentElement.style;r.setProperty('--skin',TONES[i]);r.setProperty('--crease',['#a9796a','#9a6b5c','#8a5d4f'][9-i]||INK);r.setProperty('--nail',`color-mix(in srgb,${TONES[i]} 62%,#ffc4ae)`)};
someone();
// Grounds and walls run past the edges, so turning your head never shows a gap.
const wide=s=>{const m=/^rect (-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+) (.*)$/.exec(s);if(!m||+m[1]>0||+m[3]<240)return s;const top=+m[2]<=0?30:0,low=+m[2]+ +m[4]>=160?30:0;return `rect -30 ${+m[2]-top} 300 ${+m[4]+top+low} ${m[5]}`};

const show=(svg,f,play,rise,draw)=>{
 const app=Array.isArray(f.screen),taps=app&&Array.isArray(f.tap)?f.tap:[];
 svg.innerHTML=`<g class="world"></g>${app?`<g class="held"><g class="bob"><rect x="65" y="7" width="110" height="176" rx="13" fill="${INK}"/><svg x="${SX}" y="${SY}" width="100" height="160" viewBox="0 0 100 160"><rect width="100" height="160" rx="5" fill="#fff"/><g class="app"></g></svg>${phoneHand}</g></g>`:''}${play&&taps.length?`${taps.map(t=>`<g transform="translate(${SX+t[0]} ${SY+t[1]})"><circle class="ring" r="12" fill="none" stroke="#ff7a1a" stroke-width="4" opacity="0"/></g>`).join('')}<g class="finger">${finger}</g>`:''}${play?`<path class="lid up" d="M-20 -40H260V76Q120 104 -20 76Z" fill="${INK}"/><path class="lid low" d="M-20 200H260V76Q120 104 -20 76Z" fill="${INK}"/>`:''}`;
 const q=c=>svg.querySelector('.'+c);
 draw(q('world'),f.world.map(wide),play);if(app)draw(q('app'),f.screen.map(s=>s.replace(/^rect 0 0 100 140 /,'rect 0 0 100 160 ')),play);
 if(!play)return;
 const ease='ease-in-out';
 // Open your eyes, then look around a little. Your hand moves the other way, so things near you feel near.
 for(const[c,d]of[['up',-130],['low',130]])q(c).animate([{transform:'translateY(0px)'},{transform:`translateY(${d}px)`}],{duration:520,easing:'ease-in',fill:'both'});
 q('world').animate([{transform:'translate(-5px,1.5px)'},{transform:'translate(0px,-1.5px)'},{transform:'translate(5px,1.5px)'}],{duration:4200,direction:'alternate',iterations:Infinity,easing:ease});
 if(app){if(rise)q('held').animate([{transform:'translateY(175px)'},{transform:'translateY(0px)'}],{delay:250,duration:750,easing:'cubic-bezier(.2,1.2,.4,1)',fill:'both'});
  q('bob').animate([{transform:'translate(1.5px,1px)'},{transform:'translate(-1.5px,-1px)'}],{duration:2600,direction:'alternate',iterations:Infinity,easing:ease})}
 if(!taps.length)return;
 const end=time(taps.at(-1)[2])+1300,keys=[{at:0,x:190,y:180,s:1}],rest=taps.map(t=>({at:time(t[2]),x:SX+t[0],y:SY+t[1]})),last=rest.at(-1);
 rest.forEach((p,i)=>{const from=i?rest[i-1]:null;keys.push({at:Math.max(p.at-650,from?from.at+250:1),x:from?from.x+8:200,y:from?from.y+12:190,s:1},{at:p.at-120,x:p.x+4,y:p.y+6,s:1.05},{at:p.at,x:p.x,y:p.y,s:.95},{at:p.at+180,x:p.x+4,y:p.y+6,s:1.05})});
 keys.push({at:last.at+500,x:last.x+8,y:last.y+12,s:1},{at:end,x:205,y:190,s:1});
 q('finger').animate(keys.sort((a,b)=>a.at-b.at).map(k=>({offset:Math.max(0,Math.min(1,k.at/end)),transform:`translate(${k.x}px,${k.y}px) scale(${k.s})`,easing:ease})),{duration:end,fill:'both'});
 svg.querySelectorAll('.ring').forEach((c,i)=>c.animate([{opacity:1,transform:'scale(.3)'},{opacity:0,transform:'scale(1.5)'}],{delay:rest[i].at,duration:500}))};

// The six ready-made ideas, seen through your eyes.
const table='poly sand -40,160 30,104 210,104 280,160',shelf=y=>`rect 0 ${y} 240 7 0 grey`;
const shirt=(c,x,y,k=1,mv='')=>`poly ${c} ${[[-10,-22],[10,-22],[28,-8],[19,6],[14,1],[14,28],[-14,28],[-14,1],[-19,6],[-28,-8]].map(([a,b])=>`${(x+a*k).toFixed(1)},${(y+b*k).toFixed(1)}`).join(' ')}${mv?' '+mv:''}`;
const tree=(x,y,k=1)=>[`rect ${x-4*k} ${y} ${8*k} ${34*k} 2 ink`,`circle ${x} ${y-8*k} ${20*k} green`];
const button=(x,y,w,t,c,mv='')=>[`rect ${x} ${y} ${w} 24 8 ${c} ${mv}`,`text ${x+w/2} ${y+17} 14 ${t} ${mv}`];
const toast=(x,y,c)=>`rect ${x} ${y} 22 26 6 ${c}`;
const FRAMES={
"Date Domino":[
 {cap:'The party moves to Sunday. Who still thinks it is Saturday?',world:['rect 0 112 240 48 0 sand','rect 20 12 74 76 8 white','rect 20 12 74 22 8 sky','text 57 70 24 Sat','line 30 76 84 46 5 ink @show 2','rect 126 12 74 76 8 white @from 0 -100 2 3','rect 126 12 74 22 8 green @from 0 -100 2 3','text 163 70 24 Sun @from 0 -100 2 3','rect 56 104 128 50 4 white @from 0 70 3 4.5','text 120 133 15 Party: Sat @from 0 70 3 4.5','hand left 56 110 @from 0 70 3 4.5','hand right 184 110 @from 0 70 3 4.5']},
 {cap:'You tell it once. It hunts for every old date.',world:['rect 0 112 240 48 0 sand','rect 6 20 48 52 6 white','rect 6 20 48 14 6 sky','text 30 58 18 Sat','who cop 210 92 46'],
  screen:['rect 0 0 100 30 0 sky','text 50 21 14 Now: Sunday',...[36,62,88,114].flatMap((y,i)=>[`rect 5 ${y} 90 23 6 hot @show ${3+i}`,`rect 8 ${y+3} 84 17 4 pale`,`text 50 ${y+16} 12 ${['Email','Note','Cake','Text'][i]}: Sat`])],tap:[[50,18,2]]},
 {cap:'It shows you each fix. You tap yes or no.',world:['rect 0 112 240 48 0 sand','rect 6 20 48 52 6 white','rect 6 20 48 14 6 sky','text 30 58 18 Sat','who guardian 210 92 46'],
  screen:['rect 0 0 100 26 0 sky','text 50 19 14 Cake order','text 50 50 18 Sat','line 32 44 68 44 4 hot @show 1','arrow 50 56 50 74 hot @show 1.5','text 50 92 18 Sun @show 2',...button(6,104,42,'Yes','green'),...button(52,104,42,'No','grey'),'circle 15 88 11 green @show 4.2','line 10 88 14 93 3 white @show 4.2','line 14 93 21 83 3 white @show 4.2'],tap:[[27,118,4]]},
 {cap:'All fixed! Nobody turns up on the wrong day.',world:['rect 0 112 240 48 0 sand','rect 62 8 116 32 8 hot @from 0 -50 .5 1.5','text 120 31 18 Sunday! @from 0 -50 .5 1.5','who dreamer 44 84 56 @from -80 0 1 2.5','who breezy 196 84 56 @from 90 0 1.5 3','rect 74 108 92 34 5 white @from 0 70 2 3.5','rect 74 108 92 11 4 green @from 0 70 2 3.5','line 120 106 120 92 4 ink @from 0 70 2 3.5','circle 120 87 5 gold @from 0 70 2 3.5','hand left 72 114 @from 0 70 2 3.5','hand right 168 114 @from 0 70 2 3.5']}],
"Whose Shirt":[
 {cap:'Three blue shirts. Whose is whose?',world:['rect 0 104 240 56 0 sand',shirt('sky',44,70,1.15),shirt('sky',196,70,1.15),'text 44 30 24 ?','text 196 30 24 ?',shirt('sky',120,92,1.9,'@from 0 90 1 2.5'),'text 120 100 28 ? @show 3','hand left 72 74 @from 0 90 1 2.5','hand right 168 74 @from 0 90 1 2.5']},
 {cap:'Show each one to the app once, and say a name.',world:['rect 0 104 240 56 0 sand',shirt('sky',30,72,1),'who breezy 210 88 46'],
  screen:['rect 0 0 100 140 0 pale',shirt('sky',50,56,1.35),...[[10,12,1,1],[90,12,-1,1],[10,102,1,-1],[90,102,-1,-1]].flatMap(([x,y,a,b])=>[`line ${x} ${y} ${x+a*14} ${y} 4 hot`,`line ${x} ${y} ${x} ${y+b*14} 4 hot`]),...button(14,112,72,'Sam’s','hot','@show 2.5')],tap:[[50,60,2]]},
 {cap:'Next time, hold it up. It says the name out loud!',world:['rect 0 104 240 56 0 sand',shirt('sky',30,68,1,'@from -60 0 1 2'),'who dreamer 210 88 46'],
  screen:['rect 0 0 100 140 0 pale',shirt('sky',50,84,1.35,'@from -100 0 1 2'),'line 8 50 92 50 4 hot @from 0 0 1 2 @to 0 70 2 3.5 @hide 3.6','rect 14 8 72 32 9 hot @show 4','text 50 31 20 Sam! @show 4']},
 {cap:'Three neat piles, and no more label hunting.',world:['rect 0 86 240 74 0 sand',...[[46,'sky',0],[120,'white',1],[194,'green',2]].flatMap(([x,c,i])=>[`rect ${x-28} 84 56 13 5 sky @from 0 90 ${i*1.2} ${i*1.2+1}`,`rect ${x-28} 70 56 13 5 ${c} @from 0 90 ${i*1.2+.5} ${i*1.2+1.5}`]),'text 46 56 18 Sam','text 120 56 18 Mia','text 194 56 18 Dad','hand left 46 100 reach @to 148 0 1.2 3.4','rect 82 10 76 28 9 hot @show 4.5','text 120 30 18 Done! @show 4.5']}],
"Toast Map":[
 {cap:'Your cake burns on one side. Is it the recipe?',world:['rect 0 0 240 160 0 grey','rect 22 8 196 104 10 ink','rect 32 16 176 88 6 gold','line 32 86 208 86 4 grey','rect 72 104 48 32 6 sand @from 0 -42 1 2.5','rect 120 104 48 32 6 ink @from 0 -42 1 2.5','line 142 92 142 76 4 grey @show 3','line 154 92 154 72 4 grey @show 3.5','rect 60 134 120 6 3 white @from 0 -42 1 2.5','hand left 62 112 @from 0 60 .5 1.2','hand right 178 112 @from 0 60 .5 1.2']},
 {cap:'First, toast one tray of bread. Take a photo of it.',world:['rect 0 0 240 160 0 sand','rect 4 40 232 100 10 grey',toast(14,52,'sand'),toast(40,52,'sand'),toast(178,52,'ink'),toast(206,52,'ink'),toast(14,96,'white'),toast(206,96,'ink'),toast(40,96,'sand'),toast(178,96,'ink')],
  screen:['rect 0 0 100 104 0 grey',...[[10,'sand'],[39,'sand'],[68,'ink']].map(([x,c])=>toast(x,16,c)),...[[10,'white'],[39,'sand'],[68,'ink']].map(([x,c])=>toast(x,58,c)),'rect 0 104 100 56 0 ink','circle 50 122 14 white','circle 50 122 10 hot','rect 0 0 100 104 0 white @show 3 @hide 3.4'],tap:[[50,122,3]]},
 {cap:'The toast is a map! It shows where your oven is too hot.',world:['rect 0 0 240 160 0 sand','rect 4 40 232 100 10 grey',toast(14,52,'sand'),toast(40,52,'sand'),toast(178,52,'ink'),toast(206,52,'ink'),toast(14,96,'white'),toast(40,96,'sand'),toast(178,96,'ink'),toast(206,96,'ink')],
  screen:['rect 0 0 100 26 0 pale','text 50 19 14 Your oven',...[[4,30,'green',1],[35,30,'green',1.5],[66,30,'hot',2],[4,84,'sky',2.5],[35,84,'green',3],[66,84,'hot',3.5]].map(([x,y,c,t])=>`rect ${x} ${y} 30 52 5 ${c} @show ${t}`),'text 81 61 12 Hot @show 4','text 81 115 12 Hot @show 4','text 19 115 11 Cool @show 4.5']},
 {cap:'Now it fits every recipe to your own oven.',world:['rect 0 112 240 48 0 sand','rect 4 84 52 30 5 sand @from 0 -90 4 5.5','rect 4 78 52 12 5 white @from 0 -90 4 5.5','circle 30 72 6 hot @from 0 -90 4 5.5','who breezy 210 88 46'],
  screen:['rect 0 0 100 26 0 sky','text 50 19 14 Cake','text 50 48 16 30 min','line 22 43 78 43 4 hot @show 1.5','rect 10 58 80 28 8 hot @show 2','text 50 78 18 26 min @show 2',...button(10,98,80,'Turn it!','gold','@show 3.5')],tap:[[50,72,3]]}],
"Mystery Charge":[
 {cap:'A strange name on your card bill. What was it?',world:['rect 0 0 240 160 0 sand','rect 54 10 132 160 6 white','text 120 36 18 Card bill','line 70 50 170 50 4 grey','line 70 64 150 64 4 grey','rect 64 74 112 28 6 gold @show 1.5','text 120 94 17 ZQX 4453','line 70 116 158 116 4 grey','hand left 54 104','hand right 186 104','text 212 46 32 ? @show 3']},
 {cap:'You say yes, so it looks at your own day.',world:['rect 0 0 240 160 0 sand','rect 4 20 54 110 5 white','line 12 36 48 36 4 grey','line 12 52 42 52 4 grey','rect 10 64 42 18 4 gold','who guardian 210 88 46'],
  screen:['text 50 22 12 Look at May 5?',...button(8,32,40,'Yes','green'),...button(52,32,40,'No','grey'),...[[4,'Photo'],[36,'Day'],[68,'Bill']].flatMap(([x,t],i)=>[`rect ${x} 70 28 40 5 pale @from 0 80 ${2.5+i*.7} ${3.3+i*.7}`,`text ${x+14} 126 11 ${t} @from 0 80 ${2.5+i*.7} ${3.3+i*.7}`]),'poly green 7,104 18,84 29,104 @show 3.4','sun 24 79 3.6 gold @show 3.4','text 50 96 18 5 @show 4.1','line 73 82 91 82 3 grey @show 4.8','line 73 92 91 92 3 grey @show 4.8'],tap:[[28,46,2]]},
 {cap:'It puts the two stories side by side. They match!',world:['rect 0 0 240 160 0 sand','rect 4 20 54 110 5 white','line 12 36 48 36 4 grey','line 12 52 42 52 4 grey','rect 10 64 42 18 4 gold','who cop 210 88 46'],
  screen:['rect 6 6 88 40 7 pale','text 50 22 12 ZQX 4453','text 50 39 13 May 5','rect 6 60 88 40 7 pale @from 110 0 1 2','text 50 76 12 Zoo photo @from 110 0 1 2','text 50 93 13 May 5 @from 110 0 1 2','line 50 45 50 61 6 hot @show 3','circle 50 53 8 hot @show 3',...button(4,108,92,'Ice cream?','hot','@show 4')]},
 {cap:'Ice cream at the zoo! Still not sure? Call your bank.',world:['rect 0 0 240 160 0 sky','sun 206 30 15 gold','rect 0 106 240 54 0 green',...tree(30,80,1.1),'rect 150 70 60 38 4 white','text 180 94 18 Zoo','poly sand 98,88 142,88 120,150 @from 0 100 1 2.5','circle 108 78 17 white @from 0 100 1 2.5','circle 132 78 17 pale @from 0 100 1 2.5','circle 120 60 16 green @from 0 100 1 2.5','hand right 136 104 @from 0 100 1 2.5']}],
"Left at the Oak":[
 {cap:'Grandpa says how to get there. But which oak?',world:['rect 0 100 240 60 0 green','poly grey 96,100 144,100 200,160 40,160',...tree(26,72,1.1),...tree(214,72,1.1),'who builder 120 90 60','rect 54 6 132 32 9 white @show 1','poly white 112,36 128,36 120,48 @show 1','text 120 28 17 Left at oak! @show 1','text 26 34 24 ? @show 3','text 214 34 24 ? @show 3']},
 {cap:'The app turns his words into steps on a map.',world:['rect 0 100 240 60 0 green','poly grey 96,100 144,100 200,160 40,160',...tree(26,72,1.1),'who builder 210 86 46'],
  screen:['rect 0 0 100 140 0 pale','line 16 122 84 122 8 white','line 50 122 50 16 8 white','line 16 122 50 122 5 hot @show 1.5','line 50 122 50 74 5 hot @show 2.5','line 50 74 50 20 5 hot @show 3.5','circle 16 122 6 ink','rect 10 86 24 18 2 sand','poly ink 7,87 22,74 37,87','text 22 68 12 Mill',...tree(78,64,.7),'text 78 36 12 Oak']},
 {cap:'Two oaks! So it asks you just one question.',world:['rect 0 100 240 60 0 green','poly grey 96,100 144,100 200,160 40,160',...tree(28,72,1.2),...tree(212,72,1.2)],
  screen:['rect 0 0 100 140 0 pale','rect 6 8 88 30 8 hot','text 50 28 15 Which oak?',...tree(27,68,.8),...tree(73,68,.8),...button(6,106,42,'Mill','white'),...button(52,106,42,'Pond','white'),'rect 6 106 42 24 8 green @show 3.2','text 27 123 14 Mill @show 3.2'],tap:[[27,118,3]]},
 {cap:'You made it! Dots show a part it is not sure of.',world:['rect 0 100 240 60 0 green','poly grey 100,100 140,100 200,160 40,160','rect 6 60 50 46 3 white','poly hot 0,62 31,32 62,62','rect 24 80 14 26 2 ink','who breezy 210 86 46 @from 60 0 2 3.5'],
  screen:['rect 0 0 100 140 0 pale','line 16 124 50 124 6 hot @show .5','line 50 124 50 78 6 hot @show 1',...[68,58,48].map((y,i)=>`circle 50 ${y} 3.500 hot @show ${1.5+i*.4}`),'rect 36 24 28 18 2 white','poly ink 32,25 50,8 68,25','circle 16 124 6 ink',...button(54,92,40,'Here','green','@show 3')]}],
"Stand-In":[
 {cap:'Your usual sauce is sold out. Now what?',world:['rect 0 0 240 160 0 white',shelf(62),shelf(126),...[[10,'green'],[44,'sky'],[172,'green'],[206,'sand']].map(([x,c])=>`rect ${x} 24 24 38 6 ${c}`),'text 120 54 32 ? @show 2',...[[10,'sky'],[44,'sand'],[78,'green'],[138,'sky'],[172,'sand'],[206,'green']].map(([x,c])=>`rect ${x} 88 24 38 6 ${c}`),'hand right 124 66 reach @from 60 90 .5 2']},
 {cap:'You take one photo of the whole shelf.',world:['rect 0 0 240 160 0 white',shelf(62),shelf(126),...[[6,'green'],[36,'sky'],[184,'green'],[212,'sand']].flatMap(([x,c])=>[`rect ${x} 24 22 38 6 ${c}`,`rect ${x} 88 22 38 6 ${c==='green'?'sky':'sand'}`])],
  screen:['rect 0 0 100 104 0 pale','rect 0 46 100 5 0 grey','rect 0 97 100 5 0 grey',...[[6,'green'],[30,'sky'],[78,'green']].map(([x,c])=>`rect ${x} 18 16 28 4 ${c}`),...[[6,'sky'],[30,'sand'],[54,'green'],[78,'sky']].map(([x,c])=>`rect ${x} 69 16 28 4 ${c}`),'rect 0 104 100 56 0 ink','circle 50 122 14 white','circle 50 122 10 hot','rect 0 0 100 104 0 white @show 3 @hide 3.4'],tap:[[50,122,3]]},
 {cap:'It circles the closest one, and tells you why.',world:['rect 0 0 240 160 0 white',shelf(62),shelf(126),...[[6,'green'],[36,'sky'],[184,'green'],[212,'sand']].flatMap(([x,c])=>[`rect ${x} 24 22 38 6 ${c}`,`rect ${x} 88 22 38 6 ${c==='green'?'sky':'sand'}`])],
  screen:['rect 0 0 100 140 0 pale','rect 0 90 100 6 0 grey','rect 8 50 20 40 5 sky','rect 72 50 20 40 5 green','circle 50 68 27 hot @show 1.5','circle 50 68 22 white @show 1.5','rect 40 50 20 36 5 sand',...button(3,106,94,'Same taste','hot','@show 3')]},
 {cap:'Read the label yourself. Then go home and cook!',world:['rect 0 110 240 50 0 sand','rect 22 76 84 44 10 ink','rect 30 66 68 14 5 grey','line 50 54 50 38 4 grey @show 1','line 66 54 66 32 4 grey @show 1.5','line 82 54 82 38 4 grey @show 2','rect 142 36 52 96 9 sand @from 0 110 1 2.5','rect 142 60 52 44 0 white @from 0 110 1 2.5','text 168 79 13 Tomato @from 0 110 1 2.5','line 152 90 184 90 3 grey @from 0 110 1 2.5','hand right 193 100 @from 0 110 1 2.5']}]};
for(const d of window.IDEAS)if(FRAMES[d.name])d.view={...d.view,frames:FRAMES[d.name]};
window.POV={show,hand,someone,TONES};}
