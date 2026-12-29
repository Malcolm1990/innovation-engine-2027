# Lumen

*Where ideas light up.*

**We invent things that save you time and effort.** Tell Lumen what bugs you, and two spirits, Spark and Plug, invent something that takes the steps away. It started out as "Innovation engine".

- **Spark** innovates innovation. It mixes, tests and ranks "upgrades", which are new ways to think up ideas.
- **Plug** creates from Spark's upgrades. Every invention is his idea. He couldn't do it without Spark.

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
4. **Invent:** Plug uses an upgrade to invent something. Every invention is software that runs on devices people already own.
5. **Check:** a critic scores it, and a web search looks for the closest competitor.
6. **Cartoon:** the product gets a short animation and a description.

Each invention then shows three star tests (fewer steps, not in shops, near the top of the list) and a race between today's way and the new way.

The scores, stars and step counts come from Claude and web search. Nobody has measured them in real life.

## Files

- `index.html`: the page
- `why.js`: the "Why?" button
- `brawl.js`: the "Big reveal" button

There is no build step. Keep the three files in the same folder.

## Running it

Lumen was made to run as a claude.ai artifact. It uses `window.claude` for four things:

- `sample`: asks Claude
- `db`: saves upgrades and inventions
- `user`: keeps each person's work separate
- `tts`: reads things aloud

Opened anywhere else, such as GitHub Pages or Vercel, the page loads but nothing can be invented or saved. To host it elsewhere, replace those four with your own server, Claude API key and database. Keep the API key on the server, never in these files.

Saved upgrades and inventions live in the artifact's database and are not in this repository.
