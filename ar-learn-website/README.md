# AR Learn – Image to 3D / AR Explainer (static website)

Plain HTML + CSS + JavaScript. No Python, no server, no install.

## Run
Double-click `index.html` (or run `python -m http.server 8000` in this folder and open http://localhost:8000).

- **Built-in samples** (Atom, Solar system, Plant cell) work with no API key.
- **Your own image**: open "Use my own image" in Setup, paste an Anthropic API key, upload an image, tap "Explain in 3D".
- **AR camera** needs HTTPS or localhost.

## Publish for free
Upload this folder to GitHub Pages, Netlify Drop or Vercel (it is just static files).

## Files
- `index.html` – page structure
- `css/style.css` – styling (light and dark mode)
- `js/app.js` – Three.js 3D viewer, AR camera, chat and quiz UI
- `js/ai.js` – calls the Anthropic API from the browser
- `js/demo.js` – offline sample models, quizzes and answers
- `js/three.min.js` – Three.js r128 (bundled, works offline)

## Note
The API key is typed into the page and used only from your browser. For a public deployment, put the key behind a server instead.
