# Portfolio

Personal portfolio of Ritik Singh, a backend developer. It is a static site: plain HTML, CSS and a little JavaScript, with no build step.

## Structure

```
index.html   all content and markup
style.css    design tokens (colours, fonts) and styles, light and dark themes
script.js    theme toggle, footer year and the scroll-driven hero wave
assets/
  fonts/     Big Shoulders Display and Hanken Grotesk (self-hosted, latin subset)
  img/       photos and the robot wiring diagram (WebP)
  favicon.svg
  Ritik-Singh-Resume.pdf
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy

No build command. On Netlify, leave the build command empty and set the publish directory to the repository root.

## Editing the content

- Text, projects, timeline and skills are all in `index.html`. Search for `EDIT` to find the spot that needs your current role.
- Colours are the variables at the top of `style.css`. The dark theme is the default, and `[data-theme="light"]` overrides it.
- The Resume buttons open `assets/Ritik-Singh-Resume.pdf`. Replace that file with a current copy, keeping the same name.
- Once your own domain is live, add `og:url` and an `og:image` (a full https address) in the `<head>` so links preview well when shared.

## Credits

Fonts are open source: Big Shoulders Display and Hanken Grotesk (SIL Open Font License). Licence files are in `assets/fonts/`.
