# MicroCram: AP Micro Units 3 & 4

A study site for AP Microeconomics Units 3 (production, cost, perfect competition) and 4 (imperfect competition), with a hard quiz at the end:

- **Part A:** 16 AP-style multiple-choice questions with explanations
- **Part B:** 7 draw-the-graph problems (draw MC, MR, LRATC, supply; tap equilibrium points), auto-graded point by point
- **Part C:** 3 free-response questions scored against an AP-style rubric, with model answers
- A rough 1–5 AP score once everything is graded

Plain HTML, CSS and JavaScript. There's no build step and nothing to install.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page |
| `unit3.html` | Unit 3 review |
| `unit4.html` | Unit 4 review |
| `quiz.html` | The quiz |
| `style.css` | All styling (light and dark mode) |
| `graphs.js` | Draws every econ graph as SVG |
| `quiz.js` | Questions, drawing tools, and graders |

## Put it on GitHub Pages

1. Make a new repository on GitHub (for example `microcram`).
2. Upload all of these files to the top level of the repo (**Add file → Upload files**), then commit.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/microcram/`.

To run it locally, just open `index.html` in a browser.

## How the grading works

Everything runs in the browser, so it works on GitHub Pages for free.

- **Drawings** are checked like an AP reader would: does MC pass through the minimum of AVC and ATC, is MR twice as steep as demand and hitting zero at the midpoint, is the long-run demand curve horizontal at min ATC, and so on. Each check is worth a point.
- **Free responses** are checked against a rubric of key ideas and numbers (for example "fixed cost" and "MC unchanged"). It's keyword-based, so it can be fooled by negations. That's why the model answer shows next to your score.

### Adding real AI grading later

A real AI grader needs an API key, and a key must never go in a public GitHub repo, where anyone could copy it. To add one, you'd put a small serverless function (for example on Cloudflare Workers or Vercel) between the site and the AI API. The function holds the key and the site sends answers to it.

## Adding questions

- Multiple choice: add an object to the `MCQ` array in `quiz.js`. Put the **correct answer first** in `o`; the page shuffles the options.
- Free response: add a part to a `FRQ` entry. Each rubric line has a description `d` and a test `t`. Use `num(value)` for a number answer or `has(/regex/)` for key words.
- Draw tasks: add to `DRAW`. `given()` returns the curves shown, `answer()` the correct curve, and `grade()` returns a list of checks.
