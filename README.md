# The Luke Study

A desktop-first web app for a 22-day group study of the Gospel of Luke (December 4–25, 2026, America/Toronto).
Plain HTML, CSS, and JavaScript. No build step, no accounts, no server code. It runs on any static host.

## What's in it

| Path | What it is |
|---|---|
| `index.html` | The page |
| `css/style.css` | Reading-edition design, light and dark |
| `js/core.js` | Verse references, reading-plan checks, Toronto dates, routes, Discord/Markdown formatting |
| `js/data/sessions-a.js`, `sessions-b.js` | The 22 sessions: orientation, scenes, questions, notes, connections |
| `js/data/quiz.js` | The 15-question final quiz |
| `js/app.js` | The interface: navigation, notes, copy buttons, quiz modes |
| `js/config.js` | Optional fixed public address for copied links |
| `tests/run-tests.js` | Automated checks |

## Links you can paste into Discord

- `…/#/` today's reading (changes daily)
- `…/#/session/10` a session (never changes)
- `…/#/luke/10:29` or `…/#/luke/10:25-37` opens the session holding that passage, highlights the scene, and offers an NRSVue button for those exact verses
- `…/#/luke/4` the start of a chapter
- `…/#/quiz/host` quiz host mode for screen sharing (`→` next, `←` back, `R` reveal, `Esc` leave)

To preview another day of the plan, add `?today=2026-12-13` before the `#`.

## Run it on your PC

You need Python, which is already installed on this machine. From this folder:

```powershell
python -m http.server 8765
```

Then open <http://localhost:8765>. Stop the server with Ctrl+C.

## Run the tests

```powershell
node tests/run-tests.js
```

The tests check the following:
- the plan covers Luke 1:1–24:53 (1,151 verse numbers) with no gaps or overlaps, and every verse belongs to exactly one session
- each session's scene list covers its passage exactly
- every verse reference in the study text and quiz is real
- the dates run daily from Dec 4 to Dec 25 and roll over at Toronto midnight
- routes parse correctly
- the Discord copy and Markdown export are formatted correctly
- the quiz is complete, with answers spread across A–D

## Deploy to a public URL (GitHub Pages, free)

From this folder, with the GitHub CLI signed in:

```powershell
git init
git add .
git commit -m "The Luke Study"
gh repo create luke-study --public --source . --push
gh api -X POST repos/{owner}/luke-study/pages -f "source[branch]=main" -f "source[path]=/"
```

After a minute or two the site is live at `https://<your-github-username>.github.io/luke-study/`.

**Alternative without Git:** go to <https://app.netlify.com/drop> and drag this folder onto the page.

### Updating after it's live

Edit the files, then bump `?v=1` to `?v=2` on the `<link>` and `<script>` lines in `index.html` so browsers fetch the new version. Then run:

```powershell
git commit -am "Update"
git push
```

## Notes on the Bible text

The app shows **no Bible text**. The NRSVue is under copyright (© 2021 National Council of Churches of Christ in the USA), and this site has no licence to display it. Every "Read … in the NRSVue" button opens that exact passage on Bible Gateway in a new tab. All study material is original and paraphrases or references the passage without quoting it.

## Notes on privacy

Notes, quiz answers, and display settings are stored in the browser's local storage on that device. Nothing is uploaded.
