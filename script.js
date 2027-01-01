const fortunes = [
  {
    wish: "A bold little idea will open a wonderful new door for you.",
    note: "Trust the spark that makes you curious."
  },
  {
    wish: "A meaningful connection will make an ordinary day unforgettable.",
    note: "Make room for good conversations."
  },
  {
    wish: "Your patience is turning into progress you can truly be proud of.",
    note: "Every small step is taking you somewhere."
  },
  {
    wish: "Laughter, lovely surprises, and a reason to celebrate are finding you.",
    note: "The happy moments are closer than they seem."
  },
  {
    wish: "A change of plan will lead you to something even better.",
    note: "Let the unexpected have a little space."
  },
  {
    wish: "You will discover a new strength in a moment you least expect.",
    note: "You are more ready than you know."
  },
  {
    wish: "A long-held hope will take its first exciting step toward reality.",
    note: "Keep believing in what matters to you."
  },
  {
    wish: "More calm, more clarity, and more time for what makes you feel alive.",
    note: "A gentler rhythm is yours to choose."
  },
  {
    wish: "Your generosity will return to you in a heartwarming way.",
    note: "The good you give has a way of finding its way home."
  },
  {
    wish: "A new opportunity will bring out the very best in you.",
    note: "Say yes to the possibility."
  },
  {
    wish: "There is a bright, beautiful reason to be proud of yourself ahead.",
    note: "Give yourself credit along the way."
  },
  {
    wish: "The right people and the right moment will meet you halfway.",
    note: "Keep showing up as your wonderful self."
  },
  {
    wish: "A small brave choice will make space for a much bigger joy.",
    note: "You don't need to have it all figured out."
  },
  {
    wish: "This year will bring more of the things that feel like home.",
    note: "Follow the feeling of belonging."
  },
  {
    wish: "A delightful surprise will remind you that life can be wonderfully kind.",
    note: "Leave a little room for magic."
  }
];

const fortuneElement = document.querySelector("#fortune");
const noteElement = document.querySelector("#fortune-note");
const button = document.querySelector("#fortune-button");
let previousIndex = -1;

function randomIndex(max) {
  if (globalThis.crypto?.getRandomValues) {
    const values = new Uint32Array(1);
    const range = 0x100000000;
    const limit = range - (range % max);
    do {
      globalThis.crypto.getRandomValues(values);
    } while (values[0] >= limit);
    return values[0] % max;
  }

  return Math.floor(Math.random() * max);
}

button.addEventListener("click", () => {
  let index = randomIndex(fortunes.length);
  if (fortunes.length > 1 && index === previousIndex) {
    index = (index + 1 + randomIndex(fortunes.length - 1)) % fortunes.length;
  }
  previousIndex = index;

  const fortune = fortunes[index];
  fortuneElement.textContent = fortune.wish;
  noteElement.textContent = fortune.note;
});
