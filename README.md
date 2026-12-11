# Path of Exile 2 1.0 — Duelist Cyclone build

A blood Cyclone Duelist (Master-at-Arms) for Path of Exile 2 1.0.0, planned act by act. Russian only.
Each act tab shows which uncut gems the campaign guarantees, what to cut from them, supports in socket order,
the passive route, gear and the rotation. Hover a gem, item or passive to see its card.

The build can be imported into the game: `cyclone-duelist.build` goes to
`Documents\My Games\Path of Exile 2\BuildPlanner` on Windows.

## Files

| File | What it is |
| --- | --- |
| `index.html` | the page: layout, styles, drawing code |
| `acts.js` | the plan itself, edit this one |
| `gear.js` | item cards for the gear doll: bases, requirements, mods by priority |
| `tree.js` | passive route and node positions |
| `cards.json` | hover cards |
| `cyclone-duelist.build` | in-game Build Planner file (GGG format, version 1) |
| `img/` | gem and item icons |

`cyclone-duelist.build` is a separate file: after changing gems, supports or gear, change it too.

## Run it

Static site, no build step.

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / root.
- **Locally:** open `index.html`. Hover cards for gems need a local server: `python3 -m http.server`.

## Sources

Quest rewards and gems: [poe2db.tw](https://poe2db.tw/us/) (CC BY-NC-SA 3.0). Secrets and bosses: Maxroll campaign guides.
Ideas checked against the Ronarray and FGKorbyn21 guides on Mobalytics.
Passive tree: [GGG tree export](https://github.com/grindinggear/poe2-skilltree-export).
Game text and icons © Grinding Gear Games. Fan project, not affiliated with Grinding Gear Games.
