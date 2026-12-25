// Progress: this browser always, plus your private repository "learning" when a token for it is set (/learning.js, on the launchpad's site).
// Stored shape: { finished: { "1": "YYYY-MM-DD" }, beaten: { "lesson-1.2": "YYYY-MM-DD" }, taken, changedAt }: the date each lesson was first finished, and
// each quiz first had every question right (beaten) and first had every question asked (taken). The notebook follows from it. changedAt is when you last
// finished a lesson or a quiz, an ISO time; the launchpad shows it. Where you left off, in a lesson or a quiz, stays on this device only.
// The dev site (/dev/) keeps its own record, its own token and its own files, so trying things never touches the real one.
const Store = (() => {
  const DEV = /\/dev\//.test(location.pathname);
  const NS = DEV ? "fala.dev." : "fala.";
  const KEY = NS + "progress.v1", PLACE = NS + "place.v1", QUIZ = NS + "quiz.v1";

  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const KINDS = ["finished", "beaten", "taken"];
  const normal = p => ({ ...Object.fromEntries(KINDS.map(kind => [kind, { ...(p && p[kind]) }])), changedAt: (p && p.changedAt) || "" });
  const load = () => normal(read(KEY, null));
  const now = () => new Date().toISOString();
  const today = () => new Date().toLocaleDateString("sv-SE");  // YYYY-MM-DD, local

  // Both devices' lessons and quizzes, each with its earliest date, so neither can wipe the other. The latest changedAt counts.
  function merge(a, b) {
    const all = normal(a), more = normal(b);
    if (more.changedAt > all.changedAt) all.changedAt = more.changedAt;
    for (const kind of KINDS)
      for (const [n, date] of Object.entries(more[kind])) if (!all[kind][n] || date < all[kind][n]) all[kind][n] = date;
    return all;
  }
  const text = p => JSON.stringify(KINDS.map(kind => Object.entries(p[kind]).sort((x, y) => x[0] < y[0] ? -1 : 1)).concat(p.changedAt));

  // ---- The learning repository ----
  // Without /learning.js (it couldn't be loaded, or this runs locally) everything stays on this device, and is saved another time.
  const alone = () => {
    const has = name => !!localStorage.getItem(NS + name), offline = async () => { throw Object.assign(new Error("offline"), { status: 0 }); };
    return { sync: async () => {}, later() {}, connect: offline, syncNow: offline, url: () => "https://github.com", newRepoUrl: "https://github.com/new", tokenUrl: "https://github.com/settings/personal-access-tokens",
      savesTo: () => has("repo.token") ? "repo" : has("gist.token") ? "gist" : "", canReuse: () => false, lastSync: () => localStorage.getItem(NS + "synced"), foundOld: () => true,
      disconnect() { ["repo.token", "repo.name", "repo.moved", "gist.token", "gist.id", "synced"].forEach(name => localStorage.removeItem(NS + name)); } };
  };
  const repo = (typeof Learning === "undefined" ? alone : Learning)({
    app: "fala", name: "Fala", ns: NS, folder: DEV ? "languages/portuguese/dev/" : "languages/portuguese/", key: KEY, places: [PLACE, QUIZ], gistFile: "fala-progress.json",
    load, save: p => write(KEY, p), merge, text, syncGist: async () => {},
    notebook: p => Object.keys(p.finished).map(Number).filter(n => Lessons.list[n - 1]).sort((a, b) => b - a).map(n => {
      const { about, sentence: [en, pt] } = Lessons.list[n - 1];
      return `## ${n}. ${about}\n\n*${p.finished[n]}*\n\n**${pt}**\\\n${en}\n\n${Lessons.pieces(n).map(([pt, en]) => `- **${pt}**: ${en}`).join("\n")}`;
    })
  }), sync = repo.sync;

  return {
    DEV, merge,
    hasToken: () => !!repo.savesTo(),
    finished: () => load().finished,
    stepIn(n) { const p = read(PLACE, {}); return p.lesson === n ? p.step : 0; },
    leftAt(n, step) { write(PLACE, { lesson: n, step }); },
    finish(n) {
      write(KEY, merge(load(), { finished: { [n]: today() }, changedAt: now() }));
      write(PLACE, {});
      sync().catch(() => {});
    },
    beaten: () => load().beaten,
    // Where each quiz was left: the questions being asked in this round, how far along, and which were missed. Null forgets it.
    quizPlace: id => read(QUIZ, {})[id],
    quizLeftAt(id, place) { write(QUIZ, { ...read(QUIZ, {}), [id]: place || undefined }); },
    taken: () => load().taken,
    // Every question asked once; `held` when none is left to come back, which opens the next quiz.
    take(id, held) {
      const day = { [id]: today() };
      write(KEY, merge(load(), { taken: day, beaten: held ? day : {}, changedAt: now() }));
      sync().catch(() => {});
    },
    ...repo
  };
})();
if (typeof module !== "undefined") module.exports = Store;
