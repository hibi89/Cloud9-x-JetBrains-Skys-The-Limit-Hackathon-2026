"""Build a standalone, data-free viewer from the reviewed source files."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def build():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    css = (ROOT / 'style.css').read_text(encoding='utf-8')
    solver = (ROOT / 'draft.mjs').read_text(encoding='utf-8').replace('export ', '')
    ui = (ROOT / 'app.mjs').read_text(encoding='utf-8').split('\n', 1)[1]
    assert '</script>' not in solver + ui
    html = html.replace('<link rel="stylesheet" href="style.css">', f'<style>{css}</style>')
    html = html.replace('<script type="module" src="app.mjs"></script>',
                        '<script>\n"use strict";\n' + solver + '\n' + ui + '\n</script>')
    (ROOT / 'LAST-FLEX.html').write_bytes(html.encode('utf-8'))


if __name__ == '__main__':
    build()
