# Lumen

*Where ideas light up.*

**We invent things that save you time and effort.** Tell Lumen what bugs you. Three spirits, Spark, Plug and Play, invent something that takes the steps away and get it ready for market. It started out as "Innovation engine".

- **Spark** innovates innovation. It mixes, tests and ranks "upgrades", which are new ways to think up ideas.
- **Plug** creates from Spark's upgrades. Every invention is his idea. He couldn't do it without Spark.
- **Play** takes Plug's inventions to market. He finds a buyer, a price and a cheap test, and makes a shop page.

The three are equal partners. On the page, nothing runs until somebody asks for it. There is also a free [website](site/README.md) where anyone can try it. A separate [daily task](instagram/README.md) also makes new inventions every morning.

## Spark's little helpers

Six helpers talk over every new upgrade, then vote.

| Helper | What it asks |
|---|---|
| Dreamer | Is it wild and new? |
| Builder | Can it really be made? |
| Guardian | Is it safe, and is anybody left out? |
| Breezy | I'm the customer. Would I really use this? |
| Copy Cop | Have we seen this before? |
| Contrarian | What if the opposite is true? (The devil's advocate. He denies it, and is contrary 95% of the time. The other 5% he is serious and heartfelt.) |

Most votes wins. If at least two helpers agree on which idea is the wildest, that idea gets one extra point.

## Two views

- **Simple view** opens first: say what bugs you, press "Invent it", watch them work, then open the box.
- **Show more** opens the full page with every upgrade, every invention and all the data.

## How a round works

1. **Talk:** the helpers each bring an idea and vote.
2. **Mix:** Spark writes the winning idea up as a new upgrade.
3. **Try and judge:** the new upgrade and the current best each produce an idea for the same job. A judge scores both without being told which is which.
4. **Scoreboard:** the new upgrade gets its first ten blind tests.
5. **Invent:** Plug invents something with that same new upgrade. Every invention is software that runs on devices people already own.
6. **Check:** a critic scores it, and a web search looks for the closest competitor. Plug gets up to five tries. If every idea is too close to something that exists, he throws them all away and says so.
7. **Cartoon:** the product gets a short animation and a description.

Each invention opens with Spark's view, Plug's view and why it's different. Inventions that are too close to a real product are kept in a side list and are not shown off.

Each invention also shows three star tests (fewer steps, not in shops, near the top of the list) and a race between today's way and the new way.

The scores, stars and step counts come from Claude and web search. Nobody has measured them in real life.

## Play: from invention to business

Press "Give it to Play" on an invention. In one request to Claude, he:

1. picks a way to sell from his playbook, or invents a new one
2. argues about the price with Breezy (the buyer), Plug (the costs) and Copy Cop (what others charge)
3. writes the plan: the buyer, the price, where to find the first ten, a test, the biggest risk, and a shop page to copy

Then you ask real people and type in how many would pay. Play says go, keep asking, or stop. The test sets that number before anybody is asked.

**The playbook** is how Play gets better. Each way to sell keeps the real answers it got. When there are new answers, his next plan comes with a new way that builds on what worked. Spark and Plug read the go and stop results too.

Every price comes with its reasons: why it is fair, what it costs to run, and what the closest thing costs. Each plan also shows two other ways to get paid, a royalty or money now for a share later. They are options, not the advice.

Prices and costs are Claude's guesses. Lumen does not sell anything or take money.

## The scoreboard

It answers one question: is Spark getting better?

- Every upgrade gets the same everyday problems, ten at a time. Each problem gets one idea made with the upgrade and one made without it.
- A separate AI judge picks the better one and is never told which is which. Winning about half means the upgrade does nothing.
- Spark and its helpers read the scores before they make the next upgrade. Upgrades that win charge up and get used more, and upgrades that lose drain.
- Spark's new upgrades are compared with the first four. There is no yes or no until each side has 30 tests and the gap is too big to be luck.

The judge is AI too, so a high score does not prove that real people would want something.

## Files

- `index.html`: the page
- `why.js`: the "Why?" button
- `brawl.js`: the "Big reveal" button
- `story.js`: the stories
- `lab.js`: tests the ways of changing an idea, 100 times each
- `score.js`: the scoreboard
- `views.js`: Spark's and Plug's views of the older inventions

- `instagram/`: the daily inventions, and the pictures for Instagram
- `tap/`: Lumen Tap, the one-button version. Press the bulb, get an idea. It has its own sounds, and a small animation of how each idea differs from the closest real product

There is no build step. Keep the page's files in the same folder.

## Running it

Lumen was made to run as a claude.ai artifact. It uses `window.claude` for four things:

- `sample`: asks Claude
- `db`: saves upgrades and inventions
- `user`: keeps each person's work separate
- `tts`: reads things aloud

Opened anywhere else, such as GitHub Pages or Vercel, the page loads but nothing can be invented or saved. To host it elsewhere, replace those four with your own server, Claude API key and database. Keep the API key on the server, never in these files.

Saved upgrades and inventions live in the artifact's database and are not in this repository.
