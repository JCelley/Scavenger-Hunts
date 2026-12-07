// Print with: print.html?hunt=2026-12-13-space-mission
// Spacewalks: open hunts/2026-12-13-space-mission/mission-control.html in Chrome (full screen, F11).
// Format reference: hunts/_example/hunt.js
//
// TODO: choose the prize (it goes under the Christmas tree) and the date (rename the folder to match).
window.HUNT = {
  title: "Mission Moonshot",
  date: "2026-12-13",
  theme: "Space mission",
  intro: "Astronauts Cooper and Dahlia: the Moonshot rocket is ready, but its launch plans are scattered all over base! Crack the codes, take turns on real spacewalks, and talk each other through them by radio. Mission Control, we are GO!",
  prize: "Space reward (prize TBD)",

  // Shown on the setup sheet.
  prep: [
    "Mission Control (the computer at the computer table): in File Explorer go to Documents > GitHub > Scavenger-Hunts > hunts > 2026-12-13-space-mission and double-click mission-control.html. It opens in Chrome on the start screen. Press F11 for full screen and leave it there. The kids only type the launch codes from their cards.",
    "Before the hunt: turn the volume up, set the computer so it won't sleep or lock during the hunt, and press Shift+C if you practiced (it clears the ✅ ticks). mission-control.html and hunt.js must stay together in the same folder.",
    "Walkie-talkies: charged, switched to the same channel, sitting by the computer.",
    "Print the Props page: 6 beacons, 2 sample capsule labels, and the T, R, E, E letters. Place the beacons using the Spacewalks checklist below. The beacon under the blue spruce rock goes in a zip bag.",
    "Sample capsule 1 (under the slide): a plastic food container with its SAMPLE CAPSULE 314 label taped on. Inside: the clue card that starts \"Look up, astronauts!\" plus kid scissors and pliers (and a flathead screwdriver or butter knife for Cooper).",
    "Sample capsule 2 (under the bench swing): a container with the SAMPLE CAPSULE 1001 label. Inside: the clue card that starts \"Splashdown time!\".",
    "Supply crate: a small cardboard box with the card that starts \"Supplies unpacked!\" inside, taped shut with LOTS of tape. It goes on the loft above the computer.",
    "Secret room: put a book that clearly doesn't belong on the shelf (a cookbook among novels, say), with the next card inside.",
    "Spacewalk safety: a grown-up stays within sight of whoever is outside (backyard first, then the front yard by the mailbox).",
    "Ladder safety: Dad's light off and cool. A grown-up holds the step ladder every time someone climbs (Dad's light, and the loft).",
    "Meteor shower on the screened porch: stand plastic cups upside down. Hide T, R, E and E under four of them and leave a few empty as decoys. Leave the Nerf blasters and darts there.",
    "Park: bring the card that starts \"Splashdown complete!\" and hand it over when they finish the park challenge.",
    "Prize under the Christmas tree."
  ],

  // Printed on the Props page at this exact size (inches).
  bigLetters: { letters: "TREE", width: 2, height: 3 },

  // Spacewalks (EVAs), run by mission-control.html. print.html prints a beacon card for every step
  // that has `landmark` + `show`, and lists them on the setup sheet.
  //   type "code"    the astronaut reads a code off a beacon; Mission Control types it in. Must match `code`.
  //   type "observe" Mission Control types in a number the astronaut reports. Checked only if `code` is set.
  //   type "choice"  big answer buttons. Checked only if `answer` is set.
  //   type "dials"   Mission Control turns the dials to `code` (one digit per dial).
  //   type "anomaly" a timed emergency; the button unlocks after `seconds`.
  //   `say` is what Mission Control radios out. `hint` is a helper only Mission Control sees.
  //   `reply` shows when the step is done; {value} is what was entered.
  mission: {
    evas: [
      { name: "EVA 1", astronaut: "Dahlia", control: "Cooper", area: "the BACKYARD", launchCode: "1969",
        steps: [
          { type: "code", landmark: "Carriage house porch, behind a post", show: "4815", code: "4815",
            say: "Astronaut Dahlia, fly to the CARRIAGE HOUSE porch. A beacon is hiding behind one of the posts. Read me the numbers on it.",
            reply: "Beacon 1 locked. Great work, Dahlia!" },
          { type: "observe",
            say: "Dahlia, stand still and look around. How many trees can you see? Tell me the number.",
            reply: "Copy that. {value} trees logged. Scanners are happy." },
          { type: "dials", landmark: "Under the tree swing", show: "ANTENNA\n4 · 7 · 2", code: "472",
            say: "Our antenna is broken! Dahlia, go to the TREE SWING and look underneath it. Read me the three antenna numbers.",
            hint: "Turn each dial to one number. You'll hear a cheer when all three are right.",
            reply: "Antenna aligned! Signal is strong." },
          { type: "anomaly", seconds: 10,
            say: "SOLAR FLARE! Dahlia, take cover behind something big. Stay there until I say all clear!",
            reply: "All clear! The flare has passed." },
          { type: "code", landmark: "By the backyard hose", show: "MOON", code: "13151514",
            say: "Dahlia, find the HOSE in the backyard. The beacon there has a secret word. Spell it to me, one letter at a time.",
            hint: "Turn each letter into a number: A=1, B=2, C=3… Type all the numbers in a row.",
            reply: "Code cracked! The word was MOON." },
          { type: "code", landmark: "Under the slide", show: "SAMPLE CAPSULE\n314", code: "314", capsule: true,
            say: "Last job! Dahlia, the SAMPLE CAPSULE landed under the SLIDE. Read me the code on the outside. Don't open it yet!",
            reply: "Capsule secured! Dahlia, bring it back to base and open it together." }
        ] },

      { name: "EVA 2", astronaut: "Cooper", control: "Dahlia", area: "the FRONT YARD", launchCode: "2468",
        steps: [
          { type: "code", landmark: "Blue spruce, under the rock", show: "357", code: "357",
            say: "Cooper, go to the BLUE SPRUCE. Find a rock and look under it. Read me the numbers.",
            reply: "Beacon 1 locked!" },
          { type: "choice", options: ["Red", "Blue", "Green", "White", "Other"],
            say: "Cooper, look at our front door. What color is it?",
            reply: "Copy. Front door is {value}. Logged!" },
          { type: "dials", landmark: "Inside the mailbox", show: "ANTENNA\n5 · 1 · 9", code: "519",
            say: "Antenna trouble! Cooper, open the MAILBOX. Read me the three numbers.",
            hint: "Turn each dial to one number.",
            reply: "Antenna fixed!" },
          { type: "anomaly", seconds: 10,
            say: "METEOR SHOWER! Cooper, do 10 jumping jacks to dodge the meteors!",
            reply: "You dodged them all!" },
          { type: "observe", landmark: "By the front hose", show: "★ ★ ★ ★ ★ ★ ★", code: "7",
            say: "Cooper, go to the HOSE in the front. Count the stars on the beacon. How many?",
            reply: "7 stars! Star map complete." },
          { type: "code", landmark: "Under the bench swing", show: "SAMPLE CAPSULE\n1001", code: "1001", capsule: true,
            say: "Last job! Cooper, the capsule is under the BENCH SWING. Read me the code. Don't open it!",
            reply: "Capsule secured! Come back to base and open it." }
        ] }
    ]
  },

  stops: [
    { place: "Under the coffee table", spot: "Under the coffee table",
      clue: "Mission Control calling! Your first launch plan is hiding under something low and flat, with four short legs. It holds cups and snacks in the living room. Crawl under and look!",
      task: "Astronaut training! There's no gravity in space. Move to your next spot in super slow motion." },

    { place: "Couch cushions", spot: "Between the couch cushions",
      clue: "I'm soft and squishy and you sit on me every day. Dig deep between my cushions. A clue is tucked away!",
      task: "Countdown drill! Count down from 10 together, then BLAST OFF with a big jump before you dig." },

    { place: "Secret room: the book that doesn't belong", spot: "Inside the book that doesn't belong on the shelf",
      clue: "In zero gravity, astronauts write backwards! Flip each word to find your next spot. Then find the ONE book that doesn't belong there, and look inside it.",
      code: "TERCES  MOOR" },

    { place: "The step ladder", spot: "Taped to the top step",
      clue: "To reach the stars, you have to climb! Mission code: A=1, B=2, C=3… Decode the thing that helps you reach up high:",
      code: "19-20-5-16   12-1-4-4-5-18" },

    { place: "Dad's custom light", spot: "Inside the light (off and cool)",
      clue: "Dad built me himself, and I shine like a star. Bring your ladder over. I'm up high, but not far! Peek inside me.",
      task: "Safety first! A grown-up holds the ladder. One astronaut climbs, the other is the spotter." },

    { place: "Mission Control: the computer (spacewalk 1)", spot: "Inside sample capsule 1, under the slide (with the kid tools)",
      clue: "Unscramble the place where Mission Control lives. Sit down there and type in the launch code!",
      code: "PUT COMER\nLAUNCH CODE: 1969",
      task: "Dahlia is the first astronaut. Cooper runs Mission Control. Each grab a walkie-talkie!" },

    { place: "Loft above the computer", spot: "Inside the taped supply crate on the loft",
      clue: "Look up, astronauts! A SUPPLY CRATE got stuck in a low orbit, right above where Mission Control sits. Bring the ladder and a grown-up!",
      task: "Use the tools from the sample capsule to break into the crate. Your next clue is inside!" },

    { place: "Mission Control: the computer (spacewalk 2)", spot: "Inside sample capsule 2, under the bench swing",
      clue: "Supplies unpacked! Time to swap jobs. Cooper suits up and goes outside. Dahlia, you run the controls. Climb down, sit at Mission Control, and type the new launch code!",
      code: "LAUNCH CODE: 2468" },

    { place: "Red White and Blue Park", spot: "Grown-up hands over the next card after the challenge",
      travel: "Road trip! A grown-up drives.",
      clue: "Splashdown time! Space capsules land in water, but ours lands somewhere else. Move each letter BACK one (B becomes A) to find out where:",
      code: "SFE  XIJUF  BOE  CMVF  QBSL",
      task: "Recovery drill! Astronauts stretch after landing: 5 big stretches and 5 jumps. Then report to your grown-up for your next card." },

    { place: "Under the Christmas tree", spot: "Prize under the Christmas tree",
      clue: "Splashdown complete! Head back to base. WARNING: a METEOR SHOWER is hitting the screened porch! Blast every meteor cup with your Nerf blasters. The letters under the cups spell where your reward landed.",
      task: "Aim at cups only. Never at astronauts!" }
  ]
};
