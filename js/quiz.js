// Plays one quiz, and lists them. A wrong tap gets a question that leads back, never a cross, and what was missed returns at the end.
const Quiz = (() => {
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // As in Fika: locked, open, every question asked with some still to come back, or all right.
  const STATES = { locked: "locked", open: "open", some: "some left", all: "every question right" };
  function menu(app) {
    const circle = q => {
      const state = Quizzes.stateOf(q), label = `aria-label="${q.set.name}, ${Quizzes.STEPS[q.step - 1]}: ${state === "locked" ? `opens ${Quizzes.locked(q)}` : STATES[state]}"`;
      return state === "locked" ? `<span role="img" ${label}><i>${q.step}</i></span>` : `<a class="${state}" href="#/quiz/${q.id}" ${label}><i>${q.step}</i></a>`;
    };
    const row = set => {
      const quizzes = Quizzes.stepsOf(set), wait = quizzes.every(q => Quizzes.stateOf(q) === "locked");
      return `<li class="${wait ? "" : "now"}"><span class="n">${set.kind === "lesson" ? set.n : ""}</span><span>${set.kind === "lesson" ? Lessons.list[set.n - 1].about : "the week test"}</span>${wait
        ? `<span class="n">${Quizzes.locked(quizzes[0])}</span>` : `<span class="steps">${quizzes.map(circle).join("")}</span>`}</li>`;
    };
    app.innerHTML = `<header class="top"></header><h1 class="heading">quizzes</h1>
      <p class="lead">1 look, 2 try, 3 explain. Each is harder than the last, and opens when every question before it is right.</p>
      ${Course.weeks.map(w => `<h2 class="group">week ${w.n}</h2><ul class="sets">${Quizzes.setsOf(w).map(row).join("")}</ul>`).join("")}
      <ul class="key">${Object.entries(STATES).map(([state, label]) => `<li class="${state}"><i aria-hidden="true">${state === "locked" ? 1 : ""}</i>${label}</li>`).join("")}</ul>`;
  }

  function open(app, { id, set, step, questions }) {
    const $ = q => app.querySelector(q), name = Quizzes.STEPS[step - 1], last = step === set.steps.length;
    // Round 0 asks every question. What was missed comes back, round after round, until each one is right.
    let at = Store.quizPlace(id) || { round: 0, step: 0, asked: questions.map((_, i) => i), missed: [] };
    const save = () => Store.quizLeftAt(id, at);
    const miss = () => { const i = at.asked[at.step]; if (!at.missed.includes(i)) at.missed.push(i); save(); };
    const forward = () => { at.step++; save(); at.step < at.asked.length ? show() : roundEnd(); };

    function draw(stage, left, right) {
      Speech.stop();
      app.innerHTML = `<header class="top"><a href="#/quizzes">‹ quizzes</a><span>${set.kind} ${set.n} · ${name}</span></header>${Lesson.bar(Math.min(at.step + 1, at.asked.length), at.asked.length)}
        <div class="stage quiz">${stage}</div><nav class="bottom"><button class="back" ${left ? "" : "hidden"}>${left}</button><span></span><button id="next">${right}</button></nav>`;
      scrollTo(0, 0);
    }
    const hint = q => at.round && q.again ? Lesson.note(q.again) : "";
    // Something to listen to. Where there's no voice, how it sounds is shown, so that the question can still be answered.
    const listen = q => { if (q.hear) Speech.listen(app, q.hear, `It sounds like: ${Words.html(q.hear)}`); };

    function show() {
      const q = questions[at.asked[at.step]], ask = `<p class="ask">${Words.mark(q.ask)}</p>${q.hear ? Speech.links : ""}`;
      ({ pick, say, build })[q.kind](q, ask);
    }

    function pick(q, ask) {
      draw(`${ask}<div class="choices">${shuffle([...q.options]).map(([text, nudge]) => `<button data-i="${q.options.findIndex(o => o[0] === text)}">${Words.mark(text)}</button>`).join("")}</div><div class="found" aria-live="polite"></div>`, "", "next");
      listen(q);
      const next = $("#next"), buttons = [...app.querySelectorAll("[data-i]")];
      next.style.visibility = "hidden";
      next.onclick = forward;
      for (const b of buttons) b.onclick = () => {
        const nudge = q.options[b.dataset.i][1];
        if (nudge) { miss(); b.classList.add("out"); $(".found").innerHTML = Lesson.note(nudge); return; }
        for (const x of buttons) { x.disabled = true; x.classList.add(x === b ? "right" : "out"); }
        $(".found").innerHTML = Lesson.note(q.text);
        next.style.visibility = "visible";
      };
    }

    function say(q, ask) {
      draw(ask + Lesson.later(hint(q)), "", "say it, then check");
      listen(q);
      $("#next").onclick = () => {
        const mine = q.pt ? Lesson.pt(q.pt) + Speech.links : `<p class="small">one way to say it</p><p class="model">${Words.mark(q.model)}</p>`;
        draw(`<p class="ask">${Words.mark(q.ask)}</p>${Lesson.later(mine + Lesson.note(q.text))}`, "not quite", "that’s it");
        if (q.pt) Speech.listen(app, q.pt)();
        $(".back").onclick = () => { miss(); forward(); };
        $("#next").onclick = forward;
      };
    }

    function build(q, ask) {
      const want = q.pt.split(" "), bare = w => w.replace(/[.,?]/g, ""), same = (a, b) => bare(a).toLowerCase() === bare(b).toLowerCase();
      const tray = [...new Set([...want.map(w => bare(w).toLowerCase()), ...q.extra])].sort((a, b) => a.localeCompare(b, "pt"));
      let count = 0;
      draw(`${ask}<p class="pt built" lang="pt-BR" aria-live="polite"></p><div class="found" aria-live="polite">${hint(q)}</div><div class="tray">${tray.map(w => `<button data-w="${w}" lang="pt-BR">${w}</button>`).join("")}</div>`, "", "next");
      const next = $("#next");
      next.style.visibility = "hidden";
      next.onclick = forward;
      app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => {
        if (!same(b.dataset.w, want[count])) { miss(); $(".found").innerHTML = Lesson.note(q.again); return; }
        $(".built").textContent = want.slice(0, ++count).join(" ");
        $(".found").innerHTML = "";
        if (count < want.length) return;
        $(".found").innerHTML = `<p class="sounds">${Words.html(q.pt)}</p>${Speech.links}${Lesson.note(q.text)}`;
        $(".tray").remove();
        Speech.listen(app, q.pt)();
        next.style.visibility = "visible";
      });
    }

    // The end of a round: say what comes back, or, when every question is right, what opens.
    function roundEnd() {
      const left = at.missed.length, n = questions.length;
      Store.take(id, !left);
      if (!left) Store.quizLeftAt(id, null);
      draw(`<p class="ask">${!left ? "Every question is right." : at.round ? `${left} still to go.` : `${n - left} of ${n} on the first try.`}</p>${Lesson.note(
        left ? `${left === 1 ? "The one you missed comes" : `The ${left} you missed come`} back now.`
        : !last ? `Next, ${Quizzes.STEPS[step]}: ${Quizzes.ABOUT[step]}.`
        : set.kind === "week" ? `That’s all three. Week ${set.n} holds together.` : "That’s all three. This lesson is yours.")}`, left ? "later" : "all quizzes", left ? "carry on" : last ? "done" : `next: ${Quizzes.STEPS[step]}`);
      $(".back").onclick = () => { location.hash = "#/quizzes"; };
      $("#next").onclick = () => {
        if (!left) { location.hash = last ? "#/" : `#/quiz/${Quizzes.idOf(set, step + 1)}`; return; }
        at = { round: at.round + 1, step: 0, asked: [...at.missed].sort((a, b) => a - b), missed: [] };
        save();
        show();
      };
    }
    // Left at the end of a round: say again what comes back.
    at.step < at.asked.length ? show() : roundEnd();
  }
  return { menu, open };
})();
