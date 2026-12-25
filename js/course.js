// The course: four levels of weeks, six lessons a week. To add a week, add its lessons to lessons.js and its quizzes to lesson-quizzes.js
// and week-tests.js, take its sentence out of COMING, then add one to WRITTEN here.
// Lessons and weeks are numbered through the whole course, because progress is saved under those numbers: never renumber.
const Course = (() => {
  const SIZE = 6;
  const WRITTEN = [1, 0, 0, 0];   // how many weeks of each level are written
  let week = 0;
  const levels = Lessons.COMING.map(([name, coming], i) => ({ n: i + 1, name, coming,
    weeks: Array.from({ length: WRITTEN[i] }, () => ({ n: ++week, lessons: Array.from({ length: SIZE }, (_, k) => (week - 1) * SIZE + k + 1) })) }));
  const weeks = levels.flatMap(l => l.weeks);
  const weekOf = n => weeks.find(w => w.lessons.includes(n)), levelOf = n => levels.find(l => l.weeks.includes(weekOf(n)));
  // The next lesson, or 0 when every one that is written is done.
  const upNext = () => { const done = Store.finished(); return weeks.flatMap(w => w.lessons).find(n => !done[n]) || 0; };
  return { levels, weeks, weekOf, levelOf, upNext };
})();
if (typeof module !== "undefined") module.exports = Course;
