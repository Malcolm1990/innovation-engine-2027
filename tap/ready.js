// Six inventions Plug made on December 30, 2026. The app shows these when Claude can't be asked.
window.READY=[
{
"id": "pdaily20261230a",
"name": "Date Domino",
"pitch": "An AI helper for when a date changes. You tell it once, and it finds every email, note and calendar that still says the old day.",
"save": "You change a date once, not in ten places.",
"spark": "I let the old note on the fridge tell its story. It said, 'Nobody told me the day changed!' The person fixed one place and forgot the rest.",
"plug": "So I built a helper that goes to every old note and asks what day it says. It lines them up like dominoes. You tip each one with a yes.",
"how": "You connect the places you want it to look in. You say, 'The party is on Sunday now.' It hunts for the old day in all of them, even when it is written in a different way. Then it shows each old line next to a new one, and writes a short message for each person who was told the old day. Nothing changes and nothing is sent until you tap yes.",
"catch": "It can only look in places you let it see. It will miss things you said out loud, on paper, or in an app it cannot open. It can also mix up two plans on the same day.",
"tags": [
"ideas",
"calendar",
"apps"
],
"area": "Work and admin",
"method": "Safe Door Stories",
"rival": {
"found": true,
"name": "Rearrange your whole week (a ready-made AI request)",
"url": "https://thesolocreators.com/prompts/rearrange-icloud-calendar-when-plans-change/",
"same": 5,
"diff": "It is a text you paste into an AI. It moves the events in your calendar and finds the booking email for each one. Ours starts from one changed date, and hunts for every place that still says the old one, like notes and messages you already sent."
},
"clue": "What if your old notes knew the plan had changed?",
"right": "It finds every old date and fixes it",
"wrong": [
"It writes new notes for you",
"It reads your notes out loud"
],
"view": {
"frames": [
{
"cap": "The party moves to Sunday. Who still thinks it is Saturday?",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 16 34 62 66 8 white",
"rect 16 34 62 18 8 sky",
"text 47 84 20 Sat",
"arrow 84 68 114 68 ink @show 1",
"rect 120 34 62 66 8 white @from 0 -60 1 3",
"rect 120 34 62 18 8 green @from 0 -60 1 3",
"text 151 84 20 Sun @show 3",
"who breezy 212 94 42"
]
},
{
"cap": "Tell it once. It hunts for every old date.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 16 78 48 8 hot @show 1",
"rect 100 16 78 48 8 hot @show 3",
"rect 14 72 78 48 8 hot @show 5",
"rect 100 72 78 48 8 hot @show 7",
"rect 18 20 70 40 5 white",
"rect 104 20 70 40 5 white",
"rect 18 76 70 40 5 white",
"rect 104 76 70 40 5 white",
"text 53 45 13 Email: Sat",
"text 139 45 13 Note: Sat",
"text 53 101 13 Cake: Sat",
"text 139 101 13 Text: Sat",
"who cop 211 92 42"
]
},
{
"cap": "It shows each fix side by side. You tap yes or no.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 16 20 152 100 12 ink",
"rect 23 27 138 86 6 white",
"text 54 60 20 Sat",
"line 36 54 72 54 4 hot @show 1",
"arrow 80 54 106 54 hot @show 2",
"text 130 60 20 Sun @show 3",
"rect 34 78 52 24 8 green @show 4",
"text 60 95 15 Yes @show 4",
"rect 98 78 52 24 8 grey @show 4",
"text 124 95 15 No @show 4",
"who guardian 206 90 44"
]
},
{
"cap": "All fixed! Nobody turns up on the wrong day.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 66 10 108 32 8 hot @from 0 -45 0 2",
"text 120 32 18 Sunday! @show 2",
"who dreamer 52 90 46 @from -60 0 1 4",
"rect 100 96 40 28 4 white",
"rect 100 96 40 8 3 green",
"line 120 94 120 82 4 ink",
"circle 120 76 5 sky",
"who breezy 188 90 46 @from 60 0 1 4"
]
}
]
},
"born": 1798651918205,
"status": "new",
"early": true,
"duel": {
"them": [
"rect 0 128 240 32 0 sand",
"rect 26 40 48 44 5 white",
"text 50 68 18 Sat @hide 1.4",
"text 50 68 18 Sun @show 1.6",
"rect 96 40 48 44 5 white",
"text 120 68 18 Sat",
"rect 166 40 48 44 5 white",
"text 190 68 18 Sat",
"text 120 112 20 ? @show 2.4",
"text 190 112 20 ? @show 2.8"
],
"ours": [
"rect 0 128 240 32 0 sand",
"rect 26 40 48 44 5 white",
"text 50 68 18 Sat @hide 1.0",
"text 50 68 18 Sun @show 1.2",
"rect 96 40 48 44 5 white",
"text 120 68 18 Sat @hide 1.9",
"text 120 68 18 Sun @show 2.1",
"rect 166 40 48 44 5 white",
"text 190 68 18 Sat @hide 2.8",
"text 190 68 18 Sun @show 3.0",
"circle 190 104 11 hot @from -140 0 0.6 2.8"
]
}
},
{
"id": "pdaily20261230b",
"name": "Whose Shirt",
"pitch": "A phone app that knows whose clothes are whose. Hold up a clean shirt, and it says the name out loud.",
"save": "No more hunting for tiny labels.",
"spark": "I told the story as the shirt. It said, 'I know who wears me. Nobody asks me!' The person was busy hunting for a tiny label.",
"plug": "So I let the phone ask the shirt. It learns each one once, and then it says the name. Your hands never have to stop.",
"how": "The first time, you show the app each piece and say a name. It keeps a small picture on your phone. Next time you hold something up, it finds the closest picture and says that name. When it is not sure, it says 'Not sure', and you tell it the answer. So you can sort with both hands full.",
"catch": "Two shirts that are exactly the same will fool it. New clothes and hand-me-downs must be shown again. The first round takes some time.",
"tags": [
"ideas",
"laundry",
"family"
],
"area": "Laundry and clothes",
"method": "Tell It Twice",
"rival": {
"found": true,
"name": "Pairly",
"url": "https://devpost.com/software/pairly",
"same": 4,
"diff": "It looks at one photo of clean socks and shows which two belong together. Sorting by person is only on its wish list. Ours tells you who owns a shirt, a sock or a pair of pants, and says it out loud while your hands are busy."
},
"clue": "What if a clean shirt could say whose it is?",
"right": "It says the owner’s name out loud",
"wrong": [
"It folds the shirt for you",
"It tells you what to wear"
],
"view": {
"frames": [
{
"cap": "Three blue shirts. Whose is whose?",
"shapes": [
"rect 0 128 240 32 0 sand",
"poly sky 29,54 43,54 57,64 50,73 46,69 46,91 26,91 26,69 22,73 15,64",
"poly sky 85,46 103,46 120,58 112,70 107,65 107,92 81,92 81,65 76,70 68,58",
"poly sky 144,40 164,40 184,54 175,68 169,62 169,93 139,93 139,62 133,68 124,54",
"text 36 40 20 ?",
"text 94 34 20 ?",
"text 154 28 20 ?",
"who breezy 212 92 42"
]
},
{
"cap": "Show each one to the app once, and say a name.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 22 22 64 98 9 ink",
"rect 28 30 52 80 4 hot",
"poly white 46,48 62,48 76,58 69,68 65,64 65,87 43,87 43,64 39,68 32,58",
"arrow 130 80 94 80 ink @show 1",
"poly sky 152,56 168,56 183,67 176,78 172,73 172,97 148,97 148,73 144,78 137,67",
"rect 124 12 66 28 8 white @show 3",
"poly white 172,38 186,38 198,54 @show 3",
"text 157 32 16 Sam's @show 3",
"who breezy 217 92 38"
]
},
{
"cap": "Next time, hold it up. It says the name out loud!",
"shapes": [
"rect 0 128 240 32 0 sand",
"poly sky 36,50 56,50 75,63 66,76 60,71 60,101 32,101 32,71 26,76 17,63",
"rect 106 40 50 82 8 ink",
"rect 112 48 38 62 4 hot",
"line 92 64 100 60 4 hot @show 1",
"line 90 78 100 78 4 hot @show 1",
"rect 92 6 80 28 8 white @show 2",
"poly white 120,32 138,32 130,42 @show 2",
"text 132 26 18 Sam! @show 2",
"who dreamer 208 90 44"
]
},
{
"cap": "Three neat piles, and no more label hunting.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 18 104 46 12 4 sky @from 0 -80 0 2",
"rect 18 116 46 12 4 green @from 0 -80 0 1",
"rect 78 104 46 12 4 white @from 0 -80 2 4",
"rect 78 116 46 12 4 sky @from 0 -80 1 3",
"rect 138 104 46 12 4 grey @from 0 -80 4 6",
"rect 138 116 46 12 4 sky @from 0 -80 3 5",
"text 41 148 16 Sam",
"text 101 148 16 Mia",
"text 161 148 16 Dad",
"rect 72 44 58 30 8 hot",
"text 101 64 15 Done!",
"who breezy 214 90 40"
]
}
]
},
"born": 1798651918206,
"status": "new",
"early": true,
"duel": {
"them": [
"rect 0 128 240 32 0 sand",
"poly grey 92,46 112,46 112,84 130,96 124,108 92,96 @from -46 0 0.6 2",
"poly grey 168,46 148,46 148,84 130,96 136,108 168,96 @from 46 0 0.6 2",
"text 130 32 18 Pair! @show 2.3"
],
"ours": [
"rect 0 128 240 32 0 sand",
"poly sky 78,52 94,44 110,52 126,44 142,52 134,72 124,66 124,108 96,108 96,66 86,72 @from 0 60 0.3 1.2",
"rect 168 30 50 90 8 ink",
"rect 173 38 40 72 4 white",
"rect 173 38 40 72 4 hot @show 1.6",
"text 110 30 20 Sam’s! @show 2.1",
"arrow 162 74 146 74 hot @show 1.6"
]
}
},
{
"id": "pdaily20261230c",
"name": "Toast Map",
"pitch": "A phone app that looks at one tray of toast, finds the spots where your oven is too hot, and then changes every recipe to fit your oven.",
"save": "No more cakes with one burnt side.",
"spark": "I did the steps the wrong way round. Everybody bakes the cake first and finds the burnt side last. What if you burn something cheap first?",
"plug": "So I start with toast. One tray shows how your oven behaves. Then the app fixes the recipe before the cake goes in.",
"how": "You bake bread slices side by side for a few minutes, with a grown-up. The brown and pale slices show the hot and cool spots. The app turns the photo into a map of your oven. When you give it a recipe, it suggests a new time, the best spot, and when to turn the tray. After each bake, you say if it was too dark or too pale, and it gets closer.",
"catch": "Toast shows hot spots, but it does not tell you the exact heat. Bread and light are different in each kitchen, so the first tips are only a guess.",
"tags": [
"ideas",
"baking",
"apps"
],
"area": "Cooking and eating",
"method": "Wrong Way Round",
"rival": {
"found": true,
"name": "BakeWay",
"url": "https://apps.apple.com/us/app/id6760693795",
"same": 4,
"diff": "When a bake goes wrong, you take a photo and it helps you see what happened. Ours looks at your oven before you bake. It uses one tray of toast to change the time in every recipe."
},
"clue": "What if a tray of toast could teach you about your oven?",
"right": "It finds the hot spots in your oven",
"wrong": [
"It picks the best bread",
"It tells you when to eat"
],
"view": {
"frames": [
{
"cap": "Your cake burns on one side. Is it the recipe?",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 28 14 128 110 10 grey",
"circle 52 28 6 ink",
"circle 74 28 6 ink",
"rect 40 42 104 70 6 white",
"rect 60 76 32 30 4 sand",
"rect 92 76 32 30 4 ink",
"line 52 110 132 110 5 grey",
"line 108 68 108 54 4 grey @show 1",
"line 118 68 118 58 4 grey @show 2",
"who breezy 206 90 46"
]
},
{
"cap": "First, toast one tray of bread. Take a photo of it.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 24 104 92 8 grey",
"rect 22 32 26 34 6 sand",
"rect 53 32 26 34 6 sand",
"rect 84 32 26 34 6 ink",
"rect 22 74 26 34 6 white",
"rect 53 74 26 34 6 sand",
"rect 84 74 26 34 6 ink",
"rect 134 38 40 72 7 ink @from 50 0 0 2",
"rect 139 46 30 54 3 hot @from 50 0 0 2",
"who guardian 210 92 42"
]
},
{
"cap": "The toast is a map! It shows where your oven is too hot.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 18 160 104 10 ink",
"rect 22 26 48 42 5 green @show 1",
"rect 71 26 48 42 5 green @show 2",
"rect 120 26 46 42 5 hot @show 3",
"rect 22 72 48 42 5 sky @show 4",
"rect 71 72 48 42 5 green @show 5",
"rect 120 72 46 42 5 hot @show 6",
"text 143 53 14 Hot! @show 6",
"text 46 99 14 Cool @show 6",
"who cop 208 90 44"
]
},
{
"cap": "Now it fits every recipe to your own oven.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 22 92 98 8 white",
"text 60 48 16 30 min",
"line 34 42 86 42 4 hot @show 1",
"rect 24 60 72 24 7 hot @show 2",
"text 60 78 16 26 min @show 2",
"text 60 106 14 Turn it! @show 4",
"rect 120 96 52 28 5 sand @from 0 -70 4 6",
"rect 120 92 52 10 4 white @from 0 -70 4 6",
"circle 146 86 6 hot @from 0 -70 4 6",
"who breezy 210 88 44"
]
}
]
},
"born": 1798651918207,
"status": "new",
"early": true,
"duel": {
"them": [
"rect 0 128 240 32 0 sand",
"rect 40 84 70 34 8 white",
"rect 40 80 35 38 8 ink",
"text 75 66 18 Burnt @show 0.8",
"rect 160 30 50 90 8 ink @from 90 0 1.4 2.4",
"rect 165 38 40 72 4 white @from 90 0 1.4 2.4",
"text 185 78 20 ? @show 2.8"
],
"ours": [
"rect 0 128 240 32 0 sand",
"rect 26 66 34 34 6 sand",
"rect 66 66 34 34 6 ink",
"circle 83 83 24 hot @show 0.8",
"circle 83 83 18 ink @show 0.8",
"text 63 50 16 Hot spot @show 1.2",
"arrow 112 84 142 84 hot @show 1.8",
"rect 156 72 62 36 8 white @show 2.3",
"rect 156 72 62 12 6 green @show 2.3",
"text 187 58 18 Good! @show 2.8"
]
}
},
{
"id": "pdaily20261230d",
"name": "Mystery Charge",
"pitch": "A phone app that helps when you see a strange name on your card bill. It looks at your own photos and calendar from that day, and tells you what you probably bought.",
"save": "No more puzzling over a strange shop name.",
"spark": "I put two stories side by side. The bank says a strange name and a day. You say, 'I was at the zoo.' Both are true, but they never meet.",
"plug": "So I built the place where they meet. The app holds the bill next to your own day. When they match, you remember.",
"how": "You take a picture of the strange line. If you say yes, the app looks at your photos, calendar and email receipts from around that day. It puts the bank's story next to your story, and looks for a match in the day, the place and the price. Then it says how sure it is. The looking happens on your phone, and it never moves money.",
"catch": "Shops can show up on the bill days later, and with an odd name. If you took no photo and got no receipt, it may find nothing. A wrong guess could hide a thief.",
"tags": [
"ideas",
"money",
"apps"
],
"area": "Money and bills",
"method": "Two Tales Fix",
"rival": {
"found": true,
"name": "Ramp charge finder",
"url": "https://ramp.com/charge-finder",
"same": 4,
"diff": "You type in the strange name, and it looks for the shop in a big list of shops. Ours looks at your own day, like a photo or a calendar note, so it can remind you what you did there."
},
"clue": "What if your own photos could explain a strange bill?",
"right": "It matches the bill to your day",
"wrong": [
"It pays the bill for you",
"It makes a photo book"
],
"view": {
"frames": [
{
"cap": "A strange name on your card bill. What was it?",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 22 18 130 102 8 white",
"text 87 42 18 Card bill",
"line 36 52 138 52 3 grey",
"rect 34 62 106 28 6 hot",
"text 87 81 16 ZQX 4453",
"line 36 104 100 104 5 grey",
"text 170 46 28 ?",
"who breezy 206 92 46"
]
},
{
"cap": "You say yes, so it looks at your own day.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 32 52 66 7 white @from 0 70 0 1",
"circle 28 50 6 hot @show 1",
"poly green 19,90 40,60 61,90 @show 1",
"rect 74 32 52 66 7 white @from 0 70 1 2",
"rect 74 32 52 16 7 sky @from 0 70 1 2",
"text 100 80 22 5 @show 2",
"rect 134 32 52 66 7 white @from 0 70 2 3",
"line 144 50 176 50 4 grey @show 3",
"line 144 64 176 64 4 grey @show 3",
"line 144 78 164 78 4 grey @show 3",
"text 40 116 12 Photo",
"text 100 116 12 Calendar",
"text 160 116 12 Receipt",
"who guardian 214 90 38"
]
},
{
"cap": "It puts the two stories side by side. They match!",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 20 88 70 8 white",
"text 58 48 16 ZQX 4453",
"text 58 74 16 May 5",
"rect 138 20 88 70 8 white @from 60 0 0 2",
"text 182 48 16 Zoo photo @show 2",
"text 182 74 16 May 5 @show 2",
"line 102 68 138 68 6 hot @show 3",
"circle 120 68 9 hot @show 3",
"rect 62 98 116 26 8 hot @show 5",
"text 120 116 16 Ice cream? @show 5"
]
},
{
"cap": "Ice cream at the zoo! Still not sure? Call your bank.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 20 24 56 98 9 ink",
"rect 26 32 44 80 4 white",
"line 36 74 46 84 6 hot @show 1",
"line 46 84 62 60 6 hot @show 1",
"poly sand 102,74 138,74 120,122 @from 0 -80 2 4",
"circle 111 64 14 white @from 0 -80 2 4",
"circle 129 64 14 sky @from 0 -80 2 4",
"circle 120 48 13 green @from 0 -80 2 4",
"who breezy 194 90 48"
]
}
]
},
"born": 1798651918208,
"status": "new",
"early": true,
"duel": {
"them": [
"rect 0 128 240 32 0 sand",
"rect 30 44 76 28 5 white",
"text 68 63 16 QX-81 @show 0.6",
"arrow 114 58 142 58 grey @show 1.2",
"rect 152 28 60 90 5 white",
"line 162 46 202 46 5 grey @show 1.6",
"line 162 62 202 62 5 grey @show 1.9",
"line 162 78 202 78 5 grey @show 2.2",
"line 162 94 202 94 5 grey @show 2.5"
],
"ours": [
"rect 0 128 240 32 0 sand",
"rect 26 40 76 50 5 white @from -90 0 0.2 1.2",
"text 64 60 16 QX-81 @from -90 0 0.2 1.2",
"text 64 80 14 May 4 @from -90 0 0.2 1.2",
"rect 138 40 76 50 5 white @from 90 0 0.6 1.6",
"circle 176 60 12 green @from 90 0 0.6 1.6",
"text 176 85 14 Zoo day @from 90 0 0.6 1.6",
"line 102 65 138 65 7 hot @show 2.0",
"text 120 116 18 That was you! @show 2.6"
]
}
},
{
"id": "pdaily20261230e",
"name": "Left at the Oak",
"pitch": "A phone app that turns the way people really explain a road, like 'left at the big oak', into a route on a map.",
"save": "Nobody has to hunt for the address.",
"spark": "I took away the step people hate, which is finding the address. What was left was Grandpa, just talking. Every place a stranger got stuck was a missing clue.",
"plug": "So I made the app listen to him. It looks for the oak, and it asks when there are two. He never has to touch a map.",
"how": "You record the person, or paste their message. The app breaks the words into steps, and looks for each thing on the map, like a mill, a bridge or a big tree. If two places fit, it asks one short question to clear it up. It draws the route, and uses dots for any part it is not sure of.",
"catch": "The mill may be gone, and one tree looks like another. Some small roads are not on the map. It can be wrong and still look sure.",
"tags": [
"ideas",
"maps",
"family"
],
"area": "Getting around",
"method": "Gap Swap Test",
"rival": {
"found": true,
"name": "RouteTwelve",
"url": "https://hnshowcase.com/post/50789937/routetwelve-share-directions-the-way-you-would-in-person",
"same": 4,
"diff": "The person who knows the way puts pins on a map and adds notes, like which tree to look for. Ours starts from plain talking. Grandpa only has to say it, and the app looks for the places."
},
"clue": "What if ‘left at the big oak’ worked on a map?",
"right": "It turns plain talk into a route",
"wrong": [
"It plants a tree on the map",
"It counts the trees you pass"
],
"view": {
"frames": [
{
"cap": "Grandpa says how to get there. But which oak?",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 56 10 122 36 9 white @show 1",
"poly white 150,44 168,44 176,58 @show 1",
"text 117 34 16 Left at oak! @show 1",
"who breezy 44 92 44",
"text 88 66 22 ? @show 3",
"rect 114 102 8 24 2 ink",
"circle 118 96 16 green",
"who builder 192 92 46"
]
},
{
"cap": "The app turns his words into steps on a map.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 14 158 106 8 white",
"line 28 100 158 100 8 grey",
"line 94 100 94 28 8 grey",
"line 28 100 94 100 5 hot @show 1",
"line 94 100 94 34 5 hot @show 3",
"circle 28 100 7 ink",
"rect 118 64 8 24 2 ink",
"circle 122 58 16 green",
"rect 40 58 28 24 3 sand",
"poly ink 36,60 54,44 72,60",
"text 54 34 13 Mill",
"who cop 206 90 44"
]
},
{
"cap": "Two oaks! So it asks you just one question.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 40 102 8 24 2 ink",
"circle 44 96 16 green",
"rect 158 102 8 24 2 ink",
"circle 162 96 16 green",
"rect 40 14 126 40 10 hot @show 1",
"poly hot 94,52 112,52 103,66 @show 1",
"text 103 40 18 Which oak? @show 1",
"arrow 86 78 64 90 ink @show 3",
"arrow 120 78 142 90 ink @show 3",
"who breezy 210 92 40"
]
},
{
"cap": "You made it! Dots show a part it is not sure of.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 10 22 164 102 8 white",
"line 24 112 64 112 6 hot @show 1",
"line 64 112 64 60 6 hot @show 2",
"circle 78 60 3 hot @show 3",
"circle 90 60 3 hot @show 3",
"circle 102 60 3 hot @show 3",
"circle 114 60 3 hot @show 3",
"rect 34 64 8 24 2 ink",
"circle 38 58 16 green",
"poly sky 128,72 148,42 168,72",
"rect 132 72 32 28 2 sand",
"circle 24 112 7 ink",
"who breezy 204 90 48"
]
}
]
},
"born": 1798651918209,
"status": "new",
"early": true,
"duel": {
"them": [
"rect 0 128 240 32 0 sand",
"rect 40 24 160 92 6 white",
"line 56 100 180 40 4 grey",
"circle 80 88 8 ink @from 0 -80 0.4 1.1",
"circle 122 68 8 ink @from 0 -80 1.2 1.9",
"circle 164 48 8 ink @from 0 -80 2.0 2.7"
],
"ours": [
"rect 0 128 240 32 0 sand",
"who breezy 40 96 44",
"rect 60 26 96 34 10 white @show 0.4",
"text 108 48 15 Left at oak @show 0.4",
"rect 196 86 10 42 2 ink",
"circle 201 70 24 green",
"line 80 120 150 120 7 hot @show 1.4",
"line 150 120 172 100 7 hot @show 2.0",
"arrow 160 110 180 92 hot @show 2.5"
]
}
},
{
"id": "pdaily20261230f",
"name": "Stand-In",
"pitch": "A phone app for when your usual thing is sold out. Take one photo of the shelf, and it circles the closest match and says why.",
"save": "You don’t read twenty tiny labels.",
"spark": "I asked which step people hate most. It was reading twenty tiny labels. My secret guess was that people grab anything, and are sad at dinner.",
"plug": "So I made the phone read the whole shelf at once. It only has to answer one question: which one is most like yours?",
"how": "The app knows your usual things, because you showed it once or let it read a receipt. You take a photo of the full shelf. It reads the names it can see, and looks for the one most like yours in taste, size and price. It circles one, and says in a few words what is the same and what is different.",
"catch": "A photo shows only the front of a jar. It cannot be sure what is inside, so it must never promise that food is safe for an allergy.",
"tags": [
"ideas",
"shopping",
"apps"
],
"area": "Shopping and errands",
"method": "Swap, Guess, Fix",
"rival": {
"found": true,
"name": "SwapGenie",
"url": "https://swapgenie.app/blog/best-grocery-scanner-apps/",
"same": 5,
"diff": "It gives food a score and suggests other food of the same kind that fits your family. Ours is for the moment your usual jar is gone. It looks at the shelf in front of you, and picks from what is really there."
},
"clue": "What if an empty shelf still had what you need?",
"right": "It circles the closest match on the shelf",
"wrong": [
"It orders more for the shop",
"It tells you a recipe"
],
"view": {
"frames": [
{
"cap": "Your usual sauce is sold out. Now what?",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 60 164 6 2 grey",
"rect 14 116 164 6 2 grey",
"rect 24 28 22 32 5 green",
"rect 58 28 22 32 5 sky",
"rect 126 28 22 32 5 green",
"text 103 54 26 ?",
"rect 24 84 22 32 5 sky",
"rect 58 84 22 32 5 white",
"rect 92 84 22 32 5 green",
"rect 126 84 22 32 5 sand",
"who breezy 208 92 44"
]
},
{
"cap": "Take one photo of the whole shelf.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 16 164 108 12 ink",
"rect 24 24 144 92 5 white",
"rect 24 64 144 5 2 grey",
"rect 36 34 22 30 5 green",
"rect 70 34 22 30 5 sky",
"rect 134 34 22 30 5 green",
"rect 36 80 22 30 5 sky",
"rect 70 80 22 30 5 sand",
"rect 104 80 22 30 5 green",
"rect 134 80 22 30 5 sky",
"line 26 26 166 26 5 hot @to 0 86 1 6",
"who breezy 210 92 42"
]
},
{
"cap": "It circles the closest one, and tells you why.",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 14 116 164 6 2 grey",
"rect 24 82 24 34 5 sky",
"rect 144 82 24 34 5 green",
"circle 96 92 30 hot @show 2",
"circle 96 92 24 white @show 2",
"rect 84 76 24 34 5 sand",
"rect 36 12 120 34 9 white @show 4",
"poly white 88,44 104,44 96,56 @show 4",
"text 96 34 16 Tastes alike @show 4",
"who cop 208 90 44"
]
},
{
"cap": "Read the label yourself. Then go home and cook!",
"shapes": [
"rect 0 128 240 32 0 sand",
"rect 24 74 92 48 10 ink",
"line 14 86 24 86 6 ink",
"line 116 86 126 86 6 ink",
"rect 32 66 76 12 5 grey",
"line 52 54 52 40 4 grey @show 1",
"line 70 54 70 34 4 grey @show 2",
"line 88 54 88 40 4 grey @show 3",
"rect 138 88 24 34 5 sand",
"rect 141 98 18 14 2 hot",
"who breezy 202 88 48"
]
}
]
},
"born": 1798651918210,
"status": "new",
"early": true,
"duel": {
"them": [
"rect 0 128 240 32 0 sand",
"rect 70 62 24 34 5 grey",
"rect 73 55 18 8 2 ink",
"text 82 44 18 Jar",
"arrow 106 78 138 78 grey @show 0.8",
"circle 172 78 26 white @show 1.3",
"text 172 84 18 7/10 @show 1.6"
],
"ours": [
"rect 0 128 240 32 0 sand",
"rect 20 98 200 6 2 ink",
"circle 124 76 32 hot @from -90 0 0.5 2.4",
"circle 124 76 26 white @from -90 0 0.5 2.4",
"rect 32 62 24 34 5 grey",
"rect 35 55 18 8 2 ink",
"rect 72 62 24 34 5 sky",
"rect 75 55 18 8 2 ink",
"rect 112 62 24 34 5 green",
"rect 115 55 18 8 2 ink",
"rect 152 62 24 34 5 grey",
"rect 155 55 18 8 2 ink",
"rect 192 62 24 34 5 sky",
"rect 195 55 18 8 2 ink",
"text 124 34 18 This one! @show 2.7"
]
}
}
];
