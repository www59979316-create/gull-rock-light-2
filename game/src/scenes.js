// scenes.js — Gull Rock Light's story, told as hotspots: what each thing in each
// room is called, what Wren does with it bare-handed, and what happens when she
// uses one thing on another. The night is a chain —
//   the letter → the brass key → the cabinet and its oil flask → the rusted crank
//   → the door winch → one spark in the lamp room —
// and Tomas, who has kept the light for forty years, remembers every link of it.

import { paintCottage, paintYard, paintLampRoom } from './paintings.js';
import { carrying } from './state.js';
import { sound } from './sound.js';

// A spoken line names its speaker; a plain string is the night narrating.
const WREN = (text) => ({ who: 'Wren', text });
const TOMAS = (text) => ({ who: 'Tomas', text });

// ------------------------------------------------------------------ the cottage

function tomasHandsOverStriker(api) {
  const s = api.state;
  s.flags.strikerGiven = true;
  api.give('striker');
  sound.taken();
  api.say([
    TOMAS('You have read it, then. Take my striker — there, from my coat. One spark lights her.'),
    TOMAS('And Wren: the yard crank is rusted stiff, and the door winch wants it. Oil first. Muscle second.'),
    WREN('Oil first. Muscle second. I will have her lit before the Petrel rounds the point.'),
  ]);
}

const cottage = [
  {
    id: 'letter', label: () => 'Harbour Letter', verb: () => 'Read',
    rect: [168, 296, 88, 46], standX: 214,
    visible: (s) => !s.flags.letterRead,
    use(api) {
      api.state.flags.letterRead = true;
      api.give('letter');
      sound.taken();
      api.say([
        'A stiff envelope, sealed with red wax. Wren breaks it open.',
        WREN('“The mail ship Petrel rounds Gull Rock at first light. See the lamp burns. — Harbormaster Venn.”'),
        WREN('First light. And the lamp dark as a cave. Tomas was right to send for me.'),
      ]);
    },
  },
  {
    id: 'brassKey', label: () => 'Brass Key', verb: () => 'Take',
    rect: [618, 200, 54, 64], standX: 632,
    visible: (s) => !s.flags.keyTaken,
    use(api) {
      api.state.flags.keyTaken = true;
      api.give('brassKey');
      sound.taken();
      api.say([WREN('The cabinet key. Forty years on its hook, and still the brightest thing in the room.')]);
    },
  },
  {
    id: 'cabinet', label: () => 'Cabinet',
    verb: (s) => (s.flags.cabinetUnlocked ? (s.flags.flaskTaken ? 'Search' : 'Take the Flask') : 'Open'),
    rect: [800, 192, 130, 240], standX: 842,
    use(api) {
      const s = api.state;
      if (!s.flags.cabinetUnlocked) {
        sound.refused();
        api.say([WREN('Locked, and the lock is brass. A brass keyhole wants a brass key — there is one by the door.')]);
      } else if (!s.flags.flaskTaken) {
        s.flags.flaskTaken = true;
        api.give('oilFlask');
        sound.taken();
        api.say([WREN('A flask of lamp oil, stoppered tight. For the lamp — or for anything that has seized up.')]);
      } else {
        api.say(['Charts, twine, a spare wick, a tin of tea gone to dust. Nothing else I need.']);
      }
    },
    useItem(item, api) {
      const s = api.state;
      if (item !== 'brassKey') return false;
      if (!s.flags.cabinetUnlocked) {
        s.flags.cabinetUnlocked = true;
        sound.unlatched();
        api.say([
          'The brass key turns like it was poured yesterday.',
          WREN('Inside, on the shelf: a flask of lamp oil.'),
        ]);
      } else {
        api.say([WREN('It is already open. The key has done its work.')]);
      }
      return true;
    },
  },
  {
    id: 'tomas', label: () => 'Tomas', verb: () => 'Talk to',
    rect: [682, 318, 132, 140], standX: 668,
    use(api) {
      const f = api.state.flags;
      if (f.lampLit) {
        api.say([TOMAS('I saw the light from my chair, girl. Forty years I kept it. Tonight it kept itself — through you.')]);
      } else if (!f.tomasMet) {
        f.tomasMet = true;
        api.say([
          TOMAS('Wren? That you, girl? My eyes are all fever and fog.'),
          WREN('It is me, Tomas. The lamp — I came because the lamp is dark.'),
          TOMAS('Dark since Tuesday. My legs gave out on the stair. The letter on the desk — read it. Then we will talk of what to do.'),
        ]);
        if (f.letterRead) tomasHandsOverStriker(api);
      } else if (!f.letterRead) {
        api.say([TOMAS('The letter, girl. On the desk, under the lamp. Read it, and you will know the size of the night.')]);
      } else if (!f.strikerGiven) {
        tomasHandsOverStriker(api);
      } else if (!f.doorOpen) {
        api.say([TOMAS('Mind the yard crank, Wren. Rusted stiff since autumn. Oil first, muscle second — same as your grandfather taught me.')]);
      } else {
        api.say([TOMAS('Up you go, then. One spark is all she asks. She has never once refused a true spark.')]);
      }
    },
    useItem(item, api) {
      if (item === 'letter') {
        api.say([TOMAS('Aye, I know Venn’s hand. First light, he says. Then we have the night, and the night is enough — if you are quick.')]);
        return true;
      }
      return false;
    },
  },
  {
    id: 'stove', label: () => 'Stove', verb: () => 'Warm Hands at',
    rect: [648, 312, 76, 120], standX: 640,
    use(api) {
      const lines = [
        'The stove ticks and sighs. Somebody has to keep Tomas warm tonight, too — but the light comes first.',
        WREN('Low fire, long night. Like everything on this rock, it wants tending.'),
      ];
      api.say([lines[api.state.clicks % lines.length]]);
    },
  },
  {
    id: 'portrait', label: () => 'Portrait', verb: () => 'Look at',
    rect: [380, 70, 108, 132], standX: 434,
    use(api) {
      if (api.state.flags.tomasMet) {
        api.say([WREN('Tomas at twenty, beside the lamp he had just lit for the first time. He has that same look tonight — only the beard has changed sides with the hair.')]);
      } else {
        api.say(['A young keeper beside a great lamp, painted the year the tower was raised. The face is Tomas’s, forty years early.']);
      }
    },
  },
  {
    id: 'door', label: () => 'Door to the Yard', verb: () => 'Go out through',
    rect: [516, 182, 94, 252], standX: 560,
    use(api) { api.goto('yard', 100); },
  },
];

// ------------------------------------------------------------------ the yard

const yard = [
  {
    id: 'cottageDoor', label: () => 'Cottage Door', verb: () => 'Go in through',
    rect: [26, 314, 72, 128], standX: 100,
    use(api) { api.goto('cottage', 560); },
  },
  {
    id: 'crank', label: () => 'Well Crank', verb: (s) => (s.flags.crankLoose ? 'Take' : 'Try the'),
    rect: [510, 380, 70, 54], standX: 490,
    visible: (s) => !s.flags.crankTaken,
    use(api) {
      const s = api.state;
      if (!s.flags.crankLoose) {
        sound.refused();
        api.say([
          'Wren hauls on the crank. It does not move a hair.',
          WREN('Rusted solid, like Tomas said. This wants oil, not muscle.'),
        ]);
      } else {
        s.flags.crankTaken = true;
        api.give('crank');
        sound.taken();
        api.say([WREN('Free, and turning sweet as a new hinge. Off it comes — the door winch takes the same square socket.')]);
      }
    },
    useItem(item, api) {
      const s = api.state;
      if (item !== 'oilFlask') return false;
      if (!s.flags.crankLoose) {
        s.flags.crankLoose = true;
        sound.unlatched();
        api.say([
          'Oil, worked into the rust a drop at a time. Something deep in the iron gives a small, satisfied click.',
          WREN('There you are. Forty years of weather, undone by patience.'),
        ]);
      } else {
        api.say([WREN('It turns freely already. Save the oil.')]);
      }
      return true;
    },
  },
  {
    id: 'gull', label: () => 'The Gull', verb: () => 'Greet',
    rect: [580, 292, 56, 68], standX: 584,
    use(api) {
      const s = api.state;
      sound.gullCry();
      if (!s.flags.gullMet) {
        s.flags.gullMet = true;
        api.say([
          'The gull regards Wren with one amber eye, then the other.',
          WREN('Evening, Captain. Yes, I know. The light is out. I am seeing to it.'),
          'The gull makes a sound like a rusty hinge laughing, and turns to watch the sea.',
        ]);
      } else if (s.flags.lampLit) {
        api.say(['The gull is asleep, head under one wing, in the lamplight. Even captains rest.']);
      } else {
        api.say(['The gull watches the horizon, where the Petrel will come. It is waiting, too.']);
      }
    },
  },
  {
    id: 'lighthouseDoor', label: () => 'Lighthouse Door', verb: (s) => (s.flags.doorOpen ? 'Climb the Stair' : 'Try the'),
    rect: [782, 350, 68, 120], standX: 812,
    use(api) {
      const s = api.state;
      if (!s.flags.doorOpen) {
        sound.refused();
        api.say([WREN('Barred from inside by iron, and the bar is drawn by the winch beside the door. The winch wants its crank — the well crank fits it.')]);
      } else {
        api.goto('lamp', 864);
      }
    },
    useItem(item, api) {
      if (item === 'crank') {
        api.say([WREN('The crank fits the winch beside the door, not the door itself.')]);
        return true;
      }
      return false;
    },
  },
  {
    id: 'winch', label: () => 'Door Winch', verb: () => 'Look at',
    rect: [858, 396, 44, 44], standX: 842,
    use(api) {
      const s = api.state;
      if (s.flags.doorOpen) api.say(['The bar is drawn back and the crank sits in the socket, done. The door stands open.']);
      else if (carrying(s, 'crank')) api.say([WREN('A square socket, empty and waiting. The crank in my satchel is its twin.')]);
      else api.say(['A square socket, empty. Whatever turns this is somewhere else — the well has a crank like it.']);
    },
    useItem(item, api) {
      const s = api.state;
      if (item !== 'crank') return false;
      if (!s.flags.doorOpen) {
        s.flags.doorOpen = true;
        api.take('crank');
        sound.unlatched();
        api.say([
          'The crank seats home. Wren leans her whole weight on it, and somewhere inside the wall the great bar groans back.',
          WREN('Open. Now — up, and one spark.'),
        ]);
      } else {
        api.say([WREN('The door is already open.')]);
      }
      return true;
    },
  },
];

// ------------------------------------------------------------------ the lamp room

const lamp = [
  {
    id: 'window', label: () => 'Window', verb: () => 'Look through',
    rect: [48, 70, 304, 272], standX: 212,
    use(api) {
      const s = api.state;
      if (s.flags.lampLit) {
        api.say([WREN('There — past the rocks, making for the harbour, all her lights lit. She never knew how close it was. That is the job.')]);
      } else if (!s.flags.windowLooked) {
        s.flags.windowLooked = true;
        api.say([
          'Below, the sea worries the black rocks. And there — a sail, and a lantern: the Petrel, early, feeling her way in the dark.',
          WREN('She is closer than first light promised. The lamp, Wren. Now.'),
        ]);
      } else {
        api.say([WREN('Closer. The Petrel is much too close to those rocks.')]);
      }
    },
  },
  {
    id: 'lamp', label: () => 'The Great Lamp', verb: () => 'Look at',
    rect: [424, 100, 148, 244], standX: 424,
    use(api) {
      const s = api.state;
      if (s.flags.lampLit) api.say(['It burns — steady, gold, and patient, the way it has burned ten thousand nights.']);
      else api.say([WREN('The great lamp, cold in its brass cradle. Trimmed, oiled, and waiting on one thing only: a spark. Tomas’s striker would do it.')]);
    },
    useItem(item, api) {
      const s = api.state;
      if (item === 'striker' && !s.flags.lampLit) {
        s.flags.lampLit = true;
        s.pendingEnd = true;
        sound.struck();
        setTimeout(() => sound.litChime(), 350);
        api.say([
          'Wren strikes the flint. Once — nothing. Twice — a tongue of blue. Three times, and the wick takes hold.',
          WREN('There you are. There you are. Burn, then. Burn for her.'),
          'Below, the Petrel’s lantern steadies, turns — and swings wide of the rocks, toward the harbour, toward home.',
        ]);
        return true;
      }
      if (item === 'striker') { api.say([WREN('It is lit. Some nights one spark is a whole night’s work.')]); return true; }
      if (item === 'oilFlask') { api.say([WREN('The lamp’s own tank is full to the brim. The oil was never for this — it was for the crank.')]); return true; }
      return false;
    },
  },
  {
    id: 'logbook', label: () => 'Logbook', verb: () => 'Read',
    rect: [672, 292, 116, 70], standX: 722,
    use(api) {
      const s = api.state;
      if (!s.flags.strikerGiven) {
        api.say([
          'The keeper’s logbook, in Tomas’s round hand: “Lamp trimmed. Striker hangs by my chair. Well crank rusted — oil in the cabinet, key by the door.”',
          WREN('The whole night, written down in advance. Keepers.'),
        ]);
      } else {
        api.say(['The last page but one: “Forty years I have lit her. She has never once refused a true spark.”']);
      }
    },
  },
  {
    id: 'hatch', label: () => 'Stair Hatch', verb: () => 'Climb down',
    rect: [836, 400, 94, 68], standX: 864,
    use(api) { api.goto('yard', 812); },
  },
];

// ------------------------------------------------------------------ the scenes

export const SCENES = {
  cottage: { floorY: 470, paint: paintCottage, hotspots: cottage },
  yard: { floorY: 472, paint: paintYard, hotspots: yard },
  lamp: { floorY: 464, paint: paintLampRoom, hotspots: lamp },
};

// What Wren thinks when an item meets something that has no use for it.
export function mismatchLine(itemName, spotName) {
  return `The ${itemName.toLowerCase()} does not help with the ${spotName.toLowerCase()}.`;
}
