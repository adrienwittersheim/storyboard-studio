#!/usr/bin/env python3
"""Storyboard Studio build: assembles source/ into one self-contained HTML file.

Usage:  python3 source/build.py [output.html]
Without an argument it also refreshes docs/index.html (the public site is the app itself).
Markers in index.html / app.js / fonts.css:
  @@style@@            fonts.css (one rule per line, joined) + studio.css
  @@raw:path@@         file contents as text
  @@datajs:path@@      data:application/javascript;base64,… of the file
  @@b64:path@@         base64 of the file
  @@font:path@@        data:font/ttf (or woff2);base64,… of the file
"""
import base64, os, re, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
def read(path, binary=False):
    with open(os.path.join(ROOT, path), 'rb' if binary else 'r', **({} if binary else {'encoding': 'utf-8'})) as f:
        return f.read()
def b64(path): return base64.b64encode(read(path, True)).decode()
def expand(text):
    text = re.sub(r'@@font:([^@]+)@@', lambda m: 'data:font/' + ('woff2' if m.group(1).endswith('.woff2') else 'ttf') + ';base64,' + b64(m.group(1)), text)
    text = re.sub(r'@@datajs:([^@]+)@@', lambda m: 'data:application/javascript;base64,' + b64(m.group(1)), text)
    text = re.sub(r'@@b64:([^@]+)@@', lambda m: b64(m.group(1)), text)
    return text
def build():
    html = read('index.html')
    fonts = ''.join(line for line in read('styles/fonts.css').splitlines() if line.strip())
    style = expand(fonts) + '\n' + read('styles/studio.css') + '\n'
    html = html.replace('@@style@@', style, 1)
    html = re.sub(r'@@raw:([^@]+)@@', lambda m: expand(read(m.group(1))), html)
    return expand(html)
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '..', 'Stori-v2.html')
    html = build()
    left = re.search(r'@@(style|raw:|datajs:|b64:|font:)[^@]*@@', html)
    assert not left, f'unresolved marker: {left.group(0)}'
    with open(out, 'w', encoding='utf-8') as f: f.write(html)
    print(f'Built {os.path.relpath(out)} · {len(html.encode()) / 1e6:.2f} MB')
    # The public site (GitHub Pages serves docs/): the app itself, nothing else
    if len(sys.argv) == 1:
        site = os.path.join(ROOT, '..', 'docs')
        os.makedirs(site, exist_ok=True)
        with open(os.path.join(site, 'index.html'), 'w', encoding='utf-8') as f: f.write(html)
        open(os.path.join(site, '.nojekyll'), 'w').close()
        print(f'Built {os.path.relpath(site)}/index.html · the app')
