// Three tests at the end of each week: look, try, explain. Each mixes everything taught so far. The kinds of question are in questions.js.
const WeekTests = (() => {
  const { pick, say, build } = Questions;
  return [
    // Week 1: lessons 1 to 6
    [[
      pick("Listen. What is being said?", ["She does not want to work today.", ["She does not need to work today.", "Listen to the word after *não*. Is it short or long?"], ["He does not want to work today.", "Did it start open, with eh, or closed, with ay?"]],
        "*Ela não quer trabalhar hoje.*", { hear: "Ela não quer trabalhar hoje." }),
      pick("Which of these *o*’s means I?", ["The one at the end of *preciso*.", ["The one at the end of *muito*.", "*Muito* is “very”. Is anybody doing anything in it?"], ["The one at the end of *isso*.", "*Isso* is “that”. Does it say who?"]],
        "Only a word for what somebody does, wants or needs can carry the I."),
      pick("*Você quer ficar.* *Você quer ficar?* Somebody reads both in the same flat voice. What gets lost?", ["You can’t hear which one is the question.", ["You can’t hear who wants to stay.", "Is *você* in both of them?"], ["Nothing. The words are enough.", "Cover the punctuation. How are the two different now?"]],
        "The rise at the end is the only thing that asks."),
      pick("Listen. What is being asked?", ["Is it difficult for you?", ["Is it difficult for him?", "Listen to the last word. Did it have ay-lee in it?"], ["Is it possible for you?", "Did the second word start with jee or with poh?"]],
        "*É difícil pra você?*", { hear: "É difícil pra você?" }),
      pick("“She does not need to work.” Where does *não* go?", ["Right before *precisa*.", ["Right before *trabalhar*.", "Is she not working, or not needing to? Which word says no here?"], ["Before *ela*.", "Say “You do not want to stay.” What came first, *você* or *não*?"]],
        "*Ela não precisa trabalhar.*"),
      pick("Which of these ends through your nose?", ["*Também*.", ["*Aqui*.", "Hold the last sound. Is it coming out of your mouth or your nose?"], ["*Você*.", "Pinch your nose and say it. Does anything change?"]],
        "An *m* at the end does that, as in *com* and *sim*."),
      pick("Which sentence tells you who, without a word for who?", ["*Preciso ficar.*", ["*Ela quer ficar.*", "Which word there tells you who?"], ["*É difícil ficar.*", "Who finds it difficult? Does it say?"]],
        "The *o* in *preciso* says I."),
      pick("*Eu também quero ficar.* What does the speaker let you know?", ["Somebody else wants to stay as well.", ["They want to stay for a long time.", "What did *também* mean?"], ["They want to stay, but can’t.", "Is there a *mas* in the sentence?"]],
        "*Também* only makes sense if there’s somebody else."),
      pick("*É possível ficar, mas é difícil trabalhar aqui.* What is difficult?", ["Working here.", ["Staying here.", "Which half has *difícil* in it? What comes right after it?"], ["Both.", "What does the first half say about staying?"]],
        "*Mas* splits the sentence, and each half has its own *é*."),
      pick("Listen. What is being said?", ["I need to eat now.", ["I want to eat now.", "Did the first word have two parts or three?"], ["You need to eat now.", "How did the first word end: in oo, or in ah?"]],
        "*Preciso comer agora.*", { hear: "Preciso comer agora." }),
      pick("*Com ele*, *ele quer*. Is it the same *ele*?", ["Yes. It’s both he and him.", ["No. The first one is “it”.", "“I want to speak with …” Could the same word fit there?"], ["No. The second one means “she”.", "Which sound starts “she”, eh or ay?"]],
        "English changes he into him. *Ele* stays put, and so does *ela*."),
      pick("Which of these can’t follow *quero*?", ["*Precisa*.", ["*Fazer*.", "“I want to do.” Does *fazer* have a “to” in it?"], ["*Ficar*.", "“I want to stay.” Did you say that in lesson 4?"]],
        "After *quero* you need a word with its “to” built in. *Precisa* already belongs to *você*, *ele* or *ela*.")
    ], [
      say("Say “She does not want to do that with me.”", { pt: "Ela não quer fazer isso comigo." }, "Six words, from four different lessons.", "Start with “She does not want”. To do what? With whom?"),
      build("It is difficult to work here.", "É difícil trabalhar aqui.", "e isso", "*Trabalhar* brings its own “to”.", "Which one is “it is”: the *e* with the accent, or the one without?"),
      say("Say “Do you need to speak with me?”", { pt: "Você precisa falar comigo?" }, "“With me” is one word.", "Say “You need to speak.” Then add “with me”, and let your voice rise."),
      say("Say “I need to do that today, and you?”", { pt: "Preciso fazer isso hoje, e você?" }, "And the talk goes on.", "What do you need to do, and when? Then hand it over: and you?"),
      build("He wants to speak Portuguese with her.", "Ele quer falar português com ela.", "comigo quero", "*Quer*, since it isn’t I.", "Who wants? Then what, and with whom?"),
      say("Say “Yes, it is very important for him.”", { pt: "Sim, é muito importante pra ele." }, "*Pra* with *ele*, just like *pra* with *você*.", "Yes, then “it is very important”. How do you say “for him”?"),
      say("Possible is *possível*. Terrible starts with *terr*, and *rr* sounds like an English h. What is it?", { pt: "terrível" }, "The double *r* in the middle is a clear h.", "What did -ible turn into? Put it after *terr*.", { fresh: "terrível terr" }),
      say("*Cozinhar* means “to cook”. Say “I want to cook with you today.”", { pt: "Quero cozinhar com você hoje." }, "One new word, and four old ones around it.", "Say “I want to eat with you today.” Swap one word.", { fresh: "cozinhar" }),
      build("That is not normal, but it is possible.", "Isso não é normal, mas é possível.", "porque muito", "“That is”, and then “it is” with nothing in front.", "Start with “that”. What goes right before *é*?"),
      say("*Esperar* means “to wait”. Say “You do not need to wait.”", { pt: "Você não precisa esperar." }, "*Não* stands right before *precisa*.", "Say “You do not want to stay.” Now change what isn’t wanted into what isn’t needed.", { fresh: "esperar" }),
      say("*Necessário* means “necessary”. Say “It is not necessary to stay.”", { pt: "Não é necessário ficar." }, "The frame is *não é possível*, with another word in it.", "Say “It is not possible to stay.” Swap one word.", { fresh: "necessário" }),
      say("Say “She wants to eat now, but I need to work.”", { pt: "Ela quer comer agora, mas eu preciso trabalhar." }, "*Eu* helps here, because it’s her against you.", "Two halves, two people. What does she want? And what do you need?")
    ], [
      say("Ask a friend whether they want to eat with you today, and say it’s important for you.", { pt: "Você quer comer comigo hoje? É importante pra mim." }, "Any order works, as long as both parts are there.", "First the question. Who, what, with whom, when?"),
      say("Somebody asks you to do something right now. Say that you don’t want to do that now, because you need to work.", { pt: "Não quero fazer isso agora, porque preciso trabalhar." }, "A no with a reason is easier to hear.", "“I do not want to do that now.” Then *porque*, and what you need."),
      say("“Portuguese drops the word ‘it’,” says a friend, “so I drop *é* as well.” What goes wrong?", { model: "*É* isn’t “it”, it’s “it is”. Without it, *importante* is only “important”, and nothing is said about anything." }, "The “it” can hide in *é*. *É* itself can’t hide.", "What does *normal* mean on its own? And *é normal*?"),
      say("Somebody says you can translate word by word. Try it on “Do you want to stay?”", { model: "*Você quer ficar?* Five words become three. There’s no “do”, and the “to” is inside *ficar*." }, "It’s the pieces that match, not the words.", "Say it in Portuguese and count. Which English words have nothing to match?"),
      say("With two pairs of words, show a beginner how an ending can say who.", { model: "*Quero* and *quer*. *Preciso* and *precisa*. With the *o* it’s I. Without it, it’s you, he or she." }, "Two pairs are enough to see it, and one is only a guess.", "Which two words for doing something have you met in two forms?"),
      say("A friend says *Ela não preciso trabalhar*. What would you change, and why?", { model: "*Ela não precisa trabalhar.* The *o* says I, and the sentence is about her." }, "The *não* was in the right place already.", "Who is the sentence about? What does the *o* say?"),
      say("Tell the story in one go: he wants to stay, but she doesn’t want to, because she needs to work.", { pt: "Ele quer ficar, mas ela não quer, porque precisa trabalhar." }, "Three short sentences, and two small words to hold them together.", "Say the three parts one by one. Then join them with *mas* and *porque*."),
      say("All you know about *nadar* is that it means “to swim”. What can you say with it already, and why?", { model: "*Quero nadar. Você quer nadar? Ela precisa nadar.* It has its “to” in it, so it fits wherever *ficar* or *comer* does." }, "Each new word like that gives you a dozen sentences.", "Put it after *quero*. Then after *precisa*. Does it have to change?", { fresh: "nadar" }),
      say("Listen, then answer in Portuguese: no, and what you want to speak.", { pt: "Não, quero falar português." }, "The question was “Do you want to speak English with me?”", "“No”, and then “I want to speak …”", { hear: "Você quer falar inglês comigo?" }),
      say("Which would you find harder to do without for a day in Brazil, *não* or *mas*? Say why.", { model: "*Não*. Without *mas* I can still say two short sentences. Without *não* I can’t say no, or that something isn’t so." }, "There’s no right answer here, only a good reason.", "Try to turn down an invitation without each of them."),
      say("Say one thing you want to do today and one thing you need to do. Make them true.", { pt: "Quero ficar aqui, mas preciso trabalhar." }, "This is only one way. Yours should be about your own day.", "*Quero …*, *mas preciso …*"),
      say("Somebody asks what you’ve learned this week. Tell them that you want to speak Portuguese, that it’s difficult, and that it’s possible.", { pt: "Quero falar português. É difícil, mas é possível." }, "Six lessons ago, you had none of these words.", "Three small sentences. Join the last two with *mas*.")
    ]]
  ];
})();
if (typeof module !== "undefined") module.exports = WeekTests;
