"""Bundle the Villa Meshek 19 site into one self-contained HTML file: dist/meshek19.html
Run:  python3 build-single.py"""
import base64, json, pathlib, re

d = pathlib.Path(__file__).parent
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
html = (d / "index.html").read_text()

css = re.sub(r"url\(\.\./fonts/([^)]+)\)",
             lambda m: "url(data:font/woff2;base64," + b64(d / "fonts" / m.group(1)) + ")",
             (d / "css/style.css").read_text())
html = html.replace('<link rel="stylesheet" href="css/style.css">', "<style>\n" + css + "\n</style>")
html = re.sub(r'\s*<meta property="og:image"[^>]*>', "", html)
html = html.replace("img/icon.svg", "data:image/svg+xml;base64," + b64(d / "img/icon.svg"))

photos = {p.stem: "data:image/jpeg;base64," + b64(p) for p in sorted((d / "img/photos").glob("*.jpg"))}
main = (d / "js/main.js").read_text()
old = "const photo = (k) => `img/photos/${k}.jpg`;"
assert old in main
main = main.replace(old, "const photo = (k) => window.__PHOTOS[k];")
html = re.sub(r'src="img/photos/([\w-]+)\.jpg"', r'data-src-photo="\1"', html)
html = re.sub(r'url\(img/photos/([\w-]+)\.jpg\)', r'url()" data-bg-photo="\1', html)
fill = ("document.querySelectorAll('[data-src-photo]').forEach(function(e){e.src=__PHOTOS[e.dataset.srcPhoto]});"
        "document.querySelectorAll('[data-bg-photo]').forEach(function(e){e.style.backgroundImage='url('+__PHOTOS[e.dataset.bgPhoto]+')'});")
html = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + "\n<script>window.__PHOTOS=" + json.dumps(photos) + ";</script>", html, count=1)
html = html.replace('<script src="js/availability.js"></script>', "<script>\n" + (d / "js/availability.js").read_text() + "\n</script>")
html = html.replace('<script src="js/main.js"></script>', "<script>\n" + fill + "\n" + main.replace("</script", "<\\/script") + "\n</script>")
for leftover in ("img/photos/", 'href="css', 'src="js', "../fonts"):
    assert leftover not in html, leftover
out = d / "dist" / "meshek19.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html)
print(out, round(out.stat().st_size / 1e6, 1), "MB")
