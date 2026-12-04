"""Prepare the HTML and image assets used by the offline prototype and importer."""
import base64
from pathlib import Path

APP = Path(__file__).resolve().parent / "app"


def asset_urls():
    """Return the six independent costume images as data URLs."""
    return {
        path.stem: "data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode()
        for path in sorted((APP / "assets/sample-32").glob("*.webp"))
    }


def inline_app():
    html = (APP / "index.html").read_text(encoding="utf-8")
    css = (APP / "sample-32.css").read_text(encoding="utf-8")
    script = (APP / "sample-32.js").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="sample-32.css">', "<style>" + css + "</style>")
    assets = asset_urls()
    source_ref = "assets/sample-32/${id}.webp"
    urls = ",".join(f'"{key}":"{value}"' for key, value in assets.items())
    script = script.replace(source_ref, "${({" + urls + "})[id]}")
    return html.replace('<script src="sample-32.js"></script>', "<script>" + script + "</script>")
