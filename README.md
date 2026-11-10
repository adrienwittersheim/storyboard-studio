# Storyboard Studio

A storyboard tool that runs entirely in the browser: import visuals, write the
action and the voiceover, time each shot, present the sequence and export a
clean PDF. No account and no server; projects are saved in the browser.

- `Stori-v2.html` is the whole app in one file. Open it in a browser.
- `docs/` is the public site: `index.html` (landing page with a live demo) and
  `app.html` (the same app). GitHub Pages can serve this folder as it is.
- `source/` holds what the app is built from.

## Build

```bash
python3 source/build.py
```

This rewrites `Stori-v2.html` and refreshes `docs/`. Python 3 is the only
requirement; there is nothing to install.

## Publish

In the GitHub repository settings, under Pages, choose "Deploy from a branch",
branch `main`, folder `/docs`. Once the address is known, set it as an absolute
URL in the `og:image` tags of `source/index.html` and
`source/landing/index.html` (link previews need an absolute address), then
build again.

## Browser support

Chrome and Edge 108+, Safari 16+, Firefox 121+.

## Licences

Inter (SIL Open Font License), pdf-lib (MIT), fontkit (MIT), PDF.js
(Apache 2.0), SortableJS (MIT). Full notices are in the app, under Help.
