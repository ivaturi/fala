// Every Portuguese word the app uses, and roughly how it sounds to an English ear. The part between stars carries the weight.
// The test checks that no word is missing here, and that no question uses one before it has been taught.
const Words = (() => {
  const SOUNDS = {
    // Lesson 1
    normal: "nor-*mau*", total: "toh-*tau*", é: "eh", importante: "eem-por-*tahn*-chee", não: "nau", possível: "poh-*see*-vew", flexível: "flek-*see*-vew",
    pra: "prah", mim: "meeng", mas: "mahs",
    // Lesson 2
    quero: "*keh*-roo", falar: "fah-*lahr*", português: "por-too-*gays*", japonês: "zhah-poh-*nays*", inglês: "een-*glays*", agora: "ah-*goh*-rah", aqui: "ah-*kee*",
    // Lesson 3
    com: "kohng", você: "voh-*say*", sim: "seeng", e: "ee", comer: "koh-*mehr*",
    // Lesson 4
    quer: "kehr", ficar: "fee-*kahr*", comigo: "koh-*mee*-goo", eu: "*eh*-oo", também: "tahm-*beng*",
    // Lesson 5
    fazer: "fah-*zehr*", isso: "*ee*-soo", muito: "*mooyn*-too", difícil: "jee-*fee*-seew", porque: "poor-*kay*",
    // Lesson 6
    hoje: "*oh*-zhee", ela: "*eh*-lah", ele: "*ay*-lee", preciso: "preh-*see*-zoo", precisa: "preh-*see*-zah", trabalhar: "trah-bah-*lyahr*",
    // Only in quizzes, always with their meaning
    visível: "vee-*zee*-vew", legal: "leh-*gau*", ideal: "ee-deh-*au*", cantar: "kahn-*tahr*", chinês: "shee-*nays*", beber: "beh-*behr*", café: "kah-*feh*",
    dançar: "dahn-*sahr*", viajar: "vee-ah-*zhahr*", fácil: "*fah*-seew", interessante: "een-teh-reh-*sahn*-chee", estudar: "ees-too-*dahr*", descansar: "des-kahn-*sahr*",
    terrível: "teh-*hee*-vew", cozinhar: "koh-zee-*nyahr*", esperar: "ees-peh-*rahr*", necessário: "neh-seh-*sah*-ree-oo", nadar: "nah-*dahr*"
  };
  const of = text => text.toLowerCase().match(/[a-zà-ü]+/g) || [];
  // How a sentence sounds, with its commas and stops: "Quero comer, e você?" -> "keh-roo koh-mehr, ee voh-say, going up"
  function sound(text) {
    const said = text.toLowerCase().replace(/[a-zà-ü]+/g, w => SOUNDS[w] || w);
    const up = /\?$/.test(said);
    return said.replace(/[?.]+$/, "").replace(/\?/g, ".") + (up ? ", going up" : "");
  }
  const bold = said => said.replace(/\*(.+?)\*/g, "<b>$1</b>");
  // Portuguese inside an English sentence is written between stars in the lessons and quizzes.
  const mark = text => text.replace(/\*(.+?)\*/g, `<i lang="pt-BR">$1</i>`);
  return { SOUNDS, of, sound, mark, html: text => bold(sound(text)) };
})();
if (typeof module !== "undefined") module.exports = Words;
