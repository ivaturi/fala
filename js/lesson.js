// One lesson, one screen a step. Think, say it aloud, then check. No timer, no typing.
const Lesson = (() => {
  const later = html => `<div class="answer">${html}</div>`;
  const pt = text => `<p class="pt" lang="pt-BR">${text}</p><p class="sounds">${Words.html(text)}</p>`;
  const note = text => text ? `<p class="say">${Words.mark(text)}</p>` : "";
  const bar = (at, total) => `<div class="line" role="img" aria-label="Step ${at} of ${total}"><i style="width:${at / total * 100}%"></i></div>`;

  function open(app, n) {
    const { steps } = Lessons.list[n - 1], $ = q => app.querySelector(q);
    // What didn't come is asked once more a few steps later, without a word about it. Those extra steps are only kept until you leave.
    const queue = steps.map((s, i) => ({ s, i })), again = new Set();
    let at = Math.min(Store.stepIn(n), steps.length - 1);
    const come = () => { const now = queue[at]; if (now.again || again.has(now.i)) return; again.add(now.i); queue.splice(Math.min(at + 4, queue.length - 1), 0, { ...now, again: true }); };

    function draw(stage, left, right, cls = "") {
      Speech.stop();
      app.innerHTML = `<header class="top"><span>lesson ${n}</span></header>${bar(at + 1, queue.length)}
        <div class="stage ${cls}">${stage}</div><nav class="bottom"><button class="back">${left}</button><button id="next">${right}</button></nav>`;
      scrollTo(0, 0);
    }
    const back = () => { if (!at) return location.hash = "#/"; at--; show(); };
    const forward = () => { at++; show(); };

    function show() {
      const { s, i } = queue[at];
      Store.leftAt(n, i);
      if (s.kind === "ask") return ask(s);
      if (s.kind === "meet") {
        draw(`<p class="small">${s.en}</p>${pt(s.pt)}${Speech.links}${note(s.text)}`, "back", "next");
        Speech.listen(app, s.pt);
      } else draw(`<p class="ask">${s.title}</p>${note(s.text)}`, "back", s.kind === "end" ? "done" : "next");
      $(".back").onclick = back;
      $("#next").onclick = () => {
        if (s.kind !== "end") return forward();
        Store.finish(n);
        location.hash = "#/";
      };
    }

    function ask(s) {
      draw(`<p class="small">How would you say</p><p class="ask">${s.en}</p>${later(`<button class="link" id="pieces">break it down</button>`)}`, "back", "say it, then check");
      $(".back").onclick = back;
      $("#pieces").onclick = () => pieces(s);
      $("#next").onclick = () => {
        draw(`<p class="small">How would you say</p><p class="ask">${s.en}</p>${later(pt(s.pt) + Speech.links + note(s.note))}`, "not quite", "that’s it", "asked");
        Speech.listen(app, s.pt)();
        $(".back").onclick = () => { come(); pieces(s); };
        $("#next").onclick = forward;
      };
    }

    // Smaller questions, then the whole again. Never a cross.
    function pieces(s) {
      draw(`<p class="small">One piece at a time. Say it, then tap it.</p><p class="ask">${s.en}</p><ul class="pieces">${s.parts.map(([en], k) =>
        `<li><button data-k="${k}"><span>${en}</span><em>check</em></button></li>`).join("")}</ul>`, "back", "now the whole thing", s.parts.length > 6 ? "many" : "");
      app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        const piece = s.parts[b.dataset.k][1];
        b.lastElementChild.outerHTML = `<b lang="pt-BR">${piece}</b>`;
        Speech.say(piece, () => {}, .8);
      });
      $(".back").onclick = $("#next").onclick = () => ask(s);
    }
    show();
  }
  return { open, pt, note, later, bar };
})();
