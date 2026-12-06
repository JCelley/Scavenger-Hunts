---
name: debrief
description: After a scavenger hunt, interview the grown-up about how it went and record the lessons so future hunts improve. Use when the user says a hunt happened, wants to give feedback, or runs /debrief.
---

# Debrief

Short and friendly, like a chat. Aim for 2 rounds of questions at most.

## 1. Find the hunt
Default to the most recent folder in `hunts/` that has no `debrief.md`. Confirm which hunt it is in your first message.

## 2. Ask (one message, short, skip the obvious)
Round 1 is the overall picture:
- How did it go overall? Did they have fun? Did it run too long, too short, or about right?
- Which clues stalled them, and which were too easy? (Name the stops so it's quick to answer, e.g. "#4 the toolbox cipher?")
- Did Cooper and Dahlia each stay engaged? If there was a split, how did it go?
- Any setup trouble: cards found early, a spot that didn't work, travel hiccups?

Round 2 is only for follow-ups on anything surprising. Ask about specific stops; don't re-ask round 1.

## 3. Record
1. Write `hunts/<folder>/debrief.md` with the date, a one-line verdict, then notes per stop (only stops with something to say), then what to change.
2. Update `LEARNINGS.md`: turn the debrief into **general rules** under the right heading. Edit or replace an existing rule rather than piling on. Note how much evidence backs a rule if it matters, e.g. "(2 hunts)".
3. Update `family/profile.md` with anything learned about the kids, like new interests, reading level or what excites them.
4. Update `family/places.md`: ★ spots that worked, ✗ ones that didn't (and why).

## 4. Close
Tell the user, in 2–4 lines, what changed in the learnings. Offer `/new-hunt` if they want to plan the next one.
