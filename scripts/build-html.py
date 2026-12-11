"""Run python3 build-standalone.py after editing index.html / theme.css / theme.js."""
from pathlib import Path
import base64
p = Path(__file__).resolve().parents[1] / 'html'
assets = p.parent / 'assets'
source = (p / 'index.html').read_text(encoding='utf-8')
html = source
css = (p / 'theme.css').read_text()
js = (p / 'theme.js').read_text()
for f in sorted(assets.rglob('*')):
    mime = {'.png': 'image/png', '.ttf': 'font/ttf'}.get(f.suffix)
    if not mime:
        continue
    data = 'data:' + mime + ';base64,' + base64.b64encode(f.read_bytes()).decode()
    css = css.replace('../assets/' + f.relative_to(assets).as_posix(), data)
    js = js.replace('../assets/' + f.relative_to(assets).as_posix(), data)
license_file = assets / 'fonts/PT_Free_Font_License_eng_1.3.txt'
if license_file.exists():
    html = html.replace('</head>', '<!-- PT Sans font license\n' + license_file.read_text(encoding='cp1252').replace('--', '—') + '\n--></head>')
html = html.replace('<link rel="stylesheet" href="theme.css">', '<style>' + css + '</style>')
html = html.replace('<script src="theme.js"></script>', '<script>' + js + '</script>')
(p / 'standalone.html').write_text(html, encoding='utf-8')
(p / 'index-4x3.html').write_text(source.replace('data-aspect="16:9"', 'data-aspect="4:3"', 1), encoding='utf-8')
(p / 'standalone-4x3.html').write_text(html.replace('data-aspect="16:9"', 'data-aspect="4:3"', 1), encoding='utf-8')
