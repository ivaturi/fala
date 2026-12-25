// The lessons, as data. Portuguese inside English is written *between stars*.
//   tell: something to know. meet: a new piece. ask: say it aloud, then check. end: what you just did.
//   An ask has its pieces, "english=portuguese|…", for "break it down". `guess` marks a word you work out before anyone gave it to you.
const Lessons = (() => {
  const tell = (title, text) => ({ kind: "tell", title, text });
  const meet = (en, pt, text) => ({ kind: "meet", en, pt, text });
  const ask = (en, pt, parts, note = "") => ({ kind: "ask", en, pt, parts: parts.split("|").map(p => p.split("=")), note });
  const guess = (...args) => ({ ...ask(...args), guess: true });
  const end = (title, text) => ({ kind: "end", title, text });

  const list = [
    { about: "from words you already know", sentence: ["It is possible, but it is not normal.", "É possível, mas não é normal."], steps: [
      tell("You already know a lot of Portuguese.", "Hundreds of words are the same in both languages, or nearly. You only need to hear what Brazil does to them."),
      tell("Don’t try to remember anything.", "If a word slips away, it will come back when you need it. Say everything out loud, and take as long as you like."),
      meet("normal", "normal", "Written as in English. In Brazil, an l at the end of a word turns into a soft w, so the end rhymes with cow."),
      guess("total", "total", "the start=to|al, at the end=tal", "You worked that out from one word."),
      meet("it is", "é", "One short, open sound, and it already means the whole of “it is”."),
      ask("It is normal.", "É normal.", "it is=é|normal=normal"),
      tell("To ask, let your voice rise.", "The words stay exactly as they are. Nothing moves and nothing is added."),
      ask("Is it normal?", "É normal?", "it is=é|normal, going up=normal"),
      meet("important", "importante", "Almost English again. The *te* at the end is said chee."),
      ask("It is important.", "É importante.", "it is=é|important=importante"),
      meet("no, not", "não", "It means both no and not, and goes through your nose. For not, put it right before *é*."),
      ask("It is not important.", "Não é importante.", "not=não|it is=é|important=importante", "In Portuguese you say: not, it is, important."),
      ask("No, it is not normal.", "Não, não é normal.", "no=não|not=não|it is=é|normal=normal"),
      meet("possible", "possível", "Where English ends in -ible, Portuguese often ends in -ível. The l is that soft w again."),
      guess("flexible", "flexível", "the start=flex|-ible=ível", "Nobody gave you that word."),
      ask("Is it possible?", "É possível?", "it is=é|possible, going up=possível"),
      meet("for me", "pra mim", "In books you’ll see “para mim”. When people talk, it’s *pra*."),
      ask("It is important for me.", "É importante pra mim.", "it is=é|important=importante|for me=pra mim"),
      ask("It is not possible for me.", "Não é possível pra mim.", "not=não|it is=é|possible=possível|for me=pra mim"),
      meet("but", "mas", "The last piece for today."),
      ask("It is possible, but it is not normal.", "É possível, mas não é normal.", "it is=é|possible=possível|but=mas|not=não|it is=é|normal=normal"),
      end("Six words, and nobody taught you that sentence.", "You built it yourself. Next time: saying what you want.") ] },

    { about: "saying what you want", sentence: ["I want to speak Portuguese now, but it is not possible.", "Quero falar português agora, mas não é possível."], steps: [
      ask("It is not possible for me.", "Não é possível pra mim.", "not=não|it is=é|possible=possível|for me=pra mim", "Still there."),
      meet("I want", "quero", "There’s no separate word for I: the *o* at the end says it’s you. At the end of a word, an *o* sounds like oo."),
      meet("to speak", "falar", "The “to” is built in as well. The *r* at the end is soft, nearly gone."),
      ask("I want to speak.", "Quero falar.", "I want=quero|to speak=falar", "Two words for four."),
      ask("I do not want to speak.", "Não quero falar.", "not=não|I want=quero|to speak=falar", "*Não* goes right before the word it says no to."),
      meet("Portuguese", "português", "Languages have no capital letter."),
      ask("I want to speak Portuguese.", "Quero falar português.", "I want=quero|to speak=falar|Portuguese=português", "You can use that one on the day you land."),
      guess("Japanese", "japonês", "Japan-=japon|-ese=ês", "From *português*, you knew the end."),
      meet("English", "inglês", "The same end once more."),
      ask("I do not want to speak English.", "Não quero falar inglês.", "not=não|I want=quero|to speak=falar|English=inglês"),
      meet("now", "agora", "Press on the middle, and open your mouth for it."),
      ask("I want to speak Portuguese now.", "Quero falar português agora.", "I want=quero|to speak=falar|Portuguese=português|now=agora"),
      ask("Is it important now?", "É importante agora?", "it is=é|important=importante|now, going up=agora"),
      meet("here", "aqui", "The weight is on the end."),
      ask("It is not normal here.", "Não é normal aqui.", "not=não|it is=é|normal=normal|here=aqui"),
      ask("It is important to speak Portuguese here.", "É importante falar português aqui.", "it is=é|important=importante|to speak=falar|Portuguese=português|here=aqui", "*Falar* fits after *é importante* just as it fits after *quero*."),
      ask("Is it possible to speak English here?", "É possível falar inglês aqui?", "it is=é|possible=possível|to speak=falar|English=inglês|here, going up=aqui"),
      ask("I want to speak Portuguese now, but it is not possible.", "Quero falar português agora, mas não é possível.", "I want=quero|to speak=falar|Portuguese=português|now=agora|but=mas|not=não|it is=é|possible=possível"),
      end("Eight words in one breath.", "Next time there’s somebody to say them to.") ] },

    { about: "you and me", sentence: ["I want to speak Portuguese with you, but it is not possible now.", "Quero falar português com você, mas não é possível agora."], steps: [
      ask("I want to speak Portuguese here.", "Quero falar português aqui.", "I want=quero|to speak=falar|Portuguese=português|here=aqui"),
      meet("with", "com", "Your lips don’t close on the *m*. It only sends the sound through your nose, as in *mim*."),
      meet("you", "você", "For a friend, a neighbour or a waiter: it works with nearly everyone."),
      ask("I want to speak with you.", "Quero falar com você.", "I want=quero|to speak=falar|with=com|you=você"),
      ask("I want to speak Portuguese with you.", "Quero falar português com você.", "I want=quero|to speak=falar|Portuguese=português|with=com|you=você"),
      guess("for you", "pra você", "for=pra|you=você", "You had *pra* from *pra mim*."),
      ask("Is it possible for you?", "É possível pra você?", "it is=é|possible=possível|for=pra|you, going up=você"),
      meet("yes", "sim", "Through the nose again."),
      ask("Yes, it is possible for me.", "Sim, é possível pra mim.", "yes=sim|it is=é|possible=possível|for me=pra mim"),
      ask("It is important for me, but it is not important for you.", "É importante pra mim, mas não é importante pra você.", "it is=é|important=importante|for me=pra mim|but=mas|not=não|it is=é|important=importante|for you=pra você"),
      meet("and", "e", "A quick ee. With an accent, *é* is “it is” and sounds open. Without one, *e* is “and”."),
      ask("And you?", "E você?", "and=e|you, going up=você", "The easiest way to keep somebody talking."),
      ask("And for you?", "E pra você?", "and=e|for=pra|you, going up=você"),
      meet("to eat", "comer", "Another word with its “to” built in. This one ends in *er*."),
      ask("I want to eat with you.", "Quero comer com você.", "I want=quero|to eat=comer|with=com|you=você"),
      ask("I want to eat here, and you?", "Quero comer aqui, e você?", "I want=quero|to eat=comer|here=aqui|and=e|you, going up=você"),
      ask("I want to speak Portuguese with you, but it is not possible now.", "Quero falar português com você, mas não é possível agora.", "I want=quero|to speak=falar|Portuguese=português|with=com|you=você|but=mas|not=não|it is=é|possible=possível|now=agora"),
      end("Ten words, and somebody to say them to.", "Next time you ask what they want.") ] },

    { about: "asking what somebody wants", sentence: ["I want to stay here. Do you want to stay too?", "Eu quero ficar aqui. Você também quer ficar?"], steps: [
      ask("I want to eat with you.", "Quero comer com você.", "I want=quero|to eat=comer|with=com|you=você"),
      meet("you want", "você quer", "The *o* of *quero* meant I. Now it’s you, so the *o* goes."),
      ask("You want to eat.", "Você quer comer.", "you want=você quer|to eat=comer"),
      ask("Do you want to eat?", "Você quer comer?", "you want=você quer|to eat, going up=comer", "There’s no “do”. Your voice asks the question."),
      ask("Do you want to speak Portuguese?", "Você quer falar português?", "you want=você quer|to speak=falar|Portuguese, going up=português"),
      meet("to stay", "ficar", "One of the most useful words in Brazil. It will come back with other jobs to do."),
      ask("Do you want to stay here?", "Você quer ficar aqui?", "you want=você quer|to stay=ficar|here, going up=aqui"),
      ask("You do not want to stay.", "Você não quer ficar.", "you=você|not=não|want=quer|to stay=ficar", "*Não* slips in right before *quer*."),
      meet("with me", "comigo", "*Com* and *mim* have grown together into one word."),
      ask("Do you want to eat with me?", "Você quer comer comigo?", "you want=você quer|to eat=comer|with me, going up=comigo"),
      ask("It is important to speak with me.", "É importante falar comigo.", "it is=é|important=importante|to speak=falar|with me=comigo"),
      meet("I", "eu", "*Quero* already says I. You add *eu* when it matters who."),
      ask("I want to stay, and you?", "Eu quero ficar, e você?", "I=eu|want=quero|to stay=ficar|and=e|you, going up=você"),
      ask("You want to stay, but I do not want to.", "Você quer ficar, mas eu não quero.", "you want=você quer|to stay=ficar|but=mas|I=eu|not=não|want=quero", "In Portuguese you can stop right there."),
      meet("too, also", "também", "It likes to stand right after the person: I too, you too."),
      ask("I want to stay too.", "Eu também quero ficar.", "I=eu|too=também|want=quero|to stay=ficar"),
      ask("Do you want to eat too?", "Você também quer comer?", "you=você|too=também|want=quer|to eat, going up=comer"),
      ask("I want to stay here. Do you want to stay too?", "Eu quero ficar aqui. Você também quer ficar?", "I=eu|want=quero|to stay=ficar|here=aqui|you=você|too=também|want=quer|to stay, going up=ficar"),
      end("That’s an invitation.", "Next time: saying why, or why not.") ] },

    { about: "saying why", sentence: ["I do not want to do that now, because it is very difficult.", "Não quero fazer isso agora, porque é muito difícil."], steps: [
      ask("Do you want to eat with me now?", "Você quer comer comigo agora?", "you want=você quer|to eat=comer|with me=comigo|now, going up=agora"),
      meet("to do", "fazer", "It means to make as well."),
      meet("this, that", "isso", "Whatever the two of you are looking at or talking about."),
      ask("I want to do that.", "Quero fazer isso.", "I want=quero|to do=fazer|that=isso"),
      ask("Do you want to do that now?", "Você quer fazer isso agora?", "you want=você quer|to do=fazer|that=isso|now, going up=agora"),
      ask("That is important.", "Isso é importante.", "that=isso|is=é|important=importante", "*É* is “it is”, and plain “is” too."),
      ask("That is not normal.", "Isso não é normal.", "that=isso|not=não|is=é|normal=normal"),
      meet("very", "muito", "There’s an n in it that nobody writes. Let it go through your nose."),
      ask("That is very important.", "Isso é muito importante.", "that=isso|is=é|very=muito|important=importante"),
      meet("difficult", "difícil", "*Di* is said jee, just as *te* was chee. And you know what the *l* does."),
      ask("It is very difficult.", "É muito difícil.", "it is=é|very=muito|difficult=difícil"),
      ask("Is it difficult for you?", "É difícil pra você?", "it is=é|difficult=difícil|for=pra|you, going up=você"),
      ask("It is difficult to speak Portuguese, but it is possible.", "É difícil falar português, mas é possível.", "it is=é|difficult=difícil|to speak=falar|Portuguese=português|but=mas|it is=é|possible=possível", "You’re the proof."),
      meet("because", "porque", "The first part is quick, and the weight is on the end."),
      ask("because it is important", "porque é importante", "because=porque|it is=é|important=importante"),
      ask("I want to stay because it is important for me.", "Quero ficar porque é importante pra mim.", "I want=quero|to stay=ficar|because=porque|it is=é|important=importante|for me=pra mim"),
      ask("I do not want to do that now, because it is very difficult.", "Não quero fazer isso agora, porque é muito difícil.", "not=não|I want=quero|to do=fazer|that=isso|now=agora|because=porque|it is=é|very=muito|difficult=difícil"),
      end("You just said no, and said why.", "Next time: other people, and what they need.") ] },

    { about: "him, her, and what has to be done", sentence: ["I need to speak with her today, because it is very important for me.", "Preciso falar com ela hoje, porque é muito importante pra mim."], steps: [
      ask("It is very important for me.", "É muito importante pra mim.", "it is=é|very=muito|important=importante|for me=pra mim"),
      meet("today", "hoje", "The *h* is silent. The end sounds like the s in measure, and then ee."),
      ask("I do not want to eat here today.", "Não quero comer aqui hoje.", "not=não|I want=quero|to eat=comer|here=aqui|today=hoje"),
      meet("she, her", "ela", "Open your mouth for the first sound, as in *é*."),
      guess("She wants to stay.", "Ela quer ficar.", "she=ela|wants=quer|to stay=ficar", "The same *quer* as for *você*."),
      ask("I want to speak with her.", "Quero falar com ela.", "I want=quero|to speak=falar|with=com|her=ela"),
      meet("he, him", "ele", "The first sound is more closed, nearly ay."),
      ask("He does not want to stay.", "Ele não quer ficar.", "he=ele|not=não|wants=quer|to stay=ficar"),
      ask("Is it important for him?", "É importante pra ele?", "it is=é|important=importante|for=pra|him, going up=ele"),
      meet("I need", "preciso", "It looks like precise. The *o* at the end says I, as in *quero*."),
      ask("I need to speak with him.", "Preciso falar com ele.", "I need=preciso|to speak=falar|with=com|him=ele"),
      meet("she needs", "ela precisa", "Not I any more, so the *o* goes. Here an *a* takes its place."),
      guess("Do you need to do that today?", "Você precisa fazer isso hoje?", "you=você|need=precisa|to do=fazer|that=isso|today, going up=hoje", "One form for you, him and her."),
      meet("to work", "trabalhar", "*Lh* is the sound in the middle of million."),
      ask("I need to work today.", "Preciso trabalhar hoje.", "I need=preciso|to work=trabalhar|today=hoje"),
      ask("She wants to stay, but she needs to work.", "Ela quer ficar, mas precisa trabalhar.", "she=ela|wants=quer|to stay=ficar|but=mas|she needs=precisa|to work=trabalhar", "One *ela* is enough. We know who it’s about."),
      ask("I need to speak with her today, because it is very important for me.", "Preciso falar com ela hoje, porque é muito importante pra mim.", "I need=preciso|to speak=falar|with=com|her=ela|today=hoje|because=porque|it is=é|very=muito|important=importante|for me=pra mim"),
      end("Eleven words, and a whole thought.", "That’s week 1. The week test mixes all six lessons.") ] }
  ];
  // What a lesson teaches: the pieces it hands you, and the ones you worked out.
  const pieces = n => list[n - 1].steps.filter(s => s.kind === "meet" || s.guess && !/[.?]$/.test(s.en)).map(s => [s.pt, s.en]);
  // Every word taught up to and including a lesson.
  const known = n => new Set(list.slice(0, n).flatMap(l => l.steps).filter(s => s.kind === "meet" || s.guess).flatMap(s => Words.of(s.pt)));

  // The weeks still to be written, and what each of them ends with.
  const COMING = [
    ["first sentences", ["Can you help me? What do you want to eat?", "I have to go now, but I’m going to come back tomorrow."]],
    ["out and about", ["I’d like a coffee, please. How much is it?", "Excuse me, do you know where the metro is?", "I’m hungry, but everything is fine."]],
    ["what happened, what’s next", ["We’re going to have dinner here today. Are you coming with us?", "I spoke to him yesterday, but I didn’t understand anything.", "I went to Brazil, and I liked it a lot."]],
    ["real conversations", ["When I was a child, we lived near the beach.", "He told me that he couldn’t come.", "If you want, we can go together.", "I think it would be better if we went tomorrow."]]
  ];
  return { list, pieces, known, COMING };
})();
if (typeof module !== "undefined") module.exports = Lessons;
