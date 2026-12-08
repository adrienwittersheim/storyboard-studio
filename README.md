# Storyboard Studio

A storyboarding tool I built for my work as an art director.

Before any animation starts, the client approves the storyboard: the frames,
the voiceover and what is meant to happen on screen. The motion designers
then work from it. Storyboard Studio covers that step, from the first frames
to the approved version.

**Open it:** https://adrienwittersheim.github.io/storyboard-studio/

## What it does

- **Frames.** Import PNG, JPG, WebP or SVG files, or pick pages from a
  multipage PDF. Drag images onto the board or paste them. Numbered files land
  in order. Reorder by dragging, duplicate, move a whole selection. A sketch
  pad draws rough frames with a mouse or a stylus. 16:9 or 9:16.
- **Intentions.** For each frame: the action, the voiceover, the shot type and
  the duration. The total running time shows above the board.
- **Review.** Present shows the frames full screen, one by one. Play runs them
  with their durations, like an animatic.
- **Export.** A PDF in A4 landscape, with 2, 6 or 12 frames a page, front and
  back covers, the client and version in the footer, and three quality
  levels. A check before export points out what needs a look.
- **Projects.** Client, version, status (in preparation, to present,
  approved) and a Figma link for each project. Folders, search, archive and
  trash.
- **Handoff.** The PDF, or the project file (`.storyboard.json`, with every
  image and text), goes to the motion designers.

French and English interface, light and dark appearance, keyboard shortcuts.

## Your data

It runs in the browser and needs no connection once open. Projects are saved
in the browser, on your device: no account, no server. Export a project file
to keep a copy elsewhere or to open it on another computer.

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
(Apache 2.0), SortableJS (MIT). Full notices are in the app: Studio guide, About.

Adrien Wittersheim-Reichard, [adwth.com](https://adwth.com)
