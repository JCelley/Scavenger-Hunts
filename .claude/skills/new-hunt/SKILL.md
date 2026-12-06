---
name: new-hunt
description: Create a new scavenger hunt for Cooper and Dahlia. Ask a few quick questions, write age-appropriate riddles, and produce a hunt folder ready to print. Use when the user wants to make, plan or write a hunt.
---

# New hunt

The goal is speed. The grown-up should go from idea to printing in a few minutes.

## 1. Read first (silently)
- `family/profile.md`: the kids' ages, reading levels, interests
- `LEARNINGS.md`: what has worked and what hasn't. **Follow it.** It outranks the defaults below.
- `family/places.md`: known spots, and how away-from-home places work
- The `debrief.md` files of the last 2–3 hunts in `hunts/`, if any exist

## 2. Ask, in ONE message (skip anything the user already said)
1. **Theme?** Offer 2–3 ideas, drawn from the kids' interests in the profile when there are any.
2. **Where?** Which places or rooms, plus any travel stops (park, Grandma's…). "Your pick from the places list" is a fine answer.
3. **Together or split?** Default: together, with one short split in the middle, if any.
4. **How long?** Default: about 8 stops and 30–45 minutes.
5. **Prize?** Plus anything special: a birthday, a friend joining, a password to say at the end.

Use AskUserQuestion when the answers are multiple choice. Don't ask anything the profile or learnings already answer.

## 3. Write the hunt
Create `hunts/YYYY-MM-DD-short-slug/hunt.js`, using `hunts/_example/hunt.js` as the reference for the format. Key rules:
- Each stop = `place` (where the clue leads) + `spot` (where at that place the NEXT card goes) + `clue`.
- **Never write where a card is hidden.** `print.html` works that out from the order of the stops.
- Split by giving stops `track: "cooper"` / `"dahlia"`. Rejoin with a `"both"` stop: its card is printed once for each kid automatically.
- Travel stops get a `travel` line. For public places, the `spot` must work there: taped somewhere discreet, or "grown-up hands it over". Never anything that leaves litter or needs a stranger's help.
- Optional `task` for something active to do on arrival. Include physical challenges (see the profile): box vaults, laser mazes, crawls, fitness tasks. Anything that needs building or gathering goes in the hunt's `prep` list, which prints on the setup sheet.
- Put codes in the `code` field. It prints in a boxed monospace line, separate from the clue text.
- Book codes: get a photo of the page, use one block of body text (no headings), LINE–LETTER pairs with letters only, and **decode it with a script** before saving.
- Safety: tools must fit the kid (kid scissors and pliers for Dahlia). Appliances off, unplugged or cool.
- The final stop's `place` is where the prize is.

### Writing clues
- **Together clues:** Dahlia (8) can read them herself. Rhyme and concrete words, with one twist so Cooper (11) isn't bored.
- **Dahlia solo:** short rhymes, things she can picture, one-step logic. "I'm full of… look where…"
- **Cooper solo:** anagrams, simple ciphers (shift, number→letter, reverse), riddles with a double meaning, two-step clues. Check every cipher and anagram letter by letter before saving.
- Weave the theme into each clue, and keep the intro to 2–3 sentences.
- Every clue must point to exactly one place. Avoid clues that fit several rooms.
- Use the kids' names and in-jokes from the profile when there are any.

## 4. Hand it over
- Open `print.html?hunt=<folder>` in the browser pane and check it renders without errors.
- Tell the user, in a few lines: the theme, the number of stops, any split or travel, and anything they need to buy or prepare.
- Remind them: after the hunt, run `/debrief` so the next one is better.
- New places the user mentioned that aren't in `family/places.md` yet: add them there.
