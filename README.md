# Innovation engine

Two robots, one team.

- **Mista** upgrades creativity. It mixes, tests and ranks "upgrades", which are new ways to think up ideas.
- **Roboto** creates innovation. It uses the strongest upgrade to invent products that make life easier.

## How a round works

1. **Mix:** Mista combines two upgrades into a new one.
2. **Try:** the new upgrade and the current strongest one each produce an idea for the same everyday job.
3. **Judge:** a judge scores both ideas without being told which upgrade made which. Points move, and a lesson is saved.
4. **Invent:** Roboto uses the strongest upgrade to invent a product.
5. **Check:** a critic scores the product and suggests a fix. The score feeds back into the upgrade.
6. **Cartoon:** Roboto makes a short animation and a full description.

After every four new upgrades, Mista also invents a new way of making upgrades. Pressing Keep or Throw away changes the points of the upgrade behind that product.

## Running it

Everything is in `index.html`, with no build step.

The page was made to run as a claude.ai artifact. It uses `window.claude` for three things:

- `sample`: asks Claude
- `db`: saves upgrades and products
- `user`: keeps each person's work separate

Opened anywhere else, such as GitHub Pages or Vercel, the page loads but the robots cannot run and nothing is saved. To host it elsewhere, replace those three with your own server, Claude API key and database. Keep the API key on the server, never in this file.

Saved upgrades and products live in the artifact's database and are not in this repository.
