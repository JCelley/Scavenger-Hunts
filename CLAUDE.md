# Scavenger Hunts

A tool for quickly making printable scavenger hunts for two kids, Cooper (11) and Dahlia (8). The grown-up gives a theme and places; Claude writes the riddles, instructions and layout. Most hunts happen at home, and some include travel legs (car, park, etc.).

## Workflow
- `/new-hunt` plans and writes a hunt into `hunts/YYYY-MM-DD-slug/hunt.js`.
- `/debrief` runs after a hunt: it interviews the grown-up and writes `hunts/<folder>/debrief.md`, then updates `LEARNINGS.md`, `family/profile.md` and `family/places.md`.
- Printing: open `print.html?hunt=<folder>` in a browser and press Print. It works straight from disk, with no server.

## Files
- `family/profile.md`: who the kids are and what level to write at. Read it before writing any clue.
- `family/places.md`: hiding spots, at home and away.
- `LEARNINGS.md`: rules of thumb learned from debriefs. These override the defaults in the skills.
- `hunts/_example/hunt.js`: the reference for the hunt format, with every field documented.
- `print.html`: renders the setup sheet (grown-up), mission sheet (kids) and cut-apart clue cards.

## Rules
- Where each card is hidden is **derived** from the order of the stops. Never hand-write it in hunt files.
- Check every cipher and anagram letter by letter.
- Travel stops in public places must be safe and leave no litter. Use the grown-up as the handoff when in doubt.
