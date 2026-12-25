// Home, the list of lessons, the notebook, settings, sync and versions. Lessons are in lesson.js, quizzes in quiz.js.
(() => {
  const VERSION = "0.1.1";
  const app = document.getElementById("app");
  const $ = q => app.querySelector(q);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const when = date => new Date(date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  // js/theme.js adds the app's name and the sun to every header.
  const top = title => `<header class="top"></header><h1 class="heading">${title}</h1>`;
  const BACK = `<header class="top"><a href="#/settings">‹ settings</a></header>`;   // on the pages that settings opens

  function home() {
    const n = Course.upNext(), quiz = Quizzes.suggest(), lastWeek = Course.weeks.at(-1), written = lastWeek.n;
    const main = n
      ? `<a class="start" href="#/lesson/${n}"><small>week ${Course.weekOf(n).n} · ${Course.levelOf(n).name}</small><b>lesson ${n}</b><span>${Store.stepIn(n) ? "carry on where you left off" : Lessons.list[n - 1].about}</span></a>`
      : `<a class="start" href="#/quizzes"><small>${written === 1 ? "week 1 is done" : `weeks 1 to ${written} are done`}</small><b>you can say it</b><span>The next week is being written. The quizzes and the week test are open.</span></a>`;
    app.innerHTML = `<header class="top"></header>
      <div class="stage home"><h1>fala${Store.DEV ? " <small>dev</small>" : ""}</h1><p class="note">learn to speak Brazilian Portuguese by building sentences</p>
      ${main}${quiz ? `<a class="quiet" href="#/quiz/${quiz.id}">${quiz.set.name}: ${Quizzes.STEPS[quiz.step - 1]}</a>` : ""}<a class="quiet" href="#/lessons">all 13 weeks</a></div>
      <nav class="bottom quietly"><span><a href="#/notebook">notebook</a><a href="#/quizzes">quizzes</a></span></nav>`;
  }

  // Every lesson that is written, and what the weeks after them will let you say.
  function lessons() {
    const f = Store.finished(), next = Course.upNext();
    let week = 0;
    const row = n => {
      const text = `<span class="n">${n}</span><span>${Lessons.list[n - 1].about}</span><span class="n">${f[n] ? when(f[n]) : n === next ? "next" : ""}</span>`;
      return `<li class="${f[n] ? "past" : n === next ? "now" : ""}">${f[n] || n === next ? `<a href="#/lesson/${n}">${text}</a>` : `<div>${text}</div>`}</li>`;
    };
    app.innerHTML = `${top("13 weeks")}<p class="lead">Six lessons a week, then a test. For the weeks still to come, this is what you’ll be able to say.</p>
      ${Course.levels.map(level => `<h2 class="group">level ${level.n} · ${level.name}</h2>${level.weeks.map(w => { week = w.n; return `<ol class="lessons" aria-label="Week ${w.n}">${w.lessons.map(row).join("")}</ol>`; }).join("")}
        <ul class="coming">${level.coming.map(s => `<li><span class="n">week ${++week}</span><span>${s}</span></li>`).join("")}</ul>`).join("")}`;
  }

  // What you've gathered, newest first: one line per lesson, with its sentence and its pieces folded underneath.
  function notebook() {
    const f = Store.finished(), done = Object.keys(f).map(Number).filter(n => Lessons.list[n - 1]).sort((a, b) => b - a);
    const line = (pt, en) => `<li><button data-hear="${pt}"><span lang="pt-BR">${pt}</span><small>${en}</small></button></li>`;
    app.innerHTML = `${top("notebook")}${!done.length ? `<p class="lead">Nothing here yet. The pieces gather here as you finish each lesson.</p>`
      : `<p class="lead" role="status">Tap anything to hear it.</p>${done.map((n, i) => { const { about, sentence: [en, pt] } = Lessons.list[n - 1], pieces = Lessons.pieces(n);
        return `<details class="gathered" ${i ? "" : "open"}><summary><span class="n">${n}</span><span>${about}</span><span class="n">${pieces.length} pieces</span></summary>
          <ul class="words"><li class="whole"><button data-hear="${pt}"><span lang="pt-BR">${pt}</span><small>${en}</small></button></li>${pieces.map(p => line(...p)).join("")}</ul></details>`; }).join("")}`}`;
    app.querySelectorAll("[data-hear]").forEach(b => b.onclick = () => Speech.say(b.dataset.hear, () => { $(".lead").textContent = "No Brazilian voice on this device."; }));
  }

  // What went wrong, in plain words.
  function why(e) {
    if (e.status === 401) return "GitHub didn't accept that token. Check that you copied all of it, and that it hasn't expired.";
    if (e.open) return "Your learning repo is public, so anyone could read your progress. Make it private on GitHub first, then connect.";
    if (e.status === 403 || e.status === 404) return "That token can't save in a private repo called learning. Check that you have one, and that the token has access to it, with Contents: read and write.";
    if (e.status === 0) return "Couldn't reach GitHub. Check that you're online and try again.";
    return `That didn't work (${e.message}).`;
  }

  // Settings, laid out as in every app: customize, sync and launchpad; what only Fala has; version and sources. The look is /settings.css, on the launchpad's site.
  const row = (to, text, note = "") => `<a class="s-row" href="${to}"><span>${text}</span><span class="s-note">${note} &nbsp;→</span></a>`;
  // The theme, the texture and the typeface have a page of their own, filled by /looks.js. The row is hidden where the themes can't be loaded.
  function customize() {
    if (!FalaTheme.available) return settings();
    app.innerHTML = `<div class="settings">${BACK}<h1 class="heading">customize</h1><div id="looks"></div></div>`;
    Looks.show($("#looks"), FalaTheme);
  }
  function settings() {
    app.innerHTML = `<div class="settings">${top("settings")}
      ${FalaTheme.available ? `<div class="s-group">${row("#/customize", "customize", Looks.name(FalaTheme))}</div>` : ""}
      <div class="s-group">${row("#/sync", "github sync", { repo: "connected", "": "not connected" }[Store.savesTo()])}${row("/", "launchpad", "your other apps")}</div>
      <p class="s-label">sound</p>
      <button class="s-row" id="voice"><span>brazilian voice<small id="voice-note">no sound? turn off silent mode and turn the volume up</small></span><span class="s-note">try it</span></button>
      <div class="s-group">${row("#/versions", `fala ${VERSION}${Store.DEV ? " dev" : ""}`, "release notes")}${row("#/sources", "sources")}</div></div>`;
    $("#voice").onclick = () => Speech.say("Você quer falar português comigo?", () => { $("#voice-note").textContent = "there's no brazilian voice on this device"; });
  }
  function sources() {
    app.innerHTML = `<div class="settings">${BACK}<h1 class="heading">sources</h1>
      <p class="s-print">Lessons and quizzes are written for Fala, after the Michel Thomas way of teaching. Nothing in them is copied from the published courses, and Fala has no connection to them. The <a href="https://github.com/ivaturi/fala" target="_blank" rel="noopener">code</a> is MIT licensed.</p>
      <p class="s-print">Fala speaks with your phone's own Brazilian voice.</p>
      <p class="s-print">The typefaces are <a href="/fonts/Lora-OFL.txt">Lora</a>, <a href="/fonts/SpaceGrotesk-OFL.txt">Space Grotesk</a> and <a href="fonts/Inter-OFL.txt">Inter</a> (SIL Open Font License).</p>
      <p class="s-print">Nothing you do here is counted, or sent anywhere except to your own GitHub.</p></div>`;
  }

  function syncScreen(message = "", paste = false) {
    const to = Store.savesTo(), on = to === "repo", last = Store.lastSync();
    const reuse = !on && !paste && Store.canReuse();   // another learning app here has a token for the same repository
    app.innerHTML = `${BACK}
      <form id="connect" class="page" action="#" method="post" autocomplete="on">
        <h2 class="title">${on ? "Saved in your learning repo" : "Save in your learning repo"}</h2>
        <div class="body">${on ? `<p>Your lessons, quizzes and notebook are saved in the Portuguese folder of <a href="${Store.url()}" target="_blank" rel="noopener">learning</a>, your private repo on GitHub. Fala syncs when you open it, and after every lesson or quiz you finish.</p>
            <p>${last ? `Last synced ${new Date(last).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.` : "Not synced yet."}</p>`
          : `<p>${"Your progress is only on this device. To keep it safe and see it on your other devices, connect your learning repo."}</p>
            ${reuse ? `<p>Another app on this device already has a token for it, so there's nothing to paste.</p>` : `<ol class="how"><li>If you don't have it yet, <a href="${Store.newRepoUrl}" target="_blank" rel="noopener">create a private repo called learning</a>.</li><li><a href="${Store.tokenUrl}" target="_blank" rel="noopener">Create a token on GitHub</a>, or use the one you made for another learning app.</li><li>For a new token: under “Repository access”, pick “Only select repositories”, then learning.</li><li>Copy it and paste it here, once on each device.</li></ol>
            <input class="vh" type="text" name="username" autocomplete="username" value="Fala" readonly tabindex="-1" aria-hidden="true">
            <input id="token" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" aria-label="GitHub token">`}`}
          <p class="message" role="status">${esc(message)}</p></div>
        <nav class="bottom">${to ? `<button type="button" id="off" class="back">disconnect</button>` : "<span></span>"}${on ? `<button type="button" id="now">sync now</button>` : `<button type="submit">connect &nbsp;→</button>`}</nav></form>`;
    const busy = text => { app.querySelectorAll(".bottom button").forEach(b => b.disabled = true); $(".message").textContent = text; };
    const stay = (text, paste) => { if (location.hash === "#/sync") syncScreen(text, paste); };
    const done = text => stay(text);
    $("#connect").onsubmit = e => {
      e.preventDefault();
      if (on) return;
      const token = reuse ? "" : $("#token").value.trim();
      if (!reuse && !token) return $("#token").focus();
      busy("Connecting…");
      const connected = () => done("Done. Your progress is in your learning repo.");
      // If the other app's token doesn't work after all, there is a box to paste one.
      const failed = e => stay(why(e), reuse && e.status !== 0);
      Store.connect(token).then(plan => plan ? location.hash === "#/sync" && keepScreen(plan, connected, failed) : connected()).catch(failed);
    };
    if (to) $("#off").onclick = () => { Store.disconnect(); syncScreen("Disconnected. Everything is still on this device."); };
    if (!on) return;
    $("#now").onclick = () => { busy("Syncing…"); Store.syncNow().then(() => done("Synced."), e => stay(why(e) + " Everything is still on this device.")); };
  }

  // This device has something that isn't saved on GitHub: one of them stays.
  function keepScreen(plan, connected, failed) {
    const row = (which, text, note) => `<li><button type="button" data-keep="${which}"><span>${text}<small>${note}</small></span><span class="right-note">→</span></button></li>`;
    app.innerHTML = `${BACK}<div class="page"><h2 class="title">There's progress on this device</h2>
        <div class="body"><p>Some of it isn't saved on GitHub. Which do you want to keep?</p></div>
        <ul class="rows keep">${row("here", "keep what's here", "replaces what's saved on GitHub")}${row("saved", "keep what's saved", "replaces what's on this device")}</ul>
        <p class="message" role="status"></p></div>`;
    app.querySelectorAll("[data-keep]").forEach(b => b.onclick = () => {
      app.querySelectorAll("[data-keep]").forEach(b => b.disabled = true);
      $(".message").textContent = "Connecting…";
      plan.keep(b.dataset.keep).then(connected).catch(failed);
    });
  }

  // The versions are read straight from CHANGELOG.md, so the history is written once.
  function parseLog(md) {
    return md.split(/^## /m).slice(1).map(part => {
      const [, number, name, date] = part.match(/^(\S+) · (.+?)(?: \((\d{4}-\d\d-\d\d)\))?\s*\n/) || [];
      const news = (part.split(/^\*\*.+\*\*\s*$/m)[1] || "").split("\n").filter(l => l.startsWith("- ")).map(l => l.slice(2));
      return { number, name, date, news };
    });
  }
  function versions() {
    const head = `${BACK}<h1 class="heading">versions</h1>`;
    app.innerHTML = head;
    fetch(`CHANGELOG.md?v=${VERSION}`).then(r => r.ok ? r.text() : Promise.reject()).then(md =>
      head + `<div class="versions">${parseLog(md).map(v => `<section class="version"><h2><span class="v-number">${esc(v.number)}</span><span>${esc(v.name)}</span><span class="v-date">${v.date ? when(v.date) : ""}</span></h2>
        <ul>${v.news.map(n => `<li>${esc(n)}</li>`).join("")}</ul></section>`).join("")}</div>`,
      () => head + `<p class="lead">Couldn't load it. Check that you're online and try again.</p>`
    ).then(html => { if (location.hash === "#/versions") app.innerHTML = html; });
  }

  const screens = { "": home, lessons, notebook, quizzes: () => Quiz.menu(app), settings, customize, sync: () => syncScreen(), versions, sources };
  function route() {
    if (location.hash === "#sync") return location.replace("#/sync");   // how the launchpad opens it
    const [, name = "", arg] = location.hash.split("/"), n = Number(arg);
    Speech.stop();
    scrollTo(0, 0);
    if (name === "lesson" && Lessons.list[n - 1] && (Store.finished()[n] || n === Course.upNext())) return Lesson.open(app, n);
    const quiz = name === "quiz" && Quizzes.get(arg);
    if (quiz && (Store.beaten()[quiz.id] || !Quizzes.locked(quiz))) return Quiz.open(app, quiz);
    if (name === "quiz") return location.replace("#/quizzes");
    (screens[name] || home)();
  }
  addEventListener("hashchange", route);
  route();
  // Another device may have moved on: pull quietly, and redraw only a screen that shows progress.
  const refresh = () => Store.sync().then(() => { if (/^#?\/?(lessons|notebook|quizzes)?$/.test(location.hash)) route(); }).catch(() => {});
  if (Store.hasToken()) refresh();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Store.hasToken()) refresh(); });
})();
