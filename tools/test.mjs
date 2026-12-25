// Checks the lessons, the quizzes, what opens when, and that progress is kept. Run: node tools/test.mjs
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const file = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const saved = new Map();
globalThis.localStorage = new Proxy({ getItem: k => saved.get(k) ?? null, setItem: (k, v) => saved.set(k, String(v)), removeItem: k => saved.delete(k) },
  { ownKeys: () => [...saved.keys()], getOwnPropertyDescriptor: (t, k) => saved.has(k) ? { enumerable: true, configurable: true, value: saved.get(k) } : undefined });
globalThis.location = { pathname: "/fala/" };
globalThis.document = { addEventListener() {} };
const Words = globalThis.Words = require("../js/words.js");
const Lessons = globalThis.Lessons = require("../js/lessons.js");
const Course = globalThis.Course = require("../js/course.js");
// The saving is the launchpad's /learning.js. Without it, Fala keeps everything on the device.
const launchpad = process.env.LAUNCHPAD || new URL("../../ivaturi.github.io", import.meta.url).pathname, shared = existsSync(launchpad + "/learning.js");
if (shared) globalThis.Learning = new Function(readFileSync(launchpad + "/learning.js", "utf8") + "\nreturn Learning;")();   // a plain script, not a module
const Store = globalThis.Store = require("../js/store.js");
globalThis.Questions = require("../js/questions.js");
const LessonQuizzes = globalThis.LessonQuizzes = require("../js/lesson-quizzes.js");
const WeekTests = globalThis.WeekTests = require("../js/week-tests.js");
const Quizzes = globalThis.Quizzes = require("../js/quizzes.js");

const starred = text => { assert.equal((text.match(/\*/g) || []).length % 2, 0, `stars don't match: ${text}`); return [...text.matchAll(/\*([^*]+)\*/g)].map(m => m[1]); };
// Bits of words, talked about as endings or starts.
const BITS = new Set("di lh ar er s te ch rr r o l d t m h a al tal".split(" "));

// Lessons: only words already met, pieces that make up the sentence, and a sound for everything
Lessons.list.forEach(({ about, sentence: [en, pt], steps }, i) => {
  const lesson = i + 1, met = Lessons.known(i), all = Lessons.known(lesson);
  assert.ok(about && en && pt);
  steps.forEach((s, k) => {
    const at = `lesson ${lesson}, step ${k + 1} (${s.kind})`;
    if (s.kind === "meet" || s.guess) for (const w of Words.of(s.pt)) met.add(w);
    if (s.pt) {
      for (const w of Words.of(s.pt)) assert.ok(met.has(w), `${at}: ${w} isn't met yet`);
      assert.ok(!Words.sound(s.pt).includes("undefined"), `${at}: no sound`);
      assert.ok(s.en, at);
    }
    for (const bit of starred(`${s.text || ""} ${s.note || ""}`)) for (const w of Words.of(bit)) assert.ok(met.has(w) || BITS.has(w), `${at}: *${w}* isn't met yet`);
    if (s.kind === "ask" && !s.guess) assert.deepEqual(s.parts.flatMap(p => Words.of(p[1])), Words.of(s.pt), `${at}: the pieces don't add up`);
    if (s.kind === "ask") for (const p of s.parts) assert.equal(p.length, 2, at);
    if (s.kind === "tell" || s.kind === "end") assert.ok(s.title && s.text, at);
  });
  assert.equal(steps.at(-1).kind, "end");
  assert.ok(steps.length >= 18 && steps.length <= 28, `lesson ${lesson} has ${steps.length} steps`);
  assert.ok(steps.some(s => s.pt === pt && s.en === en), `lesson ${lesson} never asks for its sentence`);
  assert.ok(Lessons.pieces(lesson).length && all.size > Lessons.known(i).size);
});

// Quizzes: three for each lesson and week, only with words taught by then, and none asked twice
assert.equal(LessonQuizzes.length, Lessons.list.length);
assert.equal(WeekTests.length, Course.weeks.length);
assert.deepEqual(Course.weeks.flatMap(w => w.lessons), Lessons.list.map((_, i) => i + 1));
assert.equal(Course.levels.reduce((n, l) => n + l.weeks.length + l.coming.length, 0), 13);
const asked = new Set();
for (const set of Quizzes.all) {
  assert.equal(set.steps.length, 3);
  const known = Lessons.known(set.lessons.at(-1)), used = new Set();
  set.steps.forEach((questions, i) => {
    assert.equal(questions.length, set.kind === "week" ? 12 : 4);
    questions.forEach((q, k) => {
      const at = `${set.key}.${i + 1}, question ${k + 1} (${q.kind})`, fresh = new Set(Words.of(q.fresh || ""));
      const pt = [q.pt, q.hear, ...(q.extra || []), ...[q.ask, q.text, q.again || "", q.model || "", ...(q.options || []).flat()].flatMap(starred)].filter(Boolean);
      for (const w of pt.flatMap(Words.of)) { used.add(w); assert.ok(known.has(w) || fresh.has(w) || BITS.has(w), `${at}: ${w} isn't taught yet`); }
      for (const t of [q.pt, q.hear]) if (t) assert.ok(!Words.sound(t).includes("undefined"), `${at}: no sound for ${t}`);
      assert.ok(q.ask && q.text, at);
      const same = [q.ask, q.hear, q.pt].join();
      assert.ok(!asked.has(same), `${at}: asked before`);
      asked.add(same);
      if (q.kind === "pick") {
        assert.ok(q.options.length === 3 && q.options.filter(o => !o[1]).length === 1 && !q.options[0][1], `${at}: one right answer, first`);
        assert.equal(new Set(q.options.map(o => o[0])).size, 3, at);
      } else assert.ok(q.again && (q.pt || q.model), at);
      if (q.kind === "build") for (const w of q.extra) assert.ok(!Words.of(q.pt).includes(w), `${at}: ${w} is in the sentence`);
    });
  });
  // The week's test uses every word of the week, apart from the three that only showed a pattern.
  if (set.kind === "week") for (const w of known) assert.ok(used.has(w) || ["total", "flexível", "japonês"].includes(w), `${set.key} never uses ${w}`);
}
for (const id of ["lesson-1.4", "lesson-7.1", "week-2.1", "", undefined]) assert.equal(Quizzes.get(id), undefined);

// What opens when
const wait = id => Quizzes.locked(Quizzes.get(id));
assert.deepEqual([Course.upNext(), Quizzes.suggest(), wait("lesson-1.1")], [1, undefined, "after lesson 1"]);
Store.finish(1);
assert.deepEqual([Course.upNext(), Quizzes.suggest().id, wait("lesson-1.1"), wait("lesson-1.2"), wait("week-1.1")], [2, "lesson-1.1", "", "after look", "after lesson 6"]);
Store.take("lesson-1.1", false);
assert.deepEqual([Quizzes.stateOf(Quizzes.get("lesson-1.1")), wait("lesson-1.2")], ["some", "after look"]);
Store.take("lesson-1.1", true);
assert.deepEqual([Quizzes.stateOf(Quizzes.get("lesson-1.1")), Quizzes.suggest().id], ["all", "lesson-1.2"]);
for (let n = 2; n <= 6; n++) Store.finish(n);
assert.deepEqual([Course.upNext(), wait("week-1.1")], [0, ""]);
for (const s of [1, 2, 3]) Store.take(`lesson-6.${s}`, true);
assert.equal(Quizzes.suggest().id, "week-1.1");

// Two devices are added together, with the earliest date and the latest time
const merged = Store.merge({ finished: { 1: "2026-12-25" }, changedAt: "2026-12-25T10:00:00Z" }, { finished: { 1: "2026-12-24", 2: "2026-12-26" }, beaten: { "lesson-1.1": "2026-12-24" }, changedAt: "2026-12-24T10:00:00Z" });
assert.deepEqual(merged, { finished: { 1: "2026-12-24", 2: "2026-12-26" }, beaten: { "lesson-1.1": "2026-12-24" }, taken: {}, changedAt: "2026-12-25T10:00:00Z" });

if (shared) {
// Saving in the learning repository, against a pretend GitHub: only the two files, and nothing lost
const files = { "languages/portuguese/README.md": "mine", "languages/portuguese/notes.md": "mine too" }, blobs = {}, sha = s => { const k = "s" + Buffer.from(s).toString("base64").length + "-" + [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7); blobs[k] = s; return k; };
let writes = [];
globalThis.fetch = async (url, { method, body, headers }) => {
  assert.ok(url.startsWith("https://api.github.com/") && headers.Authorization === "Bearer pretend");
  if (url.endsWith("/user")) return { ok: true, status: 200, json: async () => ({ login: "somebody" }) };
  if (url.endsWith("/repos/somebody/learning")) return { ok: true, status: 200, json: async () => ({ private: true }) };
  const ok = x => ({ ok: true, status: 200, json: async () => x, text: async () => x }), path = url.slice("https://api.github.com/repos/somebody/learning/".length);
  if (path.startsWith("git/trees")) return ok({ tree: Object.entries(files).map(([path, s]) => ({ path, sha: sha(s) })) });
  if (path.startsWith("git/blobs/")) return ok(blobs[path.slice(10)]);
  assert.equal(method, "PUT");
  const name = path.slice("contents/".length), { content, sha: was } = JSON.parse(body);
  if (files[name] !== undefined && was !== sha(files[name])) return { ok: false, status: 409 };
  writes.push(name);
  files[name] = Buffer.from(content, "base64").toString();
  return ok({ content: { sha: sha(files[name]) } });
};
localStorage.setItem("fika.repo.token", "pretend");
assert.ok(Store.canReuse() && !Store.hasToken());
assert.equal(await Store.connect(""), null);
assert.deepEqual(writes, ["languages/portuguese/progress.json", "languages/portuguese/notebook.md"]);
assert.ok(files["languages/portuguese/notebook.md"].includes("**Quero falar português agora, mas não é possível.**") && !files["languages/portuguese/notebook.md"].includes("undefined"));
writes = [];
await Store.sync();
assert.deepEqual(writes, [], "nothing changed, so nothing is written");
saved.delete("fala.progress.v1");
await Store.sync();
assert.equal(Course.upNext(), 0, "a new device gets everything back");
assert.equal(files["languages/portuguese/README.md"] + files["languages/portuguese/notes.md"], "minemine too");
Store.disconnect();
assert.ok(!Store.hasToken() && localStorage.getItem("fika.repo.token") === "pretend");
} else {
  assert.ok(!Store.hasToken() && !Store.canReuse());
  await Store.sync();
  await assert.rejects(Store.connect("x"));
}

// The same version everywhere, and release notes the app can read
const version = file("js/app.js").match(/VERSION = "(.+?)"/)[1], log = file("CHANGELOG.md");
for (const m of file("index.html").matchAll(/\?v=([^"]+)/g)) assert.equal(m[1], version);
assert.match(log.split(/^## /m)[1], new RegExp(`^${version.replaceAll(".", "\\.")} · .+ \\(\\d{4}-\\d\\d-\\d\\d\\)\\n\\n\\*\\*What's new for you\\*\\*\\n\\n- `));
console.log(`ok: ${Lessons.list.length} lessons, ${asked.size} questions, version ${version}${shared ? "" : ", without the saving"}`);
process.exit(0);
