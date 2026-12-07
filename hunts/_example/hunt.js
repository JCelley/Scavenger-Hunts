// EXAMPLE HUNT: shows every feature (shared trail, a split, a rejoin, travel legs).
// Print it with: print.html?hunt=_example
//
// HOW THE CHAIN WORKS
// Each stop is a PLACE plus the CLUE that leads the kids there.
// The card with a stop's clue is hidden at the previous stop on the same trail.
// The print template works out where each card goes, so you never write that yourself.
//   - The first card on each trail is handed to the kids at the start.
//   - When the trail splits, both kids' first solo cards go at the last shared place.
//   - When it rejoins, the shared card is printed once per kid, one copy at the end of each solo trail.
//   - The prize goes at the last stop's place.
//
// FIELDS
//   track   "both" | "cooper" | "dahlia"
//   place   where the clue leads (and where the NEXT card gets hidden)
//   spot    exactly where at that place the next card / prize goes
//   clue    what the kids read
//   travel  (optional) shown on the card, e.g. "Car ride. Ask a grown-up to drive!"
//   task    (optional) something to do on arrival before grabbing the next card
//   code    (optional) a code to solve, printed in a boxed monospace line under the clue
//
// Hunt-level `prep` (optional): a list of things to build or gather, printed on the setup sheet.
// Hunt-level `bigLetters` (optional): e.g. { letters: "TV", width: 2, height: 3 } prints each letter
//   at that exact size in inches on a "Props" page (for letters hidden under cups, on doors, etc.).
//
// Hunt-level `mission` (optional): spacewalks run on the computer by a mission-control.html copied
//   into the hunt folder. See hunts/2026-12-13-space-mission/hunt.js for the documented format.
//   print.html prints a beacon card for every step with `landmark` + `show`, and a spacewalk checklist.
//
// ADDING A STOP AFTER CARDS ARE PRINTED: append it at the end. Inserting one in the middle renumbers
// every later card. Use the "only #" box in print.html to print just the new card.
window.HUNT = {
  title: "The Lost Loot of Captain Crumb",
  date: "2026-12-05",
  theme: "Pirates",
  intro: "Ahoy, crew! The sneaky Captain Crumb has buried his loot somewhere in town. Follow his clues, stick together (mostly), and the treasure is yours. Ready? Read the first card!",
  prize: "Ice cream cones",

  stops: [
    { track: "both", place: "Mailbox", spot: "Inside the mailbox",
      clue: "Letters land in me, but I can't read a single one. Open my little door and the hunt has begun!" },

    { track: "both", place: "Porch plant pot", spot: "Under the pot",
      clue: "I live by the door and I drink when it rains. Look under my pot for the captain's next plans." },

    { track: "cooper", place: "Bookshelf", spot: "Inside the third book from the left, top shelf",
      clue: "Cooper, you're on your own for a bit. Unscramble the captain's secret spot: KOOB FLESH" },

    { track: "cooper", place: "Garage toolbox", spot: "Inside the lid",
      clue: "Captain's code: move each letter BACK one in the alphabet (B becomes A). UPPMCPY",
      task: "Find something in the garage that starts with T and bring it back." },

    { track: "dahlia", place: "Bathtub", spot: "Under the bath toys",
      clue: "Dahlia, this one is just for you! I fill up with bubbles and water so warm. Look in the place where you splash up a storm!" },

    { track: "dahlia", place: "Laundry basket", spot: "On top of the pile",
      clue: "I eat your dirty socks but I never chew. Dig through my pile for your very next clue!",
      task: "Find 3 socks that don't match. Bring them with you!" },

    { track: "both", place: "The car", spot: "In the glovebox",
      clue: "Crew, regroup! Four wheels, two kids, a seat belt for each. Check the little box up front that you can almost reach." },

    { track: "both", place: "The park: big slide", spot: "Taped under the bottom of the slide",
      travel: "Road trip! Ask a grown-up to drive.",
      clue: "The captain went sliding! Go to the park and find the tallest slide. Check the spot where you land." },

    { track: "both", place: "Ice cream shop", spot: "Grown-up buys the loot at the counter",
      travel: "Short trip. Grown-up leads the way.",
      task: "Tell the grown-up the secret password: \"Captain Crumb is a crumb!\"",
      clue: "The treasure is cold and it comes in a cone. Find where it's sold to claim one of your own!" }
  ]
};
