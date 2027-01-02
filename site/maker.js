// How Lumen invents: the questions it asks Claude and how the drawings get tidied.
{const K={"upgrades": [
{
"name": "Storm Clue Forecast",
"idea": "Before you test a fix, write a weather-style guess for each step, try it for one day with a grown-up close by, and then fix the steps you guessed wrong."
},
{
"name": "Safe Door Stories",
"idea": "Two groups swap real problems, one person tells the first moment as a bedtime story, another tells it as the cup, door or bag being helped, and each mismatch gets a small fix that is checked for danger, approved by a grown-up, and tested for one day."
},
{
"name": "Door Check Trade",
"idea": "Two groups trade a real problem and the exact moment it starts, try each other's paper steps out loud, fix every stuck spot, and check each fix for danger before testing it for one day."
},
{
"name": "Door Guard Swap",
"idea": "Two groups trade real problems and paper steps, try each other's plan, find every place people get stuck, fix each spot by moving a step first, check each fix for danger, and test it for one day."
},
{
"name": "Tell It Twice",
"idea": "Two groups swap real problems, and each tells the first moment as a person and then as the cup, door or bag, adds one step wherever the stories do not match, and checks each new step for danger."
},
{
"name": "Wrong Way Round",
"idea": "Take your fix, do every step the opposite way on purpose, keep any opposite step that is easier and that a grown-up says is safe, and test it for one day."
},
{
"name": "Two Tales Fix",
"idea": "Tell how your steps went as a bedtime story, tell it again as the thing you wanted to help, then fix every spot where the two stories do not match, check each fix for danger, and test it for one day."
},
{
"name": "Gap Swap Test",
"idea": "Each group takes away one old step from its own plan, trades papers with another group, and that group finds the stuck spots and fixes them with a safe, simple change that is tried for one day."
},
{
"name": "Swap, Guess, Fix",
"idea": "Two groups swap real problems, each writes a secret guess about what happens if people skip the step they hate, then they try each other's plans out loud, fix each stuck spot by moving a step, and write down every danger before a safe one-day test."
},
{
"name": "Swap and Shrink Path",
"idea": "Two groups swap real problems and paper steps, find every stuck spot, fix each one by cutting or moving a step first, check each fix for new danger, and test it for one day."
},
{
"name": "Guess Then Peek",
"idea": "Each group guesses what will happen at every step, seals the guesses away, tries the other group's problem and steps for one day with a grown-up close by, then opens the guesses to find surprises, fixes each one, and writes down the danger each fix could bring."
},
{
"name": "Twin Trail Test",
"idea": "Two people follow the same short steps at the same time without talking, and every place they do different things shows a spot to fix, which you fix safely and then test for one day."
},
{
"name": "Ask the Last Person",
"idea": "Find the person who solved the same problem just before you, and let what they learned be waiting for the next person."
},
{
"name": "Play It Backwards",
"idea": "Go through a job from the last step to the first, and build whatever you wish you had on the way back."
}
],
"made": [
"Date Domino: An AI helper for when a date changes. You tell it once, and it finds every email, note and",
"Whose Shirt: A phone app that knows whose clothes are whose. Hold up a clean shirt, and it says the nam",
"Toast Map: A phone app that looks at one tray of toast, finds the spots where your oven is too hot, a",
"Mystery Charge: A phone app that helps when you see a strange name on your card bill. It looks at your own",
"Left at the Oak: A phone app that turns the way people really explain a road, like 'left at the big oak', i",
"Stand-In: A phone app for when your usual thing is sold out. Take one photo of the shelf, and it cir",
"Due Date Drift: A tiny service that gives every bill its own forwarding email address, reads each incoming",
"Pick-Up Point: A practice log that fills itself in by treating the moment you put down an instrument, bru",
"Hamper Gate: A replacement hamper lid with a built-in sorting flap that makes people sort laundry by si",
"Doorstep Note Slot: A small box by the front door that holds a pad and a pen, and sends a photo of each note t",
"Bag Hook Door: A strong hook on the inside of your front door holds your reusable shopping bags, so they ",
"Key Landing Mat: A doormat-sized tray by the door where keys drop into a slot, and the car and house keys a",
"Group Pick Link: When friends or family cannot decide where to eat or what to watch, the first answer that ",
"Eat-Me-First Shelf: A clear box in the fridge where food that is about to go bad lives, so nobody has to check",
"Bowl Bell: A pet food bowl that sits on a small scale and quietly tells everyone in the family when t",
"Reply Stamp: A tiny button inside every email and chat invite that lets people answer a question with o",
"Wake-Up Wall Light: A lamp that slowly gets bright at the time you need to get up, so you do not need an alarm",
"Screw Cup Strip: A sticky strip with small cups that holds the screws and bits you take out, right on the w",
"Next Visit Sticker: Before you leave the doctor's office, the front desk prints your next visit on a sticker t",
"Coin Door: A small two-sided box for the fridge that picks for a group when everyone is stuck on what",
"Pocket Check Rail: A short rail inside the washing machine door area that holds a small cloth pocket-catcher,",
"Drip Dot: A sticker that turns bright blue when water touches it, so you see a hidden leak before it",
"Hot Pan Tag: A heat-sensitive color-changing handle sleeve on pots and pans that shows bright red while",
"Bus Stop Sleeve: A soft sleeve on the bus pass that shows tomorrow's first bus time and the stop to get off",
"Card Cuff: A soft paper sleeve on the clinic's own appointment card holder that holds the card and al",
"Sponge Stand Spout: A kitchen sink soap pump gets a built-in sponge holder under its nozzle, so the sponge is ",
"Fed Flip Tag: A two-sided tag that hangs on the pet food bin lid and flips by itself when the lid is ope",
"Meeting Door Clock: A paper sign on the meeting room door that shows when the room is free, so nobody has to a",
"Fridge Note Flap: A sticky paper flap on the fridge door that holds a family's messages, so nobody has to as",
"Bill Box Bag: A bright envelope that hangs on the inside of the front door, where every paper bill goes ",
"Sunrise Sock Sack: A soft bag that hangs on the bed and holds tomorrow's clothes, so nobody has to pick them ",
"Spot-Saver Spine: A bright stripe drawn across the top edge of a book, puzzle box, or craft kit shows exactl",
"Tap-Out Tote: A shopping bag with a clear pocket on the front that holds the store's own paper receipt, ",
"Dry-Done Hook: A plain hook-and-loop strap on the drying rack that lets clothes dry on the hanger they we",
"List Lid Cart Clip: A bright plastic clip on the shopping cart handle holds the family's paper list so you nev",
"Paw Wipe Rug: A thick rug by the back door that dries muddy paws on its own, so nobody has to catch the ",
"Lid-Steam Pot: A cooking pot whose lid has a small hole and a loose fit, so it never boils over and nobod",
"Pay-Day Pledge Envelope: A bill that comes in a window envelope with a bright stripe already shows the day it must ",
"Who-Called Door Tag: A small card clipped to the front of a house phone or to the family message board that let",
"Done-Dot Folder: A work folder whose front cover is a sheet that gets a hole punched in it by the act of cl",
"Dry-Side Dish Mat: A dish mat with ridges and a slope that lets wet dishes drain into the sink, so nobody has",
"Clinic Call-Back Card: A clinic hands you a card with the next visit already booked, so you never have to call an",
"Hole-Hug Plug: A soft, bright plug that comes already stuck in the new nail hole, so nobody has to hunt f",
"Page-Mark Pencil: A pencil with a soft ribbon on the end that holds your place, so nobody has to remember th",
"Night Clothes Peg Strip: A strip of sticky-backed hooks inside the closet door where tomorrow's clothes hang, so th",
"Coin Door Hanger: A soft card that hangs on a closet or fridge door and picks the choice for you with a buil",
"Leftover Lunch Pickup: A local team packs tonight's extra dinner into labeled lunch boxes, and a driver swaps the",
"Street Meter Sharer: A small sticker-sized sensor on a building's shared water or power meter reads the numbers",
"Tune-Along Strings: A guitar string set with tiny built-in sensors that tells you, with a small light on the g",
"Dust Glove Buddy: A thin wearable wrist band with a tiny camera and a small buzzer that quietly buzzes your ",
"Rain Rescue Tag: A tiny tag on your jacket zipper tells your phone when your clothes are left out on the li",
"Bedtime Bench: A bench at the foot of the bed that feels when you have fallen asleep and then turns off t",
"Desk Hush Badge: A small office badge that senses when you are deep in focus and tells the team's chat to h",
"Choice Helper Line: A phone service where a trained helper and a small on-phone computer program sort out a ha",
"Street Ride Board: A weatherproof screen at the end of a street or building lobby that shows which neighbors ",
"Wall Whisper Panel: A thin, paint-over wall panel that listens for the tiny sounds of a hidden leak, squeak, o",
"Receipt Ring: A light ring you wear on your wrist or hang on your bag strap that quietly checks your sho",
"Clinic Trip Tag: A small weatherproof tag for your bag or coat that, once you say yes to a booked health vi",
"Mix-Up Mender: A phone app that notices when a group chat has two plans clashing, like two different pick",
"Pawsweep Bot: A small, flat robot the size of a dinner plate that rolls along the floor by the pet's bow",
"Shelf Spot Scout: A small clip-on camera for a classroom, shop or office supply cupboard that spots which th",
"Practice Sitter: A phone app that pretends to be your new pet sitter or babysitter, does a pretend day from",
"Put-Back: A phone app that watches you take something apart, and then shows you how to put it back t",
"Tuck: A tabletop tray that catches clutter and slides out of sight with one push.",
"Warm Spot: A phone app that looks at a shower knob you do not know, and shows you where other people "
]
};
const AREAS=['Cleaning and tidying','Cooking and eating','Deciding things','Family and pets','Getting around','Health appointments','Home repairs','Laundry and clothes','Learning and hobbies','Messages and people','Money and bills','Mornings and sleep','Shopping and errands','Work and admin'];
const num=x=>Math.max(-60,Math.min(300,Number(x)||0)),str=(v,n)=>String(v??'').trim().slice(0,n);
const RULES='Write for an 8-year-old: short sentences, everyday words, no brand names, no invented facts or numbers.';
const inventPrompt=(up,area,tabu)=>`You are Plug, an inventor spirit. Spark gave you a way of thinking called "${up.name}": ${up.idea}

Use that way of thinking to invent ONE new piece of software that takes effort out of daily life, in this part of life: ${area}.
Rules: software only (an app, a website, an AI helper or a browser add-on, on devices people already own), never a new gadget. It is only possible thanks to technology of the last few years, and really works today. Useful before strange. It asks before it spends money, sends a message or shares anything private. Not a plain list, reminder, timer, tracker or chat window. Pick a small, real annoyance nobody has fixed, not the first thing that comes to mind.
It must be clearly different from all of these:
${tabu}

${RULES}
Answer only with JSON:
{"name":"one to three words","pitch":"one or two sentences: what it is and what it does","save":"one sentence: the effort it takes away","spark":"one or two sentences in Spark's voice: what the way of thinking helped to see","plug":"one or two sentences in Plug's voice: what I made from it","how":"two or three sentences on how it works","catch":"one or two honest sentences on its weak point or danger","tags":["three to five hashtag words, no #"],"clue":"a playful question that starts with What if and hints at the invention without giving it away, at most 12 words","right":"what the invention does, at most 8 words, starting with It","wrong":["two other fun things it could have been, same style and length"]}`;
// Spark's loop: take a way of thinking, upgrade it, see how its invention did, and build the next upgrade on the winners.
const grade=w=>w.runs?.length?w.runs.reduce((t,x)=>t+x.score,0)/w.runs.length:5;
// Usually climb from one of the best three. One time in four, leap from anywhere, so Spark never gets stuck on one trick.
const choose=(ways,roll=Math.random)=>{const leap=roll()<.25,best=[...ways].sort((a,b)=>grade(b)-grade(a)||(b.level||0)-(a.level||0)).slice(0,leap?ways.length:3);return{way:best[Math.floor(roll()*best.length)],leap}};
// An idea that could not be checked counts as middling: no proof either way.
const scoreOf=(rival,useful)=>{const u=Number.isFinite(useful)?Math.max(0,Math.min(10,useful)):5,n=!rival?5:rival.found?10-Math.max(0,Math.min(10,rival.same)):8;return(u+n)/2};
const upgradePrompt=(way,leap,clue,names)=>`You are Spark, a spirit who finds new ways to think. You never stop improving: every way of thinking is a step up from an older one.

The way to upgrade is "${way.name}": ${way.idea}
${way.runs?.length?`What it led to so far (score out of 10 for useful and new):\n${way.runs.map(x=>`- ${x.score.toFixed(1)}: ${x.name}. ${x.pitch}${x.near?` Closest real product: ${x.near}.`:''}`).join('\n')}`:'It has not been tried yet.'}
${clue?`A clue you left yourself last time: ${clue}`:''}

First find its biggest weakness: why would it lead to dull ideas, or ideas somebody already made? Then make a better way of thinking that fixes it. ${leap?'This time take a big leap: keep only the one best part and change everything else.':'Follow the clue if it helps.'}
Rules: it must help somebody notice a real annoyance or a new possibility that others miss, in any part of life. It is a way to look and think, not an invention and not a way to test one. Do not just add a step: swap, flip or cut something. One or two sentences, at most 45 words.
It must be clearly different from these: ${names.join('; ')}.

Write for an 8-year-old: short sentences, everyday words, no brand names, no invented facts or numbers.
Answer only with JSON: {"weak":"one short sentence: what was weak about the old way","name":"two to four words","idea":"the better way of thinking, as instructions","better":"one short sentence in Spark's voice: what I changed and why","next":"one short sentence: what to explore in the next upgrade, something you have not tried"}`;
const cleanWay=(v,names)=>{if(!v||!['weak','name','idea','better','next'].every(k=>typeof v[k]==='string'&&v[k].trim()))return null;
 const w={name:str(v.name,40),idea:str(v.idea,400),weak:str(v.weak,200),better:str(v.better,200),next:str(v.next,200)};return names.some(n=>n.toLowerCase()===w.name.toLowerCase())?null:w};
const checkPrompt=p=>`Search the web for the real product that is closest to this invention. Be a strict detective.\n\n${JSON.stringify({name:p.name,pitch:p.pitch,how:p.how})}\n\nOnly name a product and address you really found in the search. "same" is 0 to 10: 10 means it already does the same job in the same way. "useful" is 0 to 10, scored like a sceptical critic: would people really need our invention often? Most ideas deserve 4 to 6. ${RULES.replace('no brand names, ','')}\nAnswer only with JSON: {"found":true,"name":"the product","url":"https://...","same":4,"useful":5,"diff":"one or two sentences: what that product does, and what is different about ours"} or {"found":false,"useful":5} if nothing close turned up.`;
const drawPrompt=p=>`Draw this app as a moving film of exactly 4 pictures, seen in FIRST PERSON, through the eyes of the person using it: the annoying moment, what you do in the app, how it helps, the happy end.\n\n${JSON.stringify({name:p.name,pitch:p.pitch,how:p.how,catch:p.catch})}\n\nNever draw the person using it: you only see what they see, and their own hands. Each picture has a "world": what is in front of your eyes, 240 wide and 160 high. Pictures 2 and 3 also have a "screen": the app on the phone you hold, 100 wide and 140 high. Pictures 1 and 4 have no screen, unless the idea needs it. The phone, the hand holding it and the tapping finger are drawn for you, so never draw a phone.
The world has 4 to 14 shapes. Later shapes are on top. Start with a ground or a table that reaches the bottom: "rect 0 108 240 52 0 sand". Near things are big and low, far things are small and high. With a screen, the phone covers x 46 to 184, so put world things only at x 0 to 44 or 190 to 240. The screen has 4 to 14 shapes: big, simple buttons, pictures and words that show this app really working. Shape words:
rect x y w h radius colour | circle x y r colour | sun x y r colour (a sun with rays) | car x y width colour (a sedan seen from the side, with its roof, windows and wheels; x is its middle, y is the road under its wheels, width 50 to 120; it faces right, or add the word left, like "car 70 130 90 sky left") | line x1 y1 x2 y2 thickness colour | arrow x1 y1 x2 y2 colour | poly colour x,y x,y x,y | text x y size words (x is the middle of the words; at most 12 letters; on the screen size 11 to 16, and at most 9 letters on a button) | who helper x y size (world only: somebody you look at, x y is the middle, size 48 to 60) | hand left x y, hand right x y (world only, never with a screen: your own hand holding something, x y is on the left edge of the thing for the left hand and on its right edge for the right hand, y 70 to 120, drawn after the thing it holds; add the word reach, like "hand right 124 66 reach", for an open hand that reaches or points, x y is then its fingertip)
Colours: ink, sky, hot, white, grey, green, sand, gold, pale. hot is for the invention only. Draw every car with the word car, never out of rects and circles. Draw every sun with the word sun, never as a circle, and always gold, like "sun 206 32 15 gold". The world's background is pale blue, the screen's is white.
Helpers, at most one in a picture: dreamer, builder, breezy, cop, contrarian, guardian (only for safety or permission).
Movement, written after a shape, times in seconds from 0 to 5: "@from dx dy t0 t1" slides in from an offset, "@to dx dy t0 t1" slides away by an offset, "@show t" appears, "@hide t" disappears. In every picture give 2 to 6 shapes a movement, so it acts out its sentence. A hand gets the same movement as the thing it holds. Never move the ground. On a screen, things appear after the tap that causes them.
"tap" is where your finger taps the screen: [x, y, time], 0 to 2 taps, time 2 to 4, always on a button or thing you drew.
Make each thing big and easy to recognise. Every rect, circle, poly, sun and arrow gets a dark outline by itself, so draw each part as one whole shape, never as pieces of the same colour side by side. Nothing may overlap by accident. The words under a picture are one sentence of at most 60 characters, said to "you". ${RULES}
Answer only with JSON: {"frames":[{"cap":"one sentence","world":["rect 0 108 240 52 0 sand","..."]},{"cap":"one sentence","world":["..."],"screen":["..."],"tap":[[50,110,2]]}]}`;

const duelPrompt=(p,v)=>`Draw two small moving pictures that show the difference between a real product and our new invention.

Real product: ${v.name}. Our invention: ${p.name}: ${p.pitch}
The difference: ${v.diff}

"them" shows what the real product does. "ours" shows the one thing ours does that the other does not. Each picture is 240 wide and 160 high, made of 6 to 14 shapes, later ones on top. Start each with "rect 0 128 240 32 0 sand". Shape words:
rect x y w h radius colour | circle x y r colour | sun x y r colour (a sun with rays) | car x y width colour (a sedan seen from the side, with its roof, windows and wheels; x is its middle, y is the road under its wheels, width 50 to 120; it faces right, or add the word left, like "car 70 130 90 sky left") | line x1 y1 x2 y2 thickness colour | arrow x1 y1 x2 y2 colour | poly colour x,y x,y x,y | text x y size words (x is the middle; at most 12 letters; size 14 to 22) | who helper x y size
Colours: ink, sky, hot, white, grey, green, sand, gold. Use hot only in "ours". Draw every car with the word car, never out of rects and circles. Draw every sun with the word sun, never as a circle, and gold (yellow), like "sun 206 32 15 gold", unless the idea itself needs another colour, such as a red sunset. A phone is "rect 60 30 50 90 8 ink" with "rect 65 38 40 72 4 white" on it.
Helpers (dreamer, builder, breezy, cop, contrarian): at most one a picture, size 40 to 48, x between 32 and 208.
Movement, written after a shape, times in seconds from 0 to 4: "@from dx dy t0 t1" slides in from an offset, "@to dx dy t0 t1" slides away by an offset, "@show t" appears, "@hide t" disappears. Give 2 to 5 shapes a movement, so the picture tells what happens. Example: "circle 120 60 12 hot @from -80 0 0.5 2".
Every rect, circle, poly, sun and arrow gets a dark outline by itself, so draw each part as one whole shape, never as pieces of the same colour side by side. Nothing may overlap by accident. No brand names in the pictures. ${RULES}
Answer only with JSON: {"them":["rect 0 128 240 32 0 sand","..."],"ours":["rect 0 128 240 32 0 sand","..."]}`;
const cleanDuel=v=>{const f=k=>Array.isArray(v?.[k])&&v[k].length>2?shine(neat(v[k].slice(0,20).map(x=>str(x,160)),false,true)):null,a=f('them'),b=f('ours');return a&&b?{them:a,ours:b}:null};
// A sun always has rays. A gold ball up in a corner of the sky is a sun too, even if it was drawn as a plain circle.
const shine=S=>S.map(s=>{const m=/^\s*circle (-?[\d.]+) (-?[\d.]+) ([\d.]+) gold\b/.exec(s);return m&&m[2]<=45&&m[3]>=10&&m[3]<=24&&(m[1]>=165||m[1]<=75)?s.replace('circle','sun'):s});
// Cars used to be put together from boxes and circles. In an idea about cars, two wheels under a body become a real sedan.
const ABOUT=/\b(cars?|sedan|driv(e|es|er|ing)|park(ed|ing)|traffic)\b/i,OTHER=/\b(trucks?|bus|buses|trains?|strollers?|carts?|wagons?|bikes?|bicycles?|scooters?|skateboards?|vans?|tractors?|trailers?)\b/i;
const sedan=(S,words)=>{if(!ABOUT.test(words)||OTHER.test(words))return S;let out=[...S];
 const read=s=>{const i=s.indexOf('@'),a=(i<0?s:s.slice(0,i)).trim().split(/\s+/),n=a.map(Number),mv=i<0?'':s.slice(i).trim();
  if(a[0]==='rect')return{k:'rect',L:n[1],T:n[2],R:n[1]+n[3],B:n[2]+n[4],c:a[6],mv};if(a[0]==='circle')return{k:'circle',x:n[1],y:n[2],r:n[3],L:n[1]-n[3],T:n[2]-n[3],R:n[1]+n[3],B:n[2]+n[3],c:a[4],mv};
  if(a[0]==='line')return{k:'line',L:Math.min(n[1],n[3]),R:Math.max(n[1],n[3]),T:Math.min(n[2],n[4]),B:Math.max(n[2],n[4]),mv};
  if(a[0]==='poly'){const p=a.slice(2).map(q=>q.split(',').map(Number)),X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return{k:'poly',L:Math.min(...X),R:Math.max(...X),T:Math.min(...Y),B:Math.max(...Y),c:a[1],mv}}return{k:'',mv}};
 for(let go=0;go<4;go++){const P=out.map(read);let hit=null;
  for(let i=0;i<P.length&&!hit;i++)for(let j=i+1;j<P.length&&!hit;j++){const a=P[i],b=P[j],gap=Math.abs(a.x-b.x);
   if(a.k!=='circle'||b.k!=='circle'||a.mv!==b.mv||Math.abs(a.r-b.r)>1||Math.abs(a.y-b.y)>2||a.r<3||a.r>18||gap<a.r*2.5||gap>a.r*12||!/^(ink|grey)$/.test(a.c)||a.c!==b.c)continue;
   const l=Math.min(a.x,b.x),r=Math.max(a.x,b.x),body=P.findIndex(q=>q.k==='rect'&&q.mv===a.mv&&q.L<=l&&q.R>=r&&q.R-q.L<gap*2.6&&Math.abs(q.B-a.y)<=a.r+2&&q.B-q.T<gap);if(body>=0)hit={i,j,body}}
  if(!hit)break;
  const a=P[hit.i],q=P[hit.body],w=q.R-q.L,first=Math.min(hit.i,hit.body)-3,left=/@from (?!-)[1-9]/.test(a.mv)||/@to -/.test(a.mv);
  const gone=P.map((p,n)=>n===hit.i||n===hit.j||n===hit.body||p.k&&p.mv===a.mv&&n>=first&&p.L>=q.L-4&&p.R<=q.R+4&&p.T>=q.T-w*.45&&p.B<=a.y+a.r+2);
  const at=Math.min(hit.i,hit.j,hit.body),car=`car ${((q.L+q.R)/2).toFixed(1)} ${(a.y+a.r).toFixed(1)} ${w.toFixed(1)} ${q.c}${left?' left':''}${a.mv?' '+a.mv:''}`;
  out=out.flatMap((s,n)=>n===at?[car]:gone[n]?[]:[s])}
 return out};
const okIdea=v=>v&&['name','pitch','save','spark','plug','how','catch'].every(k=>typeof v[k]==='string'&&v[k].trim());
// Four first-person pictures, and the app has to be on the phone in at least one of them.
const cleanFrames=v=>{const list=(a,W,H)=>neat(a.slice(0,24).map(x=>str(x,160)),false,true,W,H),f=(v?.frames||[]).filter(x=>x&&typeof x.cap==='string'&&Array.isArray(x.world)&&x.world.length>1).slice(0,4).map(x=>{const o={cap:str(x.cap,90),world:shine(list(x.world,240,160))};
 if(Array.isArray(x.screen)&&x.screen.length>1){o.screen=list(x.screen.filter(s=>!/^\s*(who|hand)\b/.test(s)),100,140);o.world=o.world.filter(s=>!s.startsWith('hand'));
  o.tap=(Array.isArray(x.tap)?x.tap:[]).filter(t=>Array.isArray(t)&&t.length>2&&t.every(n=>Number.isFinite(Number(n)))).slice(0,3).map(t=>[Math.max(4,Math.min(96,+t[0])),Math.max(4,Math.min(136,+t[1])),Math.max(1.5,Math.min(5,+t[2]))]).sort((a,b)=>a[2]-b[2])}
 return o});return f.length===4&&f.some(x=>x.screen)?f:null};

const neat=(shapes,starts,moves,W=240,H=160)=>{const out=[],solid=[];let last=null;
 const label=b=>[`rect ${(b.L-5).toFixed(1)} ${(b.T-3).toFixed(1)} ${(b.R-b.L+10).toFixed(1)} ${(b.B-b.T+6).toFixed(1)} 6 ink`,`rect ${(b.L-3.5).toFixed(1)} ${(b.T-1.5).toFixed(1)} ${(b.R-b.L+7).toFixed(1)} ${(b.B-b.T+3).toFixed(1)} 5 white`];
 for(const raw of shapes){const s=String(raw).split('@')[0].trim(),a=s.split(/\s+/),k=a[0],i=String(raw).indexOf('@'),mv=moves&&i>0?' '+String(raw).slice(i):'';
  if(k==='rect'){const[x,y,w,h]=a.slice(1,5).map(num);if(w<W*.83)solid.push({x,y,w,h,c:a[6]});out.push(s+mv)}
  else if(k==='circle'){const[x,y,q]=a.slice(1,4).map(num);solid.push({x:x-q,y:y-q,w:2*q,h:2*q,c:a[4],round:true});out.push(s+mv)}
  else if(k==='car'){const[x,y,w]=a.slice(1,4).map(num);solid.push({x:x-w/2,y:y-w*.44,w,h:w*.44,c:a[4]});out.push(s+mv)}
  else if(k==='who'){const z=Math.max(24,Math.min(60,num(a[4])||36)),m=z*(a[1]==='breezy'?.74:.62),x=Math.max(m,Math.min(W-m,num(a[2]))),y=Math.max(z*.6,Math.min(H-2-z*.5,num(a[3])));out.push(`who ${a[1]} ${x} ${y} ${z}`+mv)}
  else if(k==='text'){const words=a.slice(4).join(' ').slice(0,24);let z=Math.max(11,Math.min(24,num(a[3])||12));if(words.length*z*.58>W-12)z=Math.max(W<240?8:11,(W-12)/(words.length*.58));
   // Words on a phone button shrink to fit the button.
   if(W<240){const tx=num(a[1]),ty=num(a[2])-z*.35,b=solid.filter(b=>!b.round&&tx>=b.x&&tx<=b.x+b.w&&ty>=b.y&&ty<=b.y+b.h).pop();if(b&&words.length*z*.58>b.w-4)z=Math.max(8,(b.w-4)/(words.length*.58))}
   const w=words.length*z*.58;let x=num(a[1])+(starts?w/2:0),y=Math.max(z,Math.min(H-6,num(a[2])));
   const mid=y-z*.35,home=solid.filter(b=>x>=b.x-2&&x<=b.x+b.w+2&&mid>=b.y&&mid<=b.y+b.h).pop();
   if(home){x=home.x+home.w/2;if(home.round&&w<home.w)y=home.y+home.h/2+z*.35}
   // A second line right under the first one belongs to it: same middle, same label.
   const line=last&&last.raw===a[1]&&y>last.y&&y-last.y<z*1.7?last:null;if(line)x=line.x;
   x=Math.max(w/2+5,Math.min(W-5-w/2,x));
   const L=x-w/2,T=y-z*.85,B=y+z*.25,touch=solid.filter(b=>L<b.x+b.w&&L+w>b.x&&T<b.y+b.h&&B>b.y),top=touch[touch.length-1];
   const cross=!!top&&(top.c==='ink'||L<top.x||L+w>top.x+top.w||T<top.y||B>top.y+top.h),b=line?{L:Math.min(line.b.L,L),R:Math.max(line.b.R,L+w),T:line.b.T,B}:{L,R:L+w,T,B};
   const has=cross||!!line?.has,at=line?line.at:out.length;
   if(has){if(line?.has)out.splice(at,2);out.splice(at,0,...label(b).map(q=>q+mv))}
   out.push(`text ${x.toFixed(1)} ${y.toFixed(1)} ${z.toFixed(1)} ${words}`+mv);last={raw:a[1],x,y,b,has,at};continue}
  else out.push(s+mv);last=null}
 return out};

window.MAKER={K,AREAS,grade,choose,scoreOf,upgradePrompt,cleanWay,inventPrompt,checkPrompt,drawPrompt,duelPrompt,cleanDuel,okIdea,cleanFrames,neat,shine,sedan,str};}
