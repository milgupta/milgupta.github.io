# milgupta.github.io

My personal site: https://milgupta.github.io

A small retro desktop. The scene (sun, sea, pier, palms) and the pixel lettering are drawn in the browser on a low-resolution canvas with ordered dithering, so there are no image assets apart from the portrait.

Plain HTML, CSS and JavaScript. No build step. To run it locally, serve this folder with any static server:

```bash
python3 -m http.server 4173
```

- `index.html`: the desktop, the About and Projects views, and the CV and Email windows
- `style.css`: the monitor, dock, windows and layout
- `main.js`: the dithered scene, project list, routing and keyboard shortcuts
