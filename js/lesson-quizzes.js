// Three quizzes for each lesson: look, try, explain. The kinds of question are in questions.js.
const LessonQuizzes = (() => {
  const { pick, say, build } = Questions;
  return [
    // Lesson 1
    [[
      pick("Listen. What is being said?", ["It is not possible for me.", ["It is possible for me.", "What came before *é*? Listen to the very start."], ["It is not important for me.", "The start was right. Now the middle: did it end in chee, or in vew?"]],
        "*Não é possível pra mim.* *Não* at the front, and the soft w at the end of *possível*.", { hear: "Não é possível pra mim." }),
      pick("*Normal*, *total*, *possível*. What does the l do in all three?", ["It turns into a soft w.", ["It sounds as in English.", "Say cow, then say *normal* the Brazilian way. Where does your tongue end up?"], ["It isn’t said at all.", "Say cow slowly. What do your lips do at the end?"]],
        "Your lips close in, and your tongue stays down."),
      pick("*É importante.* *É importante?* What makes the second one a question?", ["Your voice rises at the end.", ["The words change places.", "Put the two side by side. Has any word moved?"], ["There is an extra word.", "Count the words in each. Is one longer?"]],
        "Same words, same order. Only the tune is different."),
      pick("*Não, não é normal.* What does each *não* mean?", ["No, and then not.", ["No, both times.", "Say the whole sentence in English. Which word comes right before normal?"], ["Not, both times.", "Say it in English. How do you begin?"]],
        "One Portuguese word does the work of two English ones. The second is the one next to *é*.")
    ], [
      say("You can say “It is important for me.” Now say “It is not important for me.”", { pt: "Não é importante pra mim." }, "One word at the front, and the rest stays as it was.", "Say it without the not first. Then: what goes right before *é*?"),
      say("Possible is *possível* and flexible is *flexível*. What would visible be?", { pt: "visível" }, "The end is the one you know. Between two vowels, a single *s* sounds like z.", "What does -ible turn into? Put it after *vis*.", { fresh: "visível vis" }),
      say("Brazilians say *legal* for cool. How would you ask “Is it cool?”", { pt: "É legal?" }, "The *l* at the end is a soft w here too.", "How did you ask “Is it normal?” Swap one word.", { fresh: "legal" }),
      say("*Ideal* is written as in English. Say “It is ideal, but it is not possible.”", { pt: "É ideal, mas não é possível." }, "It’s the frame of the lesson’s last sentence, with two pieces changed.", "Take it in halves. It is ideal. Then: but it is not possible.", { fresh: "ideal" })
    ], [
      say("A friend looks at *É normal* and asks which word means “it”, and which means “is”. What do you tell them?", { model: "There’s only one word for both. *É* already means “it is”." }, "Portuguese leaves the “it” unsaid.", "How many words are there before *normal*?"),
      say("Somebody says that a question in Portuguese turns the words around, as in English. How would you show them it isn’t so?", { model: "Say *É normal.* Then *É normal?* Nothing has moved. Only the voice went up." }, "English swaps “it is” into “is it”. Portuguese has nothing to swap.", "Take one sentence. Say it as a fact, then as a question. What changed?"),
      say("A friend asks you over on Saturday, and you can’t come. Tell them it isn’t possible for you, but it is important.", { pt: "Não é possível pra mim, mas é importante." }, "A sentence for a real evening, out of pieces from one lesson.", "Two halves with a “but” between them. What’s the first half in English?"),
      say("You said *flexível* before anyone gave it to you. How could you know it, and how sure can you be with the next word?", { model: "Possible is *possível*, so -ible often turns into -ível. Often isn’t always, so I’d try it, then listen for it." }, "A pattern gives you a good first guess, and a listener tells you if it holds.", "Which word did you already have that ends the same way? And does one pattern fit every word?")
    ]],
    // Lesson 2
    [[
      pick("Listen. What is being said?", ["I do not want to speak English.", ["I want to speak English.", "Which word came first?"], ["I do not want to speak Portuguese.", "How did the last word begin: with een, or with por?"]],
        "*Não quero falar inglês.*", { hear: "Não quero falar inglês." }),
      pick("*Quero* means “I want”. What tells you that it’s I?", ["The o at the end.", ["Nothing. You have to add a word for I.", "You said *Quero falar*. Did you say a word for I?"], ["The first letters.", "Those carry the wanting. What’s left of the word after them?"]],
        "One letter does what English needs a word for."),
      pick("*Falar* means “to speak”. Where is the “to”?", ["In the ending.", ["In *quero*.", "Say *É importante falar português*. There’s no *quero* in it. Is the “to” still there?"], ["Nowhere. Brazilians just leave it out.", "How would you say only “to speak”? What does that word end in?"]],
        "The *ar* at the end is the “to”."),
      pick("What does the last o in *quero* sound like?", ["The oo in moon.", ["The o in go.", "Say it slowly: keh-roo. Which English word ends like that?"], ["Nothing. It’s silent.", "Then *quero* would stop at the r. Say it once more."]],
        "At the end of a word, a plain *o* is a short oo.")
    ], [
      say("Say “It is not possible to speak English here.”", { pt: "Não é possível falar inglês aqui." }, "*Falar inglês aqui* is one block. It fits after nearly anything.", "Start with “It is not possible.” Then add what isn’t possible, and where."),
      build("I do not want to speak Portuguese now.", "Não quero falar português agora.", "é inglês", "*Não* first, right before what you don’t do.", "Which word says no, and what does it stand right before?"),
      say("Portuguese is *português*, English is *inglês*. Chinese starts with *chin*. What is it?", { pt: "chinês" }, "A *ch* in Portuguese sounds like sh.", "What do *português* and *inglês* end in? Put it after *chin*.", { fresh: "chinês chin" }),
      say("*Cantar* means “to sing”. Say “I want to sing now.”", { pt: "Quero cantar agora." }, "One new word, and the rest was yours already.", "How do you say “I want to speak now”? Swap one word.", { fresh: "cantar" })
    ], [
      say("Somebody hears *Quero falar* and asks why you never said “I” or “to”. What do you tell them?", { model: "Both are in the endings. The *o* in *quero* is I, and the *ar* in *falar* is to." }, "English puts small words in front. Portuguese likes to do it at the end.", "Look at the last letters of each word. What does each of them add?"),
      say("“To make a sentence negative, put *não* at the very start,” says a friend. In *É possível, mas é normal*, you want only the second half to be negative. What is a better rule?", { model: "Put *não* right before the word it says no to: *É possível, mas não é normal*." }, "It stands before *é* or *quero*, wherever they are.", "Say “It is possible, but it is not normal.” Where did *não* go?"),
      say("You walk into a shop in Rio, and somebody greets you in English. Tell them what you want to speak, and that it’s important to you.", { pt: "Quero falar português. É importante pra mim." }, "Two short sentences are as good as one long one.", "What do you want? Then start a new sentence: it is …"),
      say("“I want to speak Portuguese here.” “It is important to speak Portuguese here.” Say both. What stays the same, and why can you move it?", { model: "*Quero falar português aqui. É importante falar português aqui.* The last three words are one block, “to speak Portuguese here”. It fits after anything that asks for it." }, "Blocks that move whole are how a few words become many sentences.", "Say the first one. Now keep the last three words, and change only what’s before them.")
    ]],
    // Lesson 3
    [[
      pick("Listen. What is being said?", ["Is it important for you?", ["It is important for me.", "Listen to the end. Did the voice go up? And which word was last?"], ["Is it important with you?", "What stood right before *você*: *pra* or *com*?"]],
        "*É importante pra você?*", { hear: "É importante pra você?" }),
      pick("*E* and *é*: what’s the difference?", ["*E* is “and”. *É* is “it is”.", ["*E* is “it is”. *É* is “and”.", "Say “It is normal.” Which sound do you start with, eh or ee?"], ["None. The accent is only for looks.", "Say *é normal*, then *e você*. Does your mouth open as wide?"]],
        "*E* sounds like ee, and *é* like eh."),
      pick("*Com*, *sim*, *mim*. What does the m do?", ["It sends the sound through your nose.", ["Your lips close on it, as in ham.", "Say *mim* the Brazilian way and hold it. Are your lips shut?"], ["Nothing. It’s silent.", "Pinch your nose and say *sim*. Does something get stuck?"]],
        "You hear it in the vowel before it."),
      pick("*Falar*, *comer*. What do the endings do?", ["They mean “to”.", ["They tell you it’s I.", "Say *quero comer*. Which of the two words has the I in it?"], ["They ask a question.", "Say *Quero comer.* Was that a question?"]],
        "Some words do it with *ar*, others with *er*.")
    ], [
      say("Say “It is important to speak Portuguese with you.”", { pt: "É importante falar português com você." }, "The block from *quero falar português com você*, moved whole.", "Say “I want to speak Portuguese with you.” Now change only the beginning."),
      build("It is possible for me. And for you?", "É possível pra mim. E pra você?", "com mas", "*É* with its accent, then *e* without.", "Two short sentences. The second begins with “and”."),
      say("*Beber* means “to drink”. Say “I want to drink, and you?”", { pt: "Quero beber, e você?" }, "It works just like *comer*.", "How did you say “I want to eat, and you?” Swap one word.", { fresh: "beber" }),
      say("*Café* is coffee. Say “Coffee for me, and for you?”", { pt: "Café pra mim, e pra você?" }, "That will do, across any counter.", "How do you say “for me”? And “for you”?", { fresh: "café" })
    ], [
      say("You said *pra você* before anybody gave it to you. Where did it come from?", { model: "I had *pra* from *pra mim*, and *você* from *com você*. The pieces don’t change, so I can move them." }, "Every new piece works with all the old ones.", "In which sentence did you first use *pra*? And *você*?"),
      say("A friend wants to say “I want to eat with you” and says *Quero comer e você*. What did they say, and what’s missing?", { model: "They said “I want to eat and you”. “With” is *com*: *Quero comer com você*." }, "One small word changes who’s at the table.", "What does *e* mean? And how do you say “with”?"),
      say("Somebody starts talking to you in Portuguese just as you have to run. Tell them you want to speak with them, but that it isn’t possible now.", { pt: "Quero falar com você, mas não é possível agora." }, "Then come back tomorrow and do it.", "Start with what you want. Then “but”, and what isn’t possible."),
      say("Somebody says that the accent on *é* makes no difference. Make one sentence with both *e* and *é*, and say what would go wrong without it.", { model: "*É normal, e é importante*: it is normal, and it is important. Without the accent you couldn’t tell “and” from “it is”." }, "The accent is there to be heard, as well as seen.", "Join “it is normal” and “it is important” with “and”.")
    ]],
    // Lesson 4
    [[
      pick("Listen. What is being said?", ["Don’t you want to stay?", ["Do you want to stay?", "Was there a word between *você* and *quer*?"], ["Don’t you want to eat?", "Listen to the last word: did it end in kahr or in mehr?"]],
        "*Você não quer ficar?*", { hear: "Você não quer ficar?" }),
      pick("*Quero*, *você quer*. What changed?", ["The o is gone, because it isn’t I any more.", ["An ending was added for you.", "Count the letters in *quero* and in *quer*. Which is longer?"], ["Nothing. *Quer* is just quicker to say.", "Who does the wanting in *quero*?"]],
        "Take away the I, and the *o* goes with it."),
      pick("*Você quer comer?* means “Do you want to eat?” Where is the “do”?", ["There isn’t one.", ["In *quer*.", "Say “You want to eat.” Is *quer* in there too, without any “do”?"], ["In *você*.", "Say “with you”. Is there a “do” in it?"]],
        "Your voice goes up, and that’s all."),
      pick("When would you say *eu quero*, and not only *quero*?", ["When it matters that it’s me, and not somebody else.", ["Always. *Quero* alone is wrong.", "How did you say “I want to speak Portuguese” in lesson 2?"], ["Only when I ask a question.", "*Eu quero ficar, e você?* Which half has the *eu*, and which half asks?"]],
        "*Quero* already says I. *Eu* makes it louder.")
    ], [
      say("Say “Do you want to speak English with me?”", { pt: "Você quer falar inglês comigo?" }, "*Comigo* closes the sentence, just as *com você* did.", "Say “You want to speak English.” Let your voice stay up, and add “with me”."),
      build("You want to stay, but it is not possible for me.", "Você quer ficar, mas não é possível pra mim.", "quero comigo", "The first half is about you, so *quer* has no *o*.", "Who wants something here? Which of the two, *quero* or *quer*, fits them?"),
      say("*Dançar* means “to dance”. Say “Do you want to dance with me?”", { pt: "Você quer dançar comigo?" }, "Useful from the first evening.", "How did you ask “Do you want to eat with me?” Swap one word.", { fresh: "dançar" }),
      say("*Viajar* means “to travel”. Say “I want to travel too.”", { pt: "Eu também quero viajar." }, "I too, and then the rest.", "What comes right after *eu*? Then say what you want.", { fresh: "viajar" })
    ], [
      say("A beginner says *Você quero comer?* What went wrong, and how would you explain it?", { model: "The *o* in *quero* means I, so they said “you” and “I” at once. With *você* it goes: *Você quer comer?*" }, "You never needed a table of endings to know that.", "What does the *o* at the end of *quero* tell you?"),
      say("You and a friend are at a party. They want to stay, and you don’t. Tell them so in one sentence.", { pt: "Você quer ficar, mas eu não quero." }, "Here *eu* matters: it sets you against *você*.", "Say what they want first. Then “but”, and you."),
      say("Why can *quero* stand alone, while *quer* likes to have *você* with it?", { model: "*Quero* can only be I. *Quer* doesn’t say who, so *você* does." }, "When it’s clear who is meant, people do drop *você* as well: *Quer comer?*", "If you only hear *quer*, do you know who wants something?"),
      say("You’re staying here to eat, and would like company. Say what you want, then ask whether they want to eat with you.", { pt: "Eu quero comer aqui. Você quer comer comigo?" }, "Yours may be longer or shorter. If it says both things, it works.", "Two sentences: one about you, and one that asks.")
    ]],
    // Lesson 5
    [[
      pick("Listen. What is being said?", ["That is not difficult.", ["That is very difficult.", "What stood between *isso* and *é*?"], ["That is not possible.", "Did the last word start with jee, or with poh?"]],
        "*Isso não é difícil.*", { hear: "Isso não é difícil." }),
      pick("*Isso é importante.* *É importante.* What does *isso* add?", ["It points at something: that.", ["It makes it stronger: very.", "What did *isso* mean in *Quero fazer isso*?"], ["It turns it into a question.", "Does your voice go up in *Isso é importante*?"]],
        "Without it, you say “it is important”. With it, “that is important”."),
      pick("Listen to *muito*. What do you hear that isn’t written?", ["An n.", ["An l.", "Put a finger on your nose as you say it. Does it hum?"], ["Nothing. It sounds just as it’s written.", "Say moo-ee-too, then listen again. Is it the same?"]],
        "Nobody writes it, and everybody says it.", { hear: "muito" }),
      pick("*Difícil* starts with jee. Which word you know had a letter that changed in the same way?", ["*Importante*: its t turned into ch.", ["*Normal*: its l turned into w.", "That one changes at the end of a word. Which one changes right before an ee sound?"], ["*Quero*: its o turned into oo.", "That’s a vowel. Which consonant went soft before an ee sound?"]],
        "Before an ee sound, *d* becomes j and *t* becomes ch, in most of Brazil.")
    ], [
      say("Say “That is very important for you.”", { pt: "Isso é muito importante pra você." }, "Small pieces around one long word.", "Start with “that is”. How important? And for whom?"),
      build("I want to stay because it is important.", "Quero ficar porque é importante.", "mas isso", "*Porque* joins the two halves with nothing else between them.", "What do you want? Which word gives the reason?"),
      say("*Fácil* means “easy”. Say “That is very easy for me.”", { pt: "Isso é muito fácil pra mim." }, "The *l* does what it always does.", "Say “That is very difficult for me” first.", { fresh: "fácil" }),
      say("*Interessante* is “interesting”. Say “I want to do that because it is very interesting.”", { pt: "Quero fazer isso porque é muito interessante." }, "It ends like *importante*, with a chee.", "What do you want to do? Then “because it is very …”", { fresh: "interessante" })
    ], [
      say("Finish *Quero ficar…* twice, once with *mas* and once with *porque*. What does each word promise the listener?", { model: "*Quero ficar, mas não é possível. Quero ficar porque é importante.* *Mas* promises something that stands in the way, and *porque* promises a reason." }, "One word, and they know what’s coming.", "I want to stay, but … I want to stay because …"),
      say("One friend says *isso* means “this”. Another says it means “that”. Who is right?", { model: "Both. *Isso* is whatever we’re looking at or talking about. English makes you choose between the two, and *isso* doesn’t." }, "Books also have *isto* for “this”. In everyday talk, *isso* does both jobs.", "Hold something up, then point at something further away. Could you say *isso* both times?", { fresh: "isto" }),
      say("Somebody says Portuguese is difficult, and offers to go on in English. Agree with the first part, but say what you want.", { pt: "É difícil, mas quero falar português." }, "Say that with a smile, and you’ve won.", "“It is difficult, but …” What do you want to do?"),
      say("Say “It is difficult”, then “It is difficult to do that.” Which English word has no word of its own in Portuguese, and why?", { model: "*É difícil. É difícil fazer isso.* The word is “to”. It’s already in *fazer*, as in *falar* and *comer*." }, "The *r* at the end gives it away.", "Count the words in “to do that”, then in *fazer isso*.")
    ]],
    // Lesson 6
    [[
      pick("Listen. What is being said?", ["She needs to speak with him.", ["He needs to speak with her.", "Who came first: eh-lah or ay-lee?"], ["She wants to speak with him.", "Was the second word short, or did it have three parts?"]],
        "*Ela precisa falar com ele.*", { hear: "Ela precisa falar com ele." }),
      pick("*Preciso*, *precisa*. Which one is “I need”, and how can you tell?", ["*Preciso*. The o at the end is I, as in *quero*.", ["*Precisa*. The a at the end is I.", "Which letter did *quero* end in?"], ["You can’t, without *eu*.", "How did you say “I want to speak” without *eu*?"]],
        "The *o* does the same job in both."),
      pick("*Você quer*, *ele quer*, *ela quer*. What do you notice?", ["The same word does for all three.", ["It changes for *ela*.", "Look at the last word in each. Is any letter different?"], ["It means “want” all three times, in English too.", "You want, he … What does English add?"]],
        "English says want and then wants. Portuguese keeps *quer*."),
      pick("Listen to *hoje*. What is the h doing?", ["Nothing. It’s silent.", ["It’s breathed, as in hotel.", "Listen again. Is there any air before the oh?"], ["It turns the o into oo.", "Which sound does it start with, oh or oo?"]],
        "An *h* at the start of a Portuguese word is only there to be seen.", { hear: "hoje" })
    ], [
      say("Say “He needs to stay here today.”", { pt: "Ele precisa ficar aqui hoje." }, "Who, what, where, when.", "Say “She needs to stay” first. Now him, and here, and today."),
      build("Do you need to work with her?", "Você precisa trabalhar com ela?", "preciso ele", "*Precisa*, since it isn’t I.", "Who needs to work: I, or you? Which ending does that give?"),
      say("*Estudar* means “to study”. Say “She needs to study, but she wants to eat.”", { pt: "Ela precisa estudar, mas quer comer." }, "One *ela* is enough.", "Two halves. What does she need? But what does she want?", { fresh: "estudar" }),
      say("*Descansar* means “to rest”. Say “You need to rest today.”", { pt: "Você precisa descansar hoje." }, "A kind thing to be able to say.", "Say “You need to work today.” Swap one word.", { fresh: "descansar" })
    ], [
      say("You were given *ela precisa*. How could you know “he needs” without asking?", { model: "*Ele precisa*. *Quer* was the same for *você*, *ela* and *ele*, so I’d expect *precisa* to be as well." }, "A pattern from one word, tried on another.", "What did *quer* do when you went from *ela* to *ele*?"),
      say("You say *Ela quer ficar, mas precisa trabalhar*. A friend puts in a second *ela*: *mas ela precisa trabalhar*. Who’s right?", { model: "Both. Once it’s clear who we’re talking about, the second *ela* can go. Keeping it isn’t wrong." }, "People drop it when nobody could misunderstand.", "Without the second *ela*, could anybody think you meant somebody else?"),
      say("You ring an office. Say that you need to speak with him today, and that it is important for her.", { pt: "Preciso falar com ele hoje. É importante pra ela." }, "*Ele* and *ela* stay as they are after *com* and *pra*.", "First what you need, with whom, and when. Then why, and for whom."),
      say("*Com você*, *com ele*, *com ela*. How would you explain *comigo* to somebody who says *com mim*?", { model: "After *com*, everybody stays as they are, except me: *com* and *mim* have grown into one word, *comigo*." }, "With *pra* nothing grows together: *pra mim*.", "Which of the four doesn’t come apart into two words?")
    ]]
  ];
})();
if (typeof module !== "undefined") module.exports = LessonQuizzes;
