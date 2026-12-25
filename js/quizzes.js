// Puts the quizzes together. Every lesson and every week has a set of three: look, try, explain.
// Finishing the lessons opens the first; getting every question right in one opens the next. A quiz is known by its set and step, such as
// "lesson-3.2" or "week-1.1", and progress is saved under that name: never renumber.
const Quizzes = (() => {
  const STEPS = ["look", "try", "explain"];
  const ABOUT = ["notice how it sounds and fits together", "change one thing, and work out what follows", "say something new, and say why"];
  const make = (kind, n, lessons, steps, name) => ({ key: `${kind}-${n}`, kind, n, lessons, steps, name });
  const setsOf = week => [...week.lessons.map(l => make("lesson", l, [l], LessonQuizzes[l - 1], `quiz on lesson ${l}`)), make("week", week.n, week.lessons, WeekTests[week.n - 1], `week ${week.n} test`)];
  const all = Course.weeks.flatMap(setsOf);
  const idOf = (set, step) => `${set.key}.${step}`;
  // "week-1.2" -> the set, the step (1 to 3) and its questions; nothing if there's no such quiz
  function get(id) {
    const [key, step] = String(id).split("."), set = all.find(s => s.key === key);
    if (set && set.steps[step - 1]) return { id: idOf(set, Number(step)), set, step: Number(step), questions: set.steps[step - 1] };
  }
  const stepsOf = set => set.steps.map((_, i) => get(idOf(set, i + 1)));

  // The first of a set opens when its lessons are done, the others when the one before is beaten. The dev copy doesn't wait for lessons.
  function locked({ set, step }) {
    const done = Store.finished();
    if (!Store.DEV && set.lessons.some(n => !done[n])) return `after lesson ${set.lessons.at(-1)}`;
    return step > 1 && !Store.beaten()[idOf(set, step - 1)] ? `after ${STEPS[step - 2]}` : "";
  }
  // What to try next, for the front page: the lesson you finished last, then its week.
  function suggest() {
    const last = Math.max(0, ...Object.keys(Store.finished()).map(Number).filter(n => Course.weekOf(n)));
    if (!last) return;
    const nextIn = key => stepsOf(all.find(s => s.key === key)).find(q => !Store.beaten()[q.id] && !locked(q));
    return nextIn(`lesson-${last}`) || nextIn(`week-${Course.weekOf(last).n}`);
  }
  // How a quiz looks in the list, as in Fika: locked, open, every question asked with some still to come back, or all right.
  const stateOf = q => Store.beaten()[q.id] ? "all" : locked(q) ? "locked" : Store.taken()[q.id] ? "some" : "open";
  return { STEPS, ABOUT, all, setsOf, stepsOf, get, idOf, locked, suggest, stateOf };
})();
if (typeof module !== "undefined") module.exports = Quizzes;
