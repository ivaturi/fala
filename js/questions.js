// The kinds of question. Portuguese inside English is written *between stars*. Every question brings what it needs, and uses only what has been taught:
// `fresh` lists words that the question itself explains.
//   pick: choose one. The first option is right; the others are [answer, the question that leads back].
//   say: aloud, then compare. `pt` is a sentence you can hear; `model` is an answer in English. Yours can be another.
//   build: tap the words in order. `extra` are words that don't belong.
//   again: the smaller question that a missed one comes back with. hear: something to listen to first.
const Questions = {
  pick: (ask, [right, ...wrong], text, more = {}) => ({ kind: "pick", ask, options: [[right], ...wrong], text, ...more }),
  say: (ask, answer, text, again, more = {}) => ({ kind: "say", ask, text, again, ...answer, ...more }),
  build: (en, pt, extra, text, again, more = {}) => ({ kind: "build", ask: `Tap it together: “${en}”`, pt, extra: extra.split(" "), text, again, ...more })
};
if (typeof module !== "undefined") module.exports = Questions;
