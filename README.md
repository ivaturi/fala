# Fala

Learn to speak Brazilian Portuguese on the phone, five minutes at a time, by building sentences. A course of 13 weeks; week 1 is written. *Fala* is Portuguese for "speak".

Static site: plain JS, no build step, progress in localStorage and, if you connect a token, the private repository `ivaturi/learning`.

- [Vision, principles and persona](docs/vision.md)
- [Learning log](docs/learning-log.md)
- [Ideas parking lot](docs/ideas.md)
- [Changelog](CHANGELOG.md)

Run locally: `python3 -m http.server` and open it in a browser. The themes and the page where you choose one come from `/themes.css` and `/looks.js` on the launchpad's site (repo `ivaturi.github.io`); without them, Fala shows its built-in simple look. Test after any change: `node tools/test.mjs`.

## How it's put together

- `js/words.js`: how each word sounds, for an English reader. Every word in a lesson or a quiz needs an entry.
- `js/lessons.js`: the lessons, as data, and what the weeks still to come will let you say. The test checks that nothing uses a word before it has been taught.
- `js/course.js`: which weeks and lessons make up each level. Adding a week starts here.
- `js/lesson-quizzes.js` holds three quizzes per lesson, `js/week-tests.js` three tests per week, in the kinds of question from `js/questions.js`. `js/quizzes.js` puts them in order and says what opens when; `js/quiz.js` plays and lists them.
- `js/lesson.js` plays a lesson; `js/app.js` has home, the 13 weeks, the notebook, settings, sync and versions.
- `js/theme.js`: the theme, the texture, the typeface and light or dark, the launchpad's or Fala's own.
- `js/store.js`: progress. `js/learning.js`: saving it, with the notebook, in the `languages/portuguese` folder of `ivaturi/learning`; the same file in Bora, Agora, Flux and Circuits. `js/speech.js`: the phone's Brazilian voice.

## Branches

- **main** is live, at the site's root. **dev** is for trying things first, at `/dev/`, with its own data and its own files.
- A push to either branch rebuilds both.

MIT, see [LICENSE](LICENSE). The font has its own licence, in `fonts/`.
