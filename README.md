# Portfolio

Personal portfolio website of Ritik Singh — a static site built with plain HTML, CSS and a little JavaScript.

## Structure

```
index.html        page markup
style.css         main styles
mediaqueries.css  responsive styles
script.js         mobile menu toggle
assets/           images and resume PDF
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy

No build step is needed. On Netlify, set the publish directory to the repository root.

## Notes

- The "Resume" button opens `assets/resume-example.pdf` — replace that file with your real resume (keep the same name, or update the link in `index.html`).
- `assets/about-pic1.jpeg` and `assets/profile-pic2.png` are not used by the page.
