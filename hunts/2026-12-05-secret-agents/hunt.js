// Print with: print.html?hunt=2026-12-05-secret-agents
// Format reference: hunts/_example/hunt.js
//
// TODO before printing: choose the prize (it goes behind the TV).
window.HUNT = {
  title: "Operation Mischief",
  date: "2026-12-05",
  theme: "Secret agents",
  intro: "Agent Cooper. Agent Dahlia. The sneaky Dr. Mischief has hidden a top-secret package somewhere in this house. Crack the codes, beat the traps, and stick together until HQ tells you to split up. Your mission starts NOW.",
  prize: "Top-secret package (prize TBD)",

  // Shown on the setup sheet. Things to gather or build before hiding cards.
  prep: [
    "Laser maze: zigzag yarn or streamers across the laundry room doorway, at different heights. Tape the ends to the door frame.",
    "Agent toolkit: a bag with kid scissors and pliers (plus a butter knife or flathead screwdriver for Cooper). It goes next to the blender.",
    "Dr. Mischief's vault: a small cardboard box with card 12 (\"You cracked the vault!\") inside, taped shut with LOTS of tape (go around every side). It goes in the outdoor sink basin.",
    "Safety: printer off and cool, blender unplugged, dishwasher not running, no fire lit.",
    "A bit of tape for the card under the computer table.",
    "Nerf training on the porch: print the big T and V (Props page). Stand some plastic cups upside down on a table or step near the swing. Put the T under one cup, the V under another, and leave the rest empty as decoys. Leave the Nerf blasters and darts by the swing.",
    "Prize behind the TV (not on the porch swing anymore). Card 16 goes on the swing instead."
  ],

  // Printed on the Props page at this exact size (inches).
  bigLetters: { letters: "TV", width: 2, height: 3 },

  stops: [
    { track: "both", place: "Mud room", spot: "In a coat pocket (adjust to taste)",
      clue: "Wet boots, dirty coats, and muddy shoes in a heap. Go to the room where all the mess likes to sleep.",
      task: "Agent training! 10 jumping jacks, then tiptoe like spies to find your next clue." },

    { track: "both", place: "Kitchen vent", spot: "Just inside the vent",
      clue: "I have slats like a spy's window blind, and warm air whooshes out from behind. Find me in the kitchen and peek inside." },

    { track: "both", place: "Computer table", spot: "Taped underneath the table",
      clue: "Agents write backwards so villains can't read. Flip each word around:",
      code: "REDNU  EHT  RETUPMOC  ELBAT",
      task: "Spy crawl! Army-crawl on your bellies the last few steps to the table." },

    { track: "both", place: "Dishwasher", spot: "Top rack (make sure it isn't running)",
      clue: "I gobble dirty plates and give them a bath. Open my door (only when I'm quiet!) and check my racks." },

    { track: "both", place: "Laundry: between the washer and dryer", spot: "Both solo cards wedged in the gap",
      task: "LASER ALARM! Get through the laser maze without touching a single laser. Touch one? Go back and try again!",
      clue: "Two big twins stand side by side. One gets clothes wet, one gets them dried. Look in the skinny gap where secrets hide. Then split up: Cooper takes the COOPER card, Dahlia takes the DAHLIA card." },

    // ---- split ----
    { track: "cooper", place: "3D printer", spot: "Inside the printer (off and cool)",
      clue: "Agent Cooper, solo mission. HQ code: A=1, B=2, C=3… Decode this:",
      code: "3-D  16-18-9-14-20-5-18" },

    { track: "cooper", place: "Behind Dad's guitar", spot: "Behind the guitar",
      clue: "I have a neck but no head, a body but no legs, and six strings but no kite. I get picked, but never for a team. Find the one that belongs to Dad and look behind it." },

    { track: "dahlia", place: "Bathroom vanity", spot: "Inside the cupboard under the sink",
      clue: "Agent Dahlia, this mission is just for you! Where do you brush your teeth at night? Open the cupboard under that sink. Your clue is out of sight!" },

    { track: "dahlia", place: "Cooper's scout hat", spot: "Inside the hat",
      clue: "Your brother wears me on his head when he goes out to scout. Find me, peek inside, and pull the secret out!" },

    // ---- rejoin ----
    { track: "both", place: "Blender", spot: "In the blender jar (UNPLUGGED). Agent toolkit bag next to it.",
      task: "Agents reunited! Make up a secret handshake. Then grab the AGENT TOOLKIT next to the blender. You'll need it soon!",
      clue: "Agents, regroup! I whirl and I swirl and make smoothies with a ROAR. Look inside my jar. (I'm unplugged, for sure!)" },

    { track: "both", place: "Outdoor sink", spot: "Inside a heavily taped box in the sink basin",
      task: "Dr. Mischief locked your next clue in a VAULT! Use your agent toolkit to break into the box.",
      clue: "Bring your toolkit! I'm a sink, but I don't live inside with the soap. Head outdoors and find me, agents!" },

    { track: "both", place: "Behind the fireplace", spot: "Behind the fireplace (no fire lit!)",
      clue: "You cracked the vault! Dr. Mischief stole all the vowels (A, E, I, O, U). Put them back to find your next spot, then look BEHIND it.",
      code: "F _ R E P L _ C _" },

    { track: "both", place: "Under the living room carpet", spot: "Under a corner of the carpet",
      clue: "You walk on me every single day, but you never say hi. Lift my corner in the living room and see what's hiding there." },

    { track: "both", place: "Robot-building book by the couch", spot: "Tucked in at page 101",
      clue: "Beep boop! Every agent needs gadgets. Find the book about building robots near the couch. Open it to page 101." },

    // Book code (verified): page 101, top text block only. Spells PORCH SWING.
    { track: "both", place: "Screened porch swing", spot: "On the swing. Nerf blasters and the cup targets set up nearby on the porch.",
      clue: "FINAL CODE! Use the top part of this page (above the big heading). Line 1 starts with \"Realistically.\" Each pair is LINE–LETTER. Count letters only. Skip spaces, numbers and marks.",
      code: "Word 1:  3-2  3-1  1-1  13-3  13-4\nWord 2:  9-1  8-12  6-7  5-5  9-3" },

    // Added after the first print. Appended at the end so cards 1-15 keep their numbers.
    { track: "both", place: "Behind the TV", spot: "Prize behind the TV",
      clue: "AGENT TRAINING! Grab your Nerf blasters and take turns knocking over Dr. Mischief's cups. Some cups hide a secret letter. Put the letters together to name an object, then look BEHIND it! (Aim at cups only. Never at agents!)" }
  ]
};
