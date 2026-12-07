# Storyboard Studio

A storyboard tool I made for my own motion design work: drop in frames, write
the action and the voiceover, time each shot, play the sequence, export a PDF
for the client.

It runs in the browser. Projects stay on your device; there is no account and
no server.

**Open it:** https://adrienwittersheim.github.io/storyboard-studio/
(add `?demo` to start with a sample storyboard)

## Files

- `Stori-v2.html`: the whole app in one file. Open it in a browser.
- `docs/index.html`: the same file, served by GitHub Pages.
- `source/`: what the app is built from.

## Build

```bash
python3 source/build.py
```

Rewrites `Stori-v2.html` and `docs/index.html`. Needs Python 3 and nothing else.

## Browser support

Chrome and Edge 108+, Safari 16+, Firefox 121+.

## Licences

Inter (SIL Open Font License), pdf-lib (MIT), fontkit (MIT), PDF.js
(Apache 2.0), SortableJS (MIT). Full notices are in the app, under Help.

Adrien Wittersheim-Reichard, [adwth.com](https://adwth.com)
